<?php

namespace App\Http\Controllers;

use App\Http\Resources\ProductListResource;
use App\Http\Resources\ProductResource;
use App\Models\Category;
use App\Models\Departement;
use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function home()
    {
        $products = Product::visible()
            ->latest()
            ->with(['user.vendor', 'departement', 'media'])
            ->limit(8)
            ->get();

        $vendors = \App\Models\Vendor::where('status', \App\VendorStatusEnum::Approved->value)
            ->limit(6)
            ->get()
            ->map(fn($v) => [
                'user_id'     => $v->user_id,
                'store_name'  => $v->store_name,
                'cover_image' => $v->getFirstMediaUrl('cover_image'),
            ]);

        return inertia('Home', [
            'products' => ProductListResource::collection($products)->resolve(),
            'vendors'  => $vendors,
        ]);
    }

    public function show(Product $product)
    {
        $product->load([
            'user',
            'departement',
            'media',
            'variationTypes.options.media',
            'variations.options',
        ]);

        return inertia('Product/Show', [
            'product'          => (new ProductResource($product))->resolve(),
            'variationOptions' => request('options', []),
        ]);
    }

    public function index(Request $request)
    {
        $query = Product::visible()
            ->with(['media', 'departement', 'category', 'user']);

        if ($request->filled('department')) {
            $query->where('departement_id', $request->department);
        }

        if ($request->filled('category')) {
            $query->where('category_id', $request->category);
        }

        if($request->has('search')){
            $query->where('title' , 'like' , '%' . request('search') . '%');
        }

        $products = $query
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return inertia('Product/Index', [
            'products' => ProductResource::collection($products),
        ]);
    }

}
