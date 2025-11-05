'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React, { useState } from 'react'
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
import SelectStatusComponent from '@/components/user/SelectStatusComponent';
import Search from '@/components/user/Search';

const perPage = 5;

const Accounts = () => {
    const searchParams = useSearchParams();

    const buildQueryObject = () => {
        const params = new URLSearchParams(searchParams);

        return {
            page: 1,
            limit: perPage,
            search: params.get('search')?.toString() ?? '',
            status: params.get('status') as SubscriptionStatus ?? SubscriptionStatus.ACTIVE,
        };
    };

    const [query, setQuery] = useState<AccountApiPagination>(buildQueryObject());

    const {
        data: accountData,
        isLoading,
        mutate
    } = useGetAccountWithSubscription(query);


    // const servicesWithMutate = servicesData?.data?.map((service: Service) => ({ ...service, mutate }));
    // const isDataReady = !!servicesData?.data;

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

    const columns = getAccountColumns();

    return (
        <section className="w-full rounded-2xl bg-white p-7">
            <div className='flex justify-between mb-8'>
                <h2 className="text-xl font-semibold">All Accounts</h2>
                <div className="flex items-center gap-5">
                    <Search />
                    <SelectStatusComponent />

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
                <div className={`transition-opacity duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
                    <DataTable
                        columns={columns}
                        data={accountData?.data ?? []}
                    />
                </div>

                <Pagination
                    currentPage={accountData?.meta.current_page}
                    lastPage={accountData?.meta.last_page}
                    onPageChange={handlePageChange}
                />

            </div>

        </section>
    );
}

export default Accounts