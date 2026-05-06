<?php

namespace App\Services;

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use App\Models\VariationTypeOption;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cookie;

class CartService
{
    // ==========================================
    // Properties
    // ==========================================

    private ?array $cachedCartItems = null;

    const COOKIE_NAME     = 'cart';
    const COOKIE_LIFETIME = 60 * 24 * 30; 

    // ==========================================
    // Public Methods
    // ==========================================

    public function addItemToCart(int $productId, int $quantity, array $optionIds): void
    {
        if (auth()->check()) {
            $this->saveItemToDatabase($productId, $quantity, $optionIds);
        } else {
            $this->saveItemToCookies($productId, $quantity, $optionIds);
        }

        $this->cachedCartItems = null;
    }

    public function updateItemQuantity(int $productId, array $optionIds, int $quantity): void
    {
        if (auth()->check()) {
            $this->updateItemQuantityInDatabase($productId, $optionIds, $quantity);
        } else {
            $this->updateItemQuantityInCookies($productId, $optionIds, $quantity);
        }

        $this->cachedCartItems = null;
    }

    public function removeItemFromCart(int $productId, array $optionIds): void
    {
        if (auth()->check()) {
            $this->removeItemFromDatabase($productId, $optionIds);
        } else {
            $this->removeItemFromCookies($productId, $optionIds);
        }

        $this->cachedCartItems = null;
    }

    public function getCartItems(): array
    {
        if ($this->cachedCartItems === null) {
            if (auth()->check()) {
                $this->cachedCartItems = $this->getCartItemsFromDatabase();
            } else {
                $this->cachedCartItems = $this->getCartItemsFromCookies();
            }
        }

        return $this->cachedCartItems;
    }

    public function getTotalQuantity(): int
    {
        return array_sum(array_column($this->getCartItems(), 'quantity'));
    }

    public function getTotalPrice(): float
    {
        return array_sum(
            array_map(
                fn($item) => $item['price'] * $item['quantity'],
                $this->getCartItems()
            )
        );
    }

    public function getCartItemsGrouped(): array
    {
        $cartItems = $this->getCartItems();

        // جلب كل المنتجات مرة واحدة
        $productIds = array_column($cartItems, 'product_id');
        $products   = Product::with('vendor')
                        ->whereIn('id', $productIds)
                        ->get()
                        ->keyBy('id');

        $grouped = [];

        foreach ($cartItems as $item) {
            $product  = $products[$item['product_id']] ?? null;
            $vendor   = $product?->vendor;
            $vendorId = $vendor?->user_id ?? 0;

            if (!isset($grouped[$vendorId])) {
                $grouped[$vendorId] = [
                    'vendor' => [
                        'id'         => $vendorId,
                        'store_name' => $vendor?->store_name ?? 'Unknown Store',
                    ],
                    'items'         => [],
                    'totalPrice'    => 0,
                    'totalQuantity' => 0,
                ];
            }

            $grouped[$vendorId]['items'][]        = $item;
            $grouped[$vendorId]['totalPrice']     += $item['price'] * $item['quantity'];
            $grouped[$vendorId]['totalQuantity']  += $item['quantity'];
        }

        return $grouped;
    }

    // ==========================================
    // Private Methods — Database
    // ==========================================

    private function getCartItemsFromDatabase(): array
{
    $cartItems = CartItem::where('user_id', Auth::id())
        ->with('product')
        ->get();

    return $cartItems->map(function ($item) {
        $optionIds = json_decode($item->variation_type_option_ids, true) ?? [];

        $options = VariationTypeOption::whereIn('id', $optionIds)
            ->with('variationType')
            ->get();

        return [
            'product_id' => $item->product_id,
            'slug'       => $item->product->slug,
            'title'      => $item->product->title,
            'image'      => $item->product->getFirstMediaUrl('images'),
            'price'      => (float) $item->price,
            'quantity'   => $item->quantity,
            'options'    => $options->map(fn($opt) => [
                'id'      => $opt->id,
                'name'    => $opt->name,
                'type'    => $opt->variationType->name,
                'type_id' => $opt->variation_type_id,
            ])->toArray(),
        ];
    })->toArray();
    }

    private function saveItemToDatabase(int $productId, int $quantity, array $optionIds): void
    {
        sort($optionIds);

        $product = Product::findOrFail($productId);
        $price   = $product->getPriceForOptions($optionIds);

        $existing = CartItem::where('user_id', Auth::id())
            ->where('product_id', $productId)
            ->where('variation_type_option_ids', json_encode($optionIds))
            ->first();

        if ($existing) {
            $existing->increment('quantity', $quantity);
        } else {
            CartItem::create([
                'user_id'                   => Auth::id(),
                'product_id'                => $productId,
                'quantity'                  => $quantity,
                'price'                     => $price,
                'variation_type_option_ids' => json_encode($optionIds),
            ]);
        }
    }

    private function updateItemQuantityInDatabase(int $productId, array $optionIds, int $quantity): void
    {
        sort($optionIds);

        CartItem::where('user_id', Auth::id())
            ->where('product_id', $productId)
            ->where('variation_type_option_ids', json_encode($optionIds))
            ->update(['quantity' => $quantity]);
    }

    private function removeItemFromDatabase(int $productId, array $optionIds): void
    {
        sort($optionIds);

        CartItem::where('user_id', Auth::id())
            ->where('product_id', $productId)
            ->where('variation_type_option_ids', json_encode($optionIds))
            ->delete();
    }

    public function moveCartItemsToDatabase(): void
    {
        $cartData = json_decode(Cookie::get(self::COOKIE_NAME, '[]'), true);

        if (empty($cartData)) {
            return;
        }

        foreach ($cartData as $item) {
            $this->saveItemToDatabase(
                $item['product_id'],
                $item['quantity'],
                $item['option_ids']
            );
        }

        // امسح الـ cookies بعد النقل
        Cookie::queue(Cookie::forget(self::COOKIE_NAME));

        $this->cachedCartItems = null;
    }

    // ==========================================
    // Private Methods — Cookies
    // ==========================================

    private function getCartItemsFromCookies(): array
    {
        $cartData = json_decode(Cookie::get(self::COOKIE_NAME, '[]'), true);

        if (empty($cartData)) {
            return [];
        }

        $productIds = array_column($cartData, 'product_id');
        $optionIds  = array_unique(array_merge(...array_column($cartData, 'option_ids')));

        $products = Product::whereIn('id', $productIds)
            ->get()
            ->keyBy('id');

        $options = VariationTypeOption::whereIn('id', $optionIds)
            ->with('variationType')
            ->get()
            ->keyBy('id');

        return array_values(array_map(function ($item) use ($products, $options) {
            $product     = $products[$item['product_id']] ?? null;
            $itemOptions = array_filter(
                array_map(fn($id) => $options[$id] ?? null, $item['option_ids'])
            );

            if (!$product) return null;

            return [
                'product_id' => $product->id,
                'slug'       => $product->slug,
                'title'      => $product->title,
                'image'      => $product->getFirstMediaUrl('images'),
                'price'      => $product->getPriceForOptions($item['option_ids']),
                'quantity'   => $item['quantity'],
                'options'    => array_map(fn($opt) => [
                    'id'   => $opt->id,
                    'name' => $opt->name,
                    'type' => $opt->variationType->name,
                    'type_id' => $opt->variation_type_id,
                ], $itemOptions),
            ];
        }, $cartData));
    }

    private function saveItemToCookies(int $productId, int $quantity, array $optionIds): void
    {
        $cartData = json_decode(Cookie::get(self::COOKIE_NAME, '[]'), true);

        sort($optionIds);
        $key = $productId . '_' . implode('_', $optionIds);

        if (isset($cartData[$key])) {
            $cartData[$key]['quantity'] += $quantity;
        } else {
            $cartData[$key] = [
                'product_id' => $productId,
                'option_ids' => $optionIds,
                'quantity'   => $quantity,
            ];
        }

        Cookie::queue(self::COOKIE_NAME, json_encode($cartData), self::COOKIE_LIFETIME);
    }

    private function updateItemQuantityInCookies(int $productId, array $optionIds, int $quantity): void
    {
        $cartData = json_decode(Cookie::get(self::COOKIE_NAME, '[]'), true);

        sort($optionIds);
        $key = $productId . '_' . implode('_', $optionIds);

        if (isset($cartData[$key])) {
            $cartData[$key]['quantity'] = $quantity;
            Cookie::queue(self::COOKIE_NAME, json_encode($cartData), self::COOKIE_LIFETIME);
        }
    }

    private function removeItemFromCookies(int $productId, array $optionIds): void
    {
        $cartData = json_decode(Cookie::get(self::COOKIE_NAME, '[]'), true);

        sort($optionIds);
        $key = $productId . '_' . implode('_', $optionIds);

        if (isset($cartData[$key])) {
            unset($cartData[$key]);
            Cookie::queue(self::COOKIE_NAME, json_encode($cartData), self::COOKIE_LIFETIME);
        }
    }
}