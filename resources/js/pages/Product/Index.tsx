
import ProductItem from '@/components/ProductItem';
import StoreNavbar from '@/components/store-navbar';
import { Head, Link, usePage } from '@inertiajs/react';
import { Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AppPagination from '@/components/AppPagination';
import StoreFooter from '@/components/StoreFooter';

export default function Index({ products, filters }: any) {
    const { departments } = usePage().props as any;

    const activeDept = departments?.find((d: any) => d.id == filters?.department);
    const activeCat  = activeDept?.categories?.find((c: any) => c.id == filters?.category);

    return (
        <>
            <Head title="Products" />
            <div className="min-h-screen bg-background">
                <StoreNavbar />

                <div className="max-w-7xl mx-auto px-6 py-10">

                    
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">
                                {activeCat?.name ?? activeDept?.name ?? 'All Products'}
                            </h1>
                            <p className="text-muted-foreground text-sm mt-1">
                                {products.total} products found
                            </p>
                        </div>

                        
                        {(filters?.department || filters?.category) && (
                            <Button variant="outline" size="sm" asChild>
                                <Link href={route('products.index')}>
                                    Clear filters
                                </Link>
                            </Button>
                        )}
                    </div>

                    
                    {products.data.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-32 gap-4 text-center">
                            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center">
                                <Package className="w-8 h-8 text-muted-foreground/50" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold">No products found</h2>
                                <p className="text-muted-foreground text-sm mt-1">
                                    Try a different category or department.
                                </p>
                            </div>
                            <Button asChild>
                                <Link href={route('products.index')}>View all products</Link>
                            </Button>
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                                {products.data.map((product: any) => (
                                    <ProductItem key={product.id} product={product} />
                                ))}
                            </div>

                            
                            {products.last_page > 1 && (
                                <div className="flex items-center justify-center gap-2 mt-12">
                                    {products.prev_page_url && (
                                        <Button variant="outline" asChild>
                                            <Link href={products.prev_page_url}>Previous</Link>
                                        </Button>
                                    )}
                                    <span className="text-sm text-muted-foreground px-4">
                                        Page {products.current_page} of {products.last_page}
                                    </span>
                                    {products.next_page_url && (
                                        <Button variant="outline" asChild>
                                            <Link href={products.next_page_url}>Next</Link>
                                        </Button>
                                    )}
                                </div>
                            )}
                        </>
                    )}
                </div>
                <AppPagination  links={products.meta.links} />
                <StoreFooter />
                
            </div>
        </>
    );
}