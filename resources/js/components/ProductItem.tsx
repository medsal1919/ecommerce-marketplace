import { Store, Tag } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Link, router } from '@inertiajs/react';

interface Product {
    id: number;
    title: string;
    slug: string;
    price: number;
    quantity: number;
    image: string;
    user: { 
        id: number; 
        name: string;
        vendor_id: number | null; 
    };
    departement: { id: number; name: string };
}

export default function ProductItem({ product }: { product: Product }) {
    console.log('vendor_id:', product.user.vendor_id);
    return (
        <div className="flex p-3 flex-col bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 cursor-pointer group">
            
            {/* Image — clickable لـ product */}
            <Link href={route('products.show', product.slug)} className="block">
                <div className="relative overflow-hidden bg-muted aspect-square">
                    {product.image ? (
                        <img src={product.image} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center">
                            <Tag className="w-12 h-12 text-muted-foreground/30" />
                        </div>
                    )}
                    {product.quantity === 0 && (
                        <div className="absolute inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center">
                            <Badge variant="secondary">Out of Stock</Badge>
                        </div>
                    )}
                </div>
            </Link>

            {/* Content */}
            <Link href={route('products.show', product.slug)} className=" flex flex-col gap-3 p-4 flex-1">
                <Link
                    href={route('products.index', {
                        department: product.departement.id,
                    })}
                    className="text-xs font-medium text-primary/70 hover:underline cursor-pointer"
                >
                    {product.departement.name}
                </Link>
                <h3 className="font-semibold text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                    {product.title}
                </h3>
            </Link>

            {/* Vendor + Price — خارج الـ Link */}
            <div className="px-4 pb-4 flex flex-col gap-3">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Store className="w-3.5 h-3.5" />
                    {product.user.vendor_id ? (
                        <Link
                            href={route('vendor.show', product.user.vendor_id)}
                            className="text-xs font-medium text-primary/70 hover:underline cursor-pointer"
                        >
                            by {product.user.name}
                        </Link>
                    ) : (
                        <span className="font-medium text-foreground">by {product.user.name}</span>
                    )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-border/50">
                    <span className="text-xl font-bold text-foreground">
                        ${Number(product.price).toFixed(2)}
                    </span>
                </div>
            </div>

        </div>
    );
}