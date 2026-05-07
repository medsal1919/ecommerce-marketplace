import { Head, Link, usePage } from '@inertiajs/react';
import StoreNavbar from '@/components/store-navbar';
import { Button } from '@/components/ui/button';
import { ShoppingBag, Truck, Shield, RotateCcw } from 'lucide-react';
import ProductItem from '@/components/ProductItem';
import AppPagination from '@/components/AppPagination';

export default function Home({ products }: { products: any }) {
    const { auth } = usePage().props as any;
    console.log(products)

    return (
        <>
            <Head title="Home" />

            <div className="min-h-screen bg-background">
                <StoreNavbar />

                {/* HERO */}
                <section className="max-w-7xl mx-auto px-6 py-24 flex flex-col items-center text-center gap-6">
                    <span className="text-sm font-medium bg-primary/10 text-primary px-3 py-1 rounded-full">
                        New Collection Available
                    </span>

                    <h1 className="text-5xl md:text-6xl font-bold tracking-tight max-w-3xl">
                        Discover Your Perfect Style
                    </h1>

                    <p className="text-lg text-muted-foreground max-w-xl">
                        Shop the latest trends with confidence. Quality products, fast delivery, and easy returns.
                    </p>

                    <div className="flex items-center gap-4">
                        <Button size="lg" asChild>
                            <Link href={route('products.index')}>
                                <ShoppingBag className="w-5 h-5 mr-2" />
                                Shop Now
                            </Link>
                        </Button>
                        
                    </div>
                </section>

                {/* FEATURES */}
                <section className="border-t">
                    <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                <Truck className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-semibold">Free Shipping</h3>
                                <p className="text-sm text-muted-foreground">On all orders over $50</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                <Shield className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-semibold">Secure Payment</h3>
                                <p className="text-sm text-muted-foreground">100% secure transactions</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                <RotateCcw className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-semibold">Easy Returns</h3>
                                <p className="text-sm text-muted-foreground">30-day return policy</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="max-w-7xl mx-auto px-6 py-12">
                    <h2 className="text-2xl font-bold mb-8">Latest Products</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {products.data.map((product: any) => (
                            <ProductItem key={product.id} product={product} />
                        ))}
                    </div>
                </section>
                <AppPagination links={products.meta.links} />
            </div>
        </>
    );
}