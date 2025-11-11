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

    const handleSearch = () => {
        setQuery(buildQueryObject());
        mutate();
    }

    const handlePageChange = (page: number) => {
        setQuery((prev) => ({
            ...prev,
            page,
        }));
    };

    const handleDeleteClick = (service: Service) => {
        setSelectedService(service);
        setDeleteDialogOpen(true);
    };
    const columns = getServiceColumns(handleDeleteClick)

    const handleConfirmDelete = async () => {
        if (!selectedService) return;

        try {
            const response = await deleteService(selectedService.id);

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
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h2 className="text-xl font-semibold">All Services</h2>
                <Button className="bg-primary-admin" asChild>
                    <Link href="/admin/services/new" className="text-white">
                        + Create a New Service
                    </Link>
                </Button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
                <Search />
                <Sort />

                <Button
                    className='bg-primary-admin'
                    size="sm"
                    onClick={handleSearch}
                >
                    Search
                </Button>
            </div>

            <div className="mt-7 w-full overflow-hidden">
                {isLoading ? <Skeleton className='h-40 w-full mb-4' /> : <>
                    <DataTable
                        columns={columns}
                        data={servicesData?.data ?? []}
                    />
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
                description={`Are you sure you want to delete "${selectedService?.name}"?`}
                confirmText="Delete"
                cancelText="Cancel"
                onConfirm={handleConfirmDelete}
            />

        </section>
    );
}

export default Services