
import { Link } from '@inertiajs/react';
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from '@/components/ui/pagination';

interface PaginationProps {
    links: {
        url: string | null;
        label: string;
        active: boolean;
    }[];
}

export default function AppPagination({ links }: PaginationProps) {
    if (links.length <= 3) return null;

    return (
        <Pagination className="mt-8">
            <PaginationContent>
                {links.map((link, index) => {
                    // Previous
                    if (index === 0) {
                        return (
                            <PaginationItem key={index}>
                                {link.url ? (
                                    <PaginationPrevious href={link.url} />
                                ) : (
                                    <PaginationPrevious href="#" className="pointer-events-none opacity-50" />
                                )}
                            </PaginationItem>
                        );
                    }

                    // Next
                    if (index === links.length - 1) {
                        return (
                            <PaginationItem key={index}>
                                {link.url ? (
                                    <PaginationNext href={link.url} />
                                ) : (
                                    <PaginationNext href="#" className="pointer-events-none opacity-50" />
                                )}
                            </PaginationItem>
                        );
                    }

                    // Ellipsis
                    if (link.label === '...') {
                        return (
                            <PaginationItem key={index}>
                                <PaginationEllipsis />
                            </PaginationItem>
                        );
                    }

                    // Page number
                    return (
                        <PaginationItem key={index}>
                            <PaginationLink
                                href={link.url ?? '#'}
                                isActive={link.active}
                            >
                                {link.label}
                            </PaginationLink>
                        </PaginationItem>
                    );
                })}
            </PaginationContent>
        </Pagination>
    );
}