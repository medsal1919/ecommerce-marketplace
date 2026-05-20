import { Link, router, usePage } from '@inertiajs/react';
import { ShoppingCart, ChevronDown, Search } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
    DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import FlashMessage from './FlashMessage';

import { useState } from 'react';

import {
    
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuList,
    NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';

export default function StoreNavbar() {
    const { auth, cartTotalQuantity, departments } = usePage().props as any;
    const isAdminOrVendor = auth?.user?.roles?.includes('Admin') || auth?.user?.roles?.includes('Vendor');
    const getInitials = (name: string) =>
        name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2);
    const [search, setSearch] = useState('');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (search.trim()) {
            router.get(route('products.index'), { search });
        }
    };

    return (
        <>
            <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">

                 
                    <Link href="/" className="text-xl font-bold tracking-tight flex-shrink-0">
                        MyStore
                    </Link>

                    
                     <div className="hidden md:flex items-center gap-1">
                        {departments?.map((dept: any) => (
                            <DropdownMenu key={dept.id}>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="sm" className="gap-1 text-sm font-medium">
                                        {dept.name}
                                        <ChevronDown className="w-3 h-3" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="start" className="w-48">
                                    <DropdownMenuItem asChild>
                                        <Link href={route('products.index', { department: dept.id })}>
                                            All {dept.name}
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    {dept.categories?.map((cat: any) => (
                                        <DropdownMenuItem key={cat.id} asChild>
                                            <Link href={route('products.index', { category: cat.id })}>
                                                {cat.name}
                                            </Link>
                                        </DropdownMenuItem>
                                    ))}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ))}
                    </div>

                    <form onSubmit={handleSearch} className="flex items-center gap-2">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <input
                                type="text"
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                placeholder="Search products..."
                                className="pl-9 pr-4 py-2 text-sm rounded-lg border border-border bg-muted/50 focus:outline-none focus:ring-2 focus:ring-ring w-48 focus:w-64 transition-all"
                            />
                        </div>
                    </form>

                    <Link className="text-sm text-muted-foreground hover:text-foreground transition-colors" href={route('products.index')}>
                        All Products
                    </Link>

                    {isAdminOrVendor && (
                        <a href="/admin" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                            Dashboard
                        </a>
                    )}

                   
                    <div className="flex items-center gap-2">

                        
                        <Button variant="ghost" size="icon" className="relative" asChild>
                            <Link href={route('cart.index')}>
                                <ShoppingCart className="w-5 h-5" />
                                {cartTotalQuantity > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                                        {cartTotalQuantity}
                                    </span>
                                )}
                            </Link>
                        </Button>

                        
                        {auth?.user ? (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <button className="rounded-full focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                                        <Avatar className="w-8 h-8 cursor-pointer">
                                            <AvatarFallback className="text-xs font-semibold bg-primary text-primary-foreground">
                                                {getInitials(auth.user.name)}
                                            </AvatarFallback>
                                        </Avatar>
                                    </button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-48">
                                    <DropdownMenuLabel>{auth.user.name}</DropdownMenuLabel>
                                    <DropdownMenuLabel className="text-xs text-muted-foreground font-normal -mt-2">
                                        {auth.user.email}
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem asChild>
                                        <Link href="/settings/profile">Profile</Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem
                                        className="text-red-500 focus:text-red-500"
                                        onClick={() => router.post(route('logout'))}
                                    >
                                        Logout
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <div className="flex items-center gap-2">
                                <Button variant="ghost" size="sm" asChild>
                                    <Link href="/login">Login</Link>
                                </Button>
                                <Button size="sm" asChild>
                                    <Link href="/register">Register</Link>
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </nav>
            <FlashMessage />
        </>
    );
}