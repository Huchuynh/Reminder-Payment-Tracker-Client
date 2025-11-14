'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React, { useMemo, useState } from 'react'
import { Service } from '@/models/service';
import { DataTable } from '@/components/shared/DataTable';
import { CustomPagination as Pagination } from "@/components/shared/Pagination";
import { AccountApiPagination, ApiPagination } from '@/models/api';
import { Input } from '@/components/ui/input';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';
// import { getServiceColumns } from './columns';
import toast from 'react-hot-toast';
import { getAllServices } from '@/hooks/service/useGetServiceList';
import { deleteService } from '@/hooks/service/useDeleteService';
import { useSearchParams } from 'next/navigation';
import { SubscriptionStatus } from '@/models/subscription';
import { useGetAccountWithSubscription } from '@/hooks/account/useGetAccountWithSubscription';
import { getAccountColumns } from './columns';
import Search from '@/components/user/Search';
import { Skeleton } from '@/components/ui/skeleton';
import { accountStatus } from "@/constants";
import LastActiveSelect from '@/components/admin/LastActiveSelect';
import AccountStatusSelect from '@/components/admin/AccountStatusSelect';
import { accountApi } from '@/api/account';

const perPage = 5;

const Accounts = () => {
    const searchParams = useSearchParams();
    const params = new URLSearchParams(searchParams);

    const buildQueryObject = () => {
        return {
            page: 1,
            limit: perPage,
            search: params.get('search')?.toString() ?? '',
            inactive_days: params.has('inactive_days') ? Number(params.get('inactive_days')) : undefined,
            is_active: params.has('is_active') ? Number(params.get('is_active')) : 1,
        };
    };

    const [query, setQuery] = useState<AccountApiPagination>(buildQueryObject());

    const {
        data: accountData,
        isLoading,
        mutate
    } = useGetAccountWithSubscription(query);

    const [selectedRowsByPage, setSelectedRowsByPage] = useState<{ [page: number]: Set<string> }>({});
    const [pageIndex, setPageIndex] = useState(1);

    const [updateAccountStatusDialogOpen, setUpdateAccountStatusDialogOpen] = useState(false);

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

    const getAllSelectedIds = (selectedRowsByPage: { [page: number]: Set<string> }) => {
        return Object.values(selectedRowsByPage).reduce<string[]>((acc, set) => {
            set.forEach(id => acc.push(id));
            return acc;
        }, []);
    };

    const handleActivateDeactivate = () => {
        const selectedIds = getAllSelectedIds(selectedRowsByPage);
        const isActive = query.is_active === 1 ? false : true;

        accountApi.updateAccountStatus(
            selectedIds.map(id => Number(id)),
            isActive
        ).then((response) => {
            toast.success(response.message ?? `Account(s) ${isActive ? 'deactivated' : 'activated'} successfully.`);
            setSelectedRowsByPage({});
            mutate();
        }).catch(() => {
            toast.error('An error occurred. Please try again.');
        })
    }


    const columns = getAccountColumns(pageIndex, selectedRowsByPage, setSelectedRowsByPage);

    return (
        <section className="w-full rounded-2xl bg-white p-7">
            <div className='flex gap-5 flex-wrap items-center justify-between mb-5'>
                <h2 className="text-lg font-semibold">All Accounts</h2>
                <div className="flex items-center gap-5 xs:flex-wrap xl:flex-nowrap">
                    <Search />
                    <AccountStatusSelect />
                    <LastActiveSelect />
                    <Button
                        className='bg-primary-admin hover:bg-primary-admin'
                        size="sm"
                        onClick={handleSearch}
                    >
                        Search
                    </Button>
                </div>
            </div>

            <div className="mt-7 w-full overflow-hidden">
                {/* Action buttons */}
                <div className="flex items-center gap-2 justify-end mb-5">

                    <Button
                        variant="outline"
                        disabled={!selectedRowsByPage[pageIndex]?.size}
                        onClick={() => setUpdateAccountStatusDialogOpen(true)}
                        className={
                            Number(query.is_active) === 0 ?
                                'bg-green-500 text-white hover:bg-green-500/80 hover:text-white' :
                                'bg-red-800 text-white hover:bg-red-800/80 hover:text-white'}
                    >
                        {Number(query.is_active) === 0 ? 'Activate' : 'Deactivate'}
                    </Button>

                </div>

                {isLoading ? <Skeleton className='h-40 w-full mb-4' /> : <>
                    <DataTable
                        columns={columns}
                        data={accountData?.data ?? []}
                    />
                    <span className="text-sm text-gray-500">
                        {`${getAllSelectedIds(selectedRowsByPage).length} of ${accountData?.meta.total} selected`}
                    </span>
                    <Pagination
                        currentPage={accountData?.meta.current_page}
                        lastPage={accountData?.meta.last_page}
                        onPageChange={handlePageChange}
                    />
                </>}
            </div>
            <ConfirmDialog
                open={updateAccountStatusDialogOpen}
                onOpenChange={setUpdateAccountStatusDialogOpen}
                title="Change Account Status"
                description={`Are you sure you want to change account status?`}
                confirmText="Confirm"
                cancelText="Cancel"
                onConfirm={handleActivateDeactivate}
            />

        </section>
    );
}

export default Accounts