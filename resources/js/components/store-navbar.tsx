
import { Link, router, usePage } from '@inertiajs/react';
import { ShoppingCart, Search, ChevronDown } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuList,
    NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import FlashMessage from './FlashMessage';
import { useState } from 'react';

export default function StoreNavbar() {
    const { auth, cartTotalQuantity, departments } = usePage().props as any;
   console.log(auth);
    const getInitials = (name: string) =>
        name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2);

    return (
        <>
            <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">

                    {/* LOGO */}
                    <Link href="/" className="text-xl font-bold tracking-tight flex-shrink-0">
                        MyStore
                    </Link>

                    {/* DEPARTMENTS NAVIGATION */}
                    <NavigationMenu className="hidden md:flex">
                        <NavigationMenuList>
                            {departments?.map((dept: any) => (
                                <NavigationMenuItem key={dept.id}>
                                    <NavigationMenuTrigger className="text-sm font-medium">
                                        {dept.name}
                                    </NavigationMenuTrigger>
                                    <NavigationMenuContent>
                                        <div className="w-48 p-2">
                                            <Link
                                                href={route('products.index', { department: dept.id })}
                                                className="block px-3 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-lg transition-colors mb-1"
                                            >
                                                All {dept.name}
                                            </Link>
                                            <div className="border-t border-border/50 my-1" />
                                            {dept.categories?.map((cat: any) => (
                                                <Link
                                                    key={cat.id}
                                                    href={route('products.index', { category: cat.id })}
                                                    className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
                                                >
                                                    {cat.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </NavigationMenuContent>
                                </NavigationMenuItem>
                            ))}
                        </NavigationMenuList>
                    </NavigationMenu>
                    <Link href={route('products.index')}>
                       All Products
                    </Link>

                    {auth.user?.role === 'admin' && (
                        <Link
                            href="/admin"
                            className="text-sm font-medium text-muted-foreground hover:text-foreground"
                        >
                            Admin Panel
                        </Link>
                    )}

                    {auth.user?.vendor && (
                        <Link
                            href="/admin"
                            className="text-sm font-medium text-muted-foreground hover:text-foreground"
                        >
                            Vendor Dashboard
                        </Link>
                    )} 
                    {/* RIGHT */}
                    <div className="flex items-center gap-2">

                        {/* CART */}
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

                        {/* USER */}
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