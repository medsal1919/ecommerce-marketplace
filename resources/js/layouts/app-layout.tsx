import StoreLayout from '@/layouts/store-layout';

interface AppLayoutProps {
    children: React.ReactNode;
}

export default ({ children, ...props }: AppLayoutProps) => (
    <StoreLayout {...props}>
        {children}
    </StoreLayout>
);