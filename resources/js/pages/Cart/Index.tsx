// resources/js/Pages/Cart/Index.tsx

import { Head, Link } from '@inertiajs/react';
import { ShoppingBag, ArrowLeft, Store } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import StoreNavbar from '@/components/store-navbar';
import CartItem from '@/components/CartItem';

interface Option {
  id: number;
  name: string;
  type: string;
  type_id: number;
}

interface CartItemType {
  product_id: number;
  slug: string;
  title: string;
  image: string;
  price: number;
  quantity: number;
  options: Option[];
}

interface VendorGroup {
  vendor: {
    id: number;
    store_name: string;
  };
  items: CartItemType[];
  totalPrice: number;
  totalQuantity: number;
}

interface Props {
  cartItems: Record<number, VendorGroup>;
  totalPrice: number;
  totalQuantity: number;
}

export default function Index({ cartItems, totalPrice, totalQuantity }: Props) {
  const groups = Object.values(cartItems);
  const isEmpty = groups.length === 0;

  return (
    <>
      <Head title="Cart" />

      <div className="min-h-screen bg-background">
        <StoreNavbar />

        <div className="max-w-6xl mx-auto px-6 py-12">

          {/* Header */}
          <div className="flex items-center gap-4 mb-10">
            <Link
              href={route('home')}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                Shopping Cart
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                {totalQuantity} {totalQuantity === 1 ? 'item' : 'items'}
              </p>
            </div>
          </div>

          {/* Empty State */}
          {isEmpty ? (
            <div className="flex flex-col items-center justify-center py-32 gap-6 text-center">
              <div className="w-20 h-20 rounded-2xl bg-muted flex items-center justify-center">
                <ShoppingBag className="w-10 h-10 text-muted-foreground/50" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">Your cart is empty</h2>
                <p className="text-muted-foreground mt-1 text-sm">
                  Looks like you haven't added anything yet.
                </p>
              </div>
              <Button asChild>
                <Link href={route('home')}>
                  Continue Shopping
                </Link>
              </Button>
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row gap-8">

              {/* Cart Items */}
              <div className="flex-1 flex flex-col gap-6">
                {groups.map(group => (
                  <div
                    key={group.vendor.id}
                    className="bg-card border border-border/50 rounded-2xl overflow-hidden"
                  >
                    {/* Vendor Header */}
                    <div className="flex items-center gap-2 px-6 py-4 border-b border-border/50 bg-muted/30">
                      <Store className="w-4 h-4 text-muted-foreground" />
                      <span className="font-semibold text-sm">
                        {group.vendor.store_name}
                      </span>
                      <span className="text-xs text-muted-foreground ml-auto">
                        {group.totalQuantity} {group.totalQuantity === 1 ? 'item' : 'items'}
                      </span>
                    </div>

                    {/* Items */}
                    <div className="px-6">
                      {group.items.map(item => (
                        <CartItem
                          key={`${item.product_id}-${item.options.map(o => o.id).join('-')}`}
                          item={item}
                        />
                      ))}
                    </div>

                    {/* Vendor Subtotal */}
                    <div className="flex items-center justify-between px-6 py-4 border-t border-border/50 bg-muted/20">
                      Subtotal
                      <Link href={route('vendor.show', group.vendor.id)} className="font-semibold text-sm hover:text-primary transition-colors text-muted-foreground">
                          {group.vendor.store_name}
                      </Link>
                      <span className="font-bold">
                        ${Number(group.totalPrice).toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="lg:w-80 flex-shrink-0">
                <div className="bg-card border border-border/50 rounded-2xl p-6 sticky top-6">
                  <h2 className="font-bold text-lg mb-6">Order Summary</h2>

                  <div className="flex flex-col gap-3 text-sm">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Subtotal ({totalQuantity} items)</span>
                      <span>${Number(totalPrice).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Shipping</span>
                      <span className="text-green-500 dark:text-green-400">Free</span>
                    </div>
                  </div>

                  <Separator className="my-4" />

                  <div className="flex justify-between font-bold text-base mb-6">
                    <span>Total</span>
                    <span>${Number(totalPrice).toFixed(2)}</span>
                  </div>

                  <Button className="w-full" size="lg">
                    Proceed to Checkout
                  </Button>

                  <Button
                    variant="ghost"
                    className="w-full mt-2"
                    size="lg"
                    asChild
                  >
                    <Link href={route('home')}>
                      Continue Shopping
                    </Link>
                  </Button>
                </div>
              </div>

            </div>
          )}
        </div>
      </div>
    </>
  );
}