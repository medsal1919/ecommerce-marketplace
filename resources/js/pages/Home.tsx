import { Head, Link, usePage } from '@inertiajs/react';
import StoreNavbar from '@/components/store-navbar';
import { Button } from '@/components/ui/button';
import { ShoppingBag, Truck, Shield, RotateCcw, ArrowRight, Store, Laptop, Shirt, BookOpen, Dumbbell, Home as HomeIcon } from 'lucide-react';
import ProductItem from '@/components/ProductItem';
import StoreFooter from '@/components/StoreFooter';

const DEPT_ICONS: Record<string, any> = {
    'Electronics': Laptop,
    'Fashion':     Shirt,
    'Books':       BookOpen,
    'Sports':      Dumbbell,
    'Home & Garden': HomeIcon,
};

export default function Home({ products, vendors }: { products: any; vendors: any }) {
    const { departments } = usePage().props as any;

    return (
        <>
            <Head title="Home" />
            <div className="min-h-screen bg-background">
                <StoreNavbar />

                {/* ===== HERO ===== */}
                <section className="relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background" />
                    <div className="relative max-w-7xl mx-auto px-6 py-28 flex flex-col items-center text-center gap-6">
                        <span className="text-sm font-medium bg-primary/10 text-primary px-4 py-1.5 rounded-full border border-primary/20">
                            ✨ New Collection Available
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight max-w-3xl leading-tight">
                            Discover Your
                            <span className="text-primary"> Perfect</span> Style
                        </h1>
                        <p className="text-lg text-muted-foreground max-w-xl">
                            Shop the latest trends with confidence. Quality products, fast delivery, and easy returns.
                        </p>
                        <div className="flex items-center gap-4">
                            <Button size="lg" asChild className="rounded-full px-8">
                                <Link href={route('products.index')}>
                                    <ShoppingBag className="w-5 h-5 mr-2" />
                                    Shop Now
                                </Link>
                            </Button>
                            <Button size="lg" variant="outline" asChild className="rounded-full px-8">
                                <Link href={route('products.index')}>
                                    Explore All
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </section>

                {/* ===== FEATURES ===== */}
                <section className="border-t border-b bg-muted/30">
                    <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: Truck,     title: 'Free Shipping',   desc: 'On all orders over $50' },
                            { icon: Shield,    title: 'Secure Payment',  desc: '100% secure transactions' },
                            { icon: RotateCcw, title: 'Easy Returns',    desc: '30-day return policy' },
                        ].map(({ icon: Icon, title, desc }) => (
                            <div key={title} className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                                    <Icon className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-semibold">{title}</h3>
                                    <p className="text-sm text-muted-foreground">{desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ===== CATEGORIES ===== */}
                <section className="max-w-7xl mx-auto px-6 py-16">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-bold">Shop by Category</h2>
                        <Link href={route('products.index')} className="text-sm text-primary hover:underline flex items-center gap-1">
                            View All <ArrowRight className="w-3 h-3" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                        {departments?.map((dept: any) => {
                            const Icon = DEPT_ICONS[dept.name] ?? Store;
                            return (
                                <Link
                                    key={dept.id}
                                    href={route('products.index', { department: dept.id })}
                                    className="group flex flex-col items-center gap-3 p-6 rounded-2xl border border-border/50 bg-card hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
                                >
                                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                        <Icon className="w-7 h-7 text-primary" />
                                    </div>
                                    <span className="text-sm font-medium text-center">{dept.name}</span>
                                </Link>
                            );
                        })}
                    </div>
                </section>

                {/* ===== BANNER ===== */}
                <section className="max-w-7xl mx-auto px-6 pb-16">
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-primary/70 p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="absolute inset-0 opacity-10">
                            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white translate-x-1/2 -translate-y-1/2" />
                            <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white -translate-x-1/2 translate-y-1/2" />
                        </div>
                        <div className="relative text-white">
                            <p className="text-sm font-medium opacity-80 mb-2">Limited Time Offer</p>
                            <h2 className="text-3xl md:text-4xl font-bold mb-3">Sale Up to 50% Off</h2>
                            <p className="opacity-80">Don't miss out on our biggest sale of the year!</p>
                        </div>
                        <Button size="lg" variant="secondary" asChild className="relative rounded-full px-8 shrink-0">
                            <Link href={route('products.index')}>
                                Shop the Sale
                                <ArrowRight className="w-4 h-4 ml-2" />
                            </Link>
                        </Button>
                    </div>
                </section>

                {/* ===== LATEST PRODUCTS ===== */}
                <section className="max-w-7xl mx-auto px-6 pb-16">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-bold">Latest Products</h2>
                        <Link href={route('products.index')} className="text-sm text-primary hover:underline flex items-center gap-1">
                            View All <ArrowRight className="w-3 h-3" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {products.map((product: any) => (
                            <ProductItem key={product.id} product={product} />
                        ))}
                    </div>
                </section>

                {/* ===== VENDORS ===== */}
                {vendors?.length > 0 && (
                    <section className="border-t bg-muted/20">
                        <div className="max-w-7xl mx-auto px-6 py-16">
                            <div className="flex items-center justify-between mb-8">
                                <h2 className="text-2xl font-bold">Our Top Stores</h2>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                                {vendors.map((vendor: any) => (
                                    <Link
                                        key={vendor.user_id}
                                        href={route('vendor.show', vendor.user_id)}
                                        className="group flex flex-col items-center gap-3 p-4 rounded-2xl border border-border/50 bg-card hover:border-primary/30 hover:shadow-lg transition-all duration-300"
                                    >
                                        <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors overflow-hidden">
                                            {vendor.cover_image ? (
                                                <img src={vendor.cover_image} alt={vendor.store_name} className="w-full h-full object-cover" />
                                            ) : (
                                                <Store className="w-6 h-6 text-primary" />
                                            )}
                                        </div>
                                        <span className="text-xs font-medium text-center line-clamp-1">{vendor.store_name}</span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* ===== FOOTER ===== */}
                <StoreFooter />

            </div>
        </>
    );
}