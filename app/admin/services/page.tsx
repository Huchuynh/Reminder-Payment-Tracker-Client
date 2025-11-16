'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React, { useState } from 'react'
import { Service } from '@/models/service';
import { DataTable } from '@/components/shared/DataTable';
import { CustomPagination as Pagination } from "@/components/shared/Pagination";
import { ApiPagination } from '@/models/api';
import { Input } from '@/components/ui/input';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';
import { getServiceColumns } from './columns';
import toast from 'react-hot-toast';
import { getAllServices } from '@/hooks/service/useGetServiceList';
import { deleteService } from '@/hooks/service/useDeleteService';
import { useSearchParams } from 'next/navigation';
import Search from '@/components/user/Search';
import Sort from '@/components/user/Sort';
import { Skeleton } from '@/components/ui/skeleton';

const perPage = 5;

const Services = () => {
    const searchParams = useSearchParams();

    const buildQueryObject = () => {
        const params = new URLSearchParams(searchParams);
        const sortBy = params.get('sort')?.toString().split("-")[0] ?? 'created_at';
        const sortOrder = params.get('sort')?.toString().split("-")[1] ?? 'desc';

        return {
            page: 1,
            limit: perPage,
            search: params.get('search')?.toString() ?? '',
            sort_by: sortBy,
            sort_order: sortOrder,
        };
    };

    const [query, setQuery] = useState<ApiPagination>(buildQueryObject());
    const { data: servicesData, isLoading, mutate } = getAllServices(query);

    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedService, setSelectedService] = useState<Service | null>(null);

    const [selectedRowsByPage, setSelectedRowsByPage] = useState<{ [page: number]: Set<string> }>({});
    const [pageIndex, setPageIndex] = useState(1);

    const columns = getServiceColumns(pageIndex, selectedRowsByPage, setSelectedRowsByPage)

    const getAllSelectedIds = (selectedRowsByPage: { [page: number]: Set<string> }) => {
        return Object.values(selectedRowsByPage).reduce<string[]>((acc, set) => {
            set.forEach(id => acc.push(id));
            return acc;
        }, []);
    };

    const handleSearch = () => {
        setSelectedRowsByPage({});
        setQuery(buildQueryObject());
        mutate();
    }

    const handlePageChange = (page: number) => {
        setPageIndex(page);
        setQuery((prev) => ({
            ...prev,
            page,
        }));
    };

    const handleDeleteClick = () => {
        setDeleteDialogOpen(true);
    };

    const handleConfirmDelete = async () => {
        const selectedIds = getAllSelectedIds(selectedRowsByPage);

        try {
            const response = await deleteService(selectedIds.map(id => Number(id)));
            mutate();
            toast.success(response.message || 'Service deleted successfully.');
        } catch (error: any) {
            console.error('Failed to delete service:', error);
            toast.error(error?.message || 'Failed to delete service. Please try again.');
        } finally {
            setSelectedService(null);
        }

    }

    return (
        <section className="w-full rounded-2xl bg-white p-7">
            <div className="flex gap-5 flex-wrap items-center justify-between mb-5">
                <h2 className="text-xl font-semibold">All Services</h2>
                <div className="flex items-center gap-5 xs:flex-wrap xl:flex-nowrap">
                    <Search />
                    <Sort />

                    <Button
                        className='bg-primary-admin hover:bg-primary-admin/80'
                        size="sm"
                        onClick={handleSearch}
                    >
                        Search
                    </Button>
                </div>
            </div>


            <div className="mt-7 w-full overflow-hidden">
                <div className="flex items-center gap-2 justify-end mb-5">

                    <Button
                        variant="outline"
                        disabled={!selectedRowsByPage[pageIndex]?.size}
                        onClick={handleDeleteClick}
                        className="bg-red-800 text-white hover:bg-red-800/80 hover:text-white"
                    >
                        Delete
                    </Button>

                </div>
                {isLoading ? <Skeleton className='h-40 w-full mb-4' /> : <>
                    <DataTable
                        columns={columns}
                        data={servicesData?.data ?? []}
                    />
                    <span className="text-sm text-gray-500">
                        {`${getAllSelectedIds(selectedRowsByPage).length} of ${servicesData?.meta.total} selected`}
                    </span>
                    <Pagination
                        currentPage={servicesData?.meta.current_page}
                        lastPage={servicesData?.meta.last_page}
                        onPageChange={handlePageChange}
                    />
                </>}
            </div>

            <ConfirmDialog
                open={deleteDialogOpen}
                onOpenChange={setDeleteDialogOpen}
                title="Delete Service"
                description={`Are you sure you want to delete selected services?`}
                confirmText="Delete"
                cancelText="Cancel"
                onConfirm={handleConfirmDelete}
            />

        </section>
    );
}

export default Services