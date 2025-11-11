'use client';

import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationPrevious,
    PaginationNext,
    PaginationEllipsis,
} from '@/components/ui/pagination';
import { Button } from '@/components/ui/button';

interface CustomPaginationProps {
    currentPage: number;
    lastPage: number;
    onPageChange: (page: number) => void;
}

export function CustomPagination({ currentPage, lastPage, onPageChange }: CustomPaginationProps) {
    const pages: (number | 'ellipsis')[] = [];

    // Hiển thị các trang: 1 ... current-1, current, current+1 ... last
    for (let i = 1; i <= lastPage; i++) {
        if (i === 1 || i === lastPage || Math.abs(i - currentPage) <= 1) {
            pages.push(i);
        } else if (pages[pages.length - 1] !== 'ellipsis') {
            pages.push('ellipsis');
        }
    }

    return (
        <Pagination>
            <PaginationContent>
                {/* Previous */}
                <PaginationItem>
                    <PaginationPrevious
                        onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
                        className={`${currentPage <= 1 ? 'opacity-50 pointer-events-none' : ''}`}
                    >
                        Prev
                    </PaginationPrevious>
                </PaginationItem>

                {/* Page numbers */}
                {pages.map((page, idx) =>
                    page === 'ellipsis' ? (
                        <PaginationItem key={idx}>
                            <PaginationEllipsis />
                        </PaginationItem>
                    ) : (
                        <PaginationItem key={idx}>
                            <PaginationLink>
                                <Button
                                    className='bg-primary-admin hover:bg-primary-admin rounded-full'
                                    variant={page === currentPage ? 'default' : 'outline'}
                                    onClick={() => onPageChange(page as number)}
                                >
                                    {page}
                                </Button>
                            </PaginationLink>
                        </PaginationItem>
                    )
                )}

                {/* Next */}
                <PaginationItem>
                    <PaginationNext
                        onClick={() => currentPage < lastPage && onPageChange(currentPage + 1)}
                        className={`${currentPage >= lastPage ? 'opacity-50 pointer-events-none' : ''}`}
                    >
                        Next
                    </PaginationNext>
                </PaginationItem>
            </PaginationContent>
        </Pagination>
    );
}
