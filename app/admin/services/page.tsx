'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React, { useState } from 'react'
import { Service } from '@/models/service';
import { DataTable } from '@/components/shared/DataTable';
import { useService } from '@/hooks/service/useService';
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

const Services = () => {
    const { getAllServices, deleteService } = useService();
    const [query, setQuery] = useState<ApiPagination>({ page: 1, limit: 5, sort_by: 'created_at', sort_order: 'desc', search: '' });
    const { data: servicesData, isLoading, mutate } = getAllServices(query);

    const [searchInput, setSearchInput] = useState('');
    const [pendingSortBy, setPendingSortBy] = useState(query.sort_by);
    const [pendingSortOrder, setPendingSortOrder] = useState(query.sort_order);

    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedService, setSelectedService] = useState<Service | null>(null);

    // if (isLoading) return <Loading />;

    const servicesWithMutate = servicesData?.data?.map((service: Service) => ({ ...service, mutate }));
    const isDataReady = !!servicesData?.data;

    const handleSearch = () => {
        setQuery({
            ...query,
            search: searchInput,
            sort_by: pendingSortBy,
            sort_order: pendingSortOrder,
            page: 1,
        })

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

            if (response.success) {
                mutate();
                toast.success(response.message || 'Service deleted successfully.');
            } else {
                toast.error(response.message || 'Failed to delete service. Please try again.');
                return;
            }
        } catch (error) {
            console.error('Failed to delete service:', error);
            toast.error('Failed to delete service. Please try again.');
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
                <Input
                    placeholder="Search by name or provider..."
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    className="max-w-sm"
                />
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button size="sm" variant="outline">
                            Sort By: {pendingSortBy === 'created_at' ? 'Created At' : 'Updated At'} {pendingSortOrder === 'asc' ? '↑' : '↓'}
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start">
                        <DropdownMenuItem onClick={() => { setPendingSortBy('created_at'); setPendingSortOrder('asc'); }}>
                            Created At ↑
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => { setPendingSortBy('created_at'); setPendingSortOrder('desc'); }}>
                            Created At ↓
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => { setPendingSortBy('updated_at'); setPendingSortOrder('asc'); }}>
                            Updated At ↑
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => { setPendingSortBy('updated_at'); setPendingSortOrder('desc'); }}>
                            Updated At ↓
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>

                <Button
                    className='bg-primary-admin'
                    size="sm"
                    onClick={handleSearch}
                >
                    Search
                </Button>
            </div>

            <div className="mt-7 w-full overflow-hidden">
                <div className={`transition-opacity duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
                    <DataTable
                        columns={columns}
                        data={isDataReady ? servicesWithMutate : Array.from({ length: query.limit }, (_, i) => ({ id: i, name: '', provider: '', icon: '' }))}
                    />
                </div>

                <Pagination
                    currentPage={servicesData?.meta.current_page}
                    lastPage={servicesData?.meta.last_page}
                    onPageChange={handlePageChange}
                />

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