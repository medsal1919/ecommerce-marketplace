import StoreNavbar from '@/components/store-navbar';

export default function StoreLayout({ children, cartCount = 0 }) {
    return (
        <div className="min-h-screen bg-background">
            <StoreNavbar cartCount={cartCount} />
            <main>
                {children}
            </main>
        </div>
    );
}