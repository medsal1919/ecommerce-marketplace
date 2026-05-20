import { Head, Link } from '@inertiajs/react';
import { MapPin, Store, Package } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import StoreNavbar from '@/components/store-navbar';
import ProductItem from '@/components/ProductItem';
import StoreFooter from '@/components/StoreFooter';

interface Vendor {
    user_id: number;
    store_name: string;
    store_address: string | null;
    status: string;
    cover_image: string | null;
}

interface Product {
    id: number;
    title: string;
    slug: string;
    price: number;
    quantity: number;
    image: string;
    user: { id: number; name: string ,vendor_id: number | null; };
    departement: { id: number; name: string };
}

interface Props {
    vendor: Vendor;
    products: {
        data: Product[];
        current_page: number;
        last_page: number;
        next_page_url: string | null;
        prev_page_url: string | null;
    };
}

export default function Show({ vendor, products }: Props) {
    return (
        <>
            <Head title={vendor.store_name} />

            <div className="min-h-screen bg-background">
                <StoreNavbar />

               
                <div className="relative w-full h-48 bg-muted overflow-hidden">
                    {vendor.cover_image ? (
                        <img
                            src={vendor.cover_image}
                            alt={vendor.store_name}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center">
                            <Store className="w-16 h-16 text-muted-foreground/20" />
                        </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                </div>

                <div className="max-w-7xl mx-auto px-6">

                    
                    <div className="flex items-center gap-4 mt-6 mb-10">
                        <div className="w-16 h-16 rounded-2xl bg-card border border-border shadow-lg flex items-center justify-center flex-shrink-0">
                            <Store className="w-8 h-8 text-muted-foreground" />
                        </div>

                        <div className="flex-1 pb-1">
                            <div className="flex items-center gap-3 flex-wrap">
                                <h1 className="text-2xl font-bold">{vendor.store_name}</h1>
                                <Badge
                                    variant="secondary"
                                    className={`
                                        ${vendor.status === 'approved'
                                            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                            : vendor.status === 'pending'
                                            ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                                            : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                        }
                                    `}
                                >
                                    {vendor.status}
                                </Badge>
                            </div>

                            <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                                {vendor.store_address && (
                                    <span className="flex items-center gap-1">
                                        <MapPin className="w-3.5 h-3.5" />
                                        {vendor.store_address}
                                    </span>
                                )}
                                <span className="flex items-center gap-1">
                                    <Package className="w-3.5 h-3.5" />
                                    {products.data.length} products
                                </span>
                            </div>
                        </div>
                    </div>

                    
                    {products.data.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-32 gap-4 text-center">
                            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center">
                                <Package className="w-8 h-8 text-muted-foreground/50" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold">No products yet</h2>
                                <p className="text-muted-foreground text-sm mt-1">
                                    This store hasn't added any products yet.
                                </p>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                                {products.data.map(product => (
                                    <ProductItem key={product.id} product={product} />
                                ))}
                            </div>

                            
                            {products.last_page > 1 && (
                                <div className="flex items-center justify-center gap-2 mt-12">
                                    {products.prev_page_url && (
                                        <Link
                                            href={products.prev_page_url}
                                            className="px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors text-sm"
                                        >
                                            Previous
                                        </Link>
                                    )}
                                    <span className="text-sm text-muted-foreground">
                                        Page {products.current_page} of {products.last_page}
                                    </span>
                                    {products.next_page_url && (
                                        <Link
                                            href={products.next_page_url}
                                            className="px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors text-sm"
                                        >
                                            Next
                                        </Link>
                                    )}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
            <StoreFooter />
        </>
    );
}