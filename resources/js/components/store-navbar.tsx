import { Link, router, usePage } from '@inertiajs/react';
import { ShoppingCart } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import FlashMessage from './FlashMessage';
import { useState } from 'react';

export default function StoreNavbar({ cartCount = 0 }) {
    const { auth, cartTotalQuantity } = usePage().props as any;
    const { departments, categories } = usePage().props as any;
    const getInitials = (name: string) => {
        return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
    };
    const [selectedDepartment, setSelectedDepartment] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const handleFilter = () => {
        router.get(route('products.index'), {
            department: selectedDepartment || undefined,
            category: selectedCategory || undefined,
        });
    };
    const filteredCategories = selectedDepartment
        ? categories.filter(
            (category: any) =>
                category.departement_id == selectedDepartment
        )
        : categories;
    return (
        <>
            <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">

                    {/* LOGO */}
                    <Link href="/" className="text-xl font-bold tracking-tight">
                        MyStore
                    </Link>

                    <div>
                        <select
                            value={selectedDepartment}
                            onChange={(e) => {
                                setSelectedDepartment(e.target.value);
                                setSelectedCategory('');
                            }}
                            className="border rounded-md px-3 py-2"
                        >
                            <option value="">All Departments</option>

                            {departments.map((department: any) => (
                                <option
                                    key={department.id}
                                    value={department.id}
                                >
                                    {department.name}
                                </option>
                            ))}
                        </select>
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="border rounded-md px-3 py-2"
                        >
                            <option value="">All Categories</option>

                            {filteredCategories.map((category: any) => (
                                <option
                                    key={category.id}
                                    value={category.id}
                                >
                                    {category.name}
                                </option>
                            ))}
                        </select>
                        <button
                            onClick={handleFilter}
                            className="bg-black text-white px-4 py-2 rounded-md"
                        >
                            Search
                        </button>
                    </div>

                    {/* LINKS */}
                    <div className="hidden md:flex items-center gap-6 text-sm font-medium">
                        <Link href={route('products.index')} className="text-muted-foreground hover:text-foreground transition-colors">
                            Products
                        </Link>
                        
                    </div>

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