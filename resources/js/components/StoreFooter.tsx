import { Link, usePage } from "@inertiajs/react";

export default function StoreFooter(){
    const {departments} = usePage().props as any
    return (
        <footer className="border-t bg-muted/30 mt-10">
                    <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div>
                            <h3 className="font-bold text-lg mb-4">MyStore</h3>
                            <p className="text-sm text-muted-foreground">Your one-stop marketplace for quality products from trusted vendors.</p>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-4">Shop</h4>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li><Link href={route('products.index')} className="hover:text-foreground transition-colors">All Products</Link></li>
                                {departments?.slice(0, 4).map((d: any) => (
                                    <li key={d.id}><Link href={route('products.index', { department: d.id })} className="hover:text-foreground transition-colors">{d.name}</Link></li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-4">Account</h4>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li><Link href="/settings/profile" className="hover:text-foreground transition-colors">Profile</Link></li>
                                <li><Link href={route('cart.index')} className="hover:text-foreground transition-colors">Cart</Link></li>
                                <li><Link href="/login" className="hover:text-foreground transition-colors">Login</Link></li>
                                <li><Link href="/register" className="hover:text-foreground transition-colors">Register</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-4">Sell With Us</h4>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li><Link href="/settings/profile" className="hover:text-foreground transition-colors">Become a Vendor</Link></li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t">
                        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center  text-sm text-muted-foreground">
                            <p className='m-auto'>© 2025 MyStore. All rights reserved.</p>
                        </div>
                    </div>
                </footer>
    )
}