import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { type NavItem } from '@/types';
import { Link, router } from '@inertiajs/react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { useState } from 'react';
import { Store } from 'lucide-react';
import VendorForm from '@/components/VendorForm';

const sidebarNavItems: NavItem[] = [
    { title: 'Profile',    url: '/settings/profile',    icon: null },
    { title: 'Password',   url: '/settings/password',   icon: null },
    { title: 'Appearance', url: '/settings/appearance', icon: null },
];

interface Vendor {
    user_id: number;
    status: string;
    store_name: string;
    store_address: string | null;
    cover_image: string | null;
}

export default function SettingsLayout({
    children,
    vendor,
    isAdmin,
}: {
    children: React.ReactNode;
    vendor?: Vendor | null;
    isAdmin?: boolean;
}) {
    const currentPath = window.location.pathname;
    const [open, setOpen] = useState(false);

    const becomeVendor = () => {
        router.post(route('vendor.store'), {}, {
            onSuccess: () => setOpen(false),
        });
    };

    return (
        <div className="px-4 py-6">
            <Heading title="Settings" description="Manage your profile and account settings" />

            <div className="flex flex-col space-y-8 lg:flex-row lg:space-y-0 lg:space-x-12">
                <aside className="w-full max-w-xl lg:w-48">
                    <nav className="flex flex-col space-y-1 space-x-0">
                        {sidebarNavItems.map((item) => (
                            <Button
                                key={item.url}
                                size="sm"
                                variant="ghost"
                                asChild
                                className={cn('w-full justify-start', {
                                    'bg-muted': currentPath === item.url,
                                })}
                            >
                                <Link href={item.url} prefetch>
                                    {item.title}
                                </Link>
                            </Button>
                        ))}
                    </nav>
                </aside>

                <Separator className="my-6 md:hidden" />

                <div className="flex-1 md:max-w-2xl">
                    <section className="max-w-xl space-y-12">
                        {children}

                        {/* Vendor Section */}
                        {!isAdmin && (
                            <div className="border-t pt-6">
                                {vendor ? (
                                    <div>
                                        <div className="space-y-0.5 mb-6">
                                            <h2 className="text-xl font-semibold tracking-tight">Store Information</h2>
                                            <p className="text-muted-foreground text-sm">
                                                Manage your store details
                                                <span className={`
                                                    ml-2 text-xs px-2 py-0.5 rounded-full
                                                    ${vendor.status === 'approved'
                                                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                                        : vendor.status === 'pending'
                                                        ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                                                        : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                                    }
                                                `}>
                                                    {vendor.status}
                                                </span>
                                            </p>
                                        </div>
                                        <VendorForm vendor={vendor} />
                                    </div>
                                ) : (
                                    <div className="space-y-0.5">
                                        <h2 className="text-xl font-semibold tracking-tight">Vendor Account</h2>
                                        <p className="text-muted-foreground text-sm mb-4">
                                            Sell your products on our marketplace
                                        </p>
                                        <Dialog open={open} onOpenChange={setOpen}>
                                            <DialogTrigger asChild>
                                                <Button size="sm" className="gap-2">
                                                    <Store className="w-4 h-4" />
                                                    Become a Vendor
                                                </Button>
                                            </DialogTrigger>

                                            <DialogContent className="sm:max-w-md">
                                                <DialogHeader>
                                                    <DialogTitle>Become a Vendor</DialogTitle>
                                                    <DialogDescription>
                                                        Join our marketplace and start selling your products.
                                                    </DialogDescription>
                                                </DialogHeader>

                                                <div className="flex flex-col gap-3 py-4">
                                                    <div className="flex items-start gap-3 text-sm">
                                                        <span className="text-green-500 mt-0.5">✓</span>
                                                        <span>Create and manage your own store</span>
                                                    </div>
                                                    <div className="flex items-start gap-3 text-sm">
                                                        <span className="text-green-500 mt-0.5">✓</span>
                                                        <span>Add unlimited products with variations</span>
                                                    </div>
                                                    <div className="flex items-start gap-3 text-sm">
                                                        <span className="text-green-500 mt-0.5">✓</span>
                                                        <span>Your account will be reviewed by our team</span>
                                                    </div>
                                                </div>

                                                <DialogFooter className="gap-2">
                                                    <Button variant="outline" onClick={() => setOpen(false)}>
                                                        Cancel
                                                    </Button>
                                                    <Button onClick={becomeVendor} className="gap-2">
                                                        <Store className="w-4 h-4" />
                                                        Confirm
                                                    </Button>
                                                </DialogFooter>
                                            </DialogContent>
                                        </Dialog>
                                    </div>
                                )}
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </div>
    );
}