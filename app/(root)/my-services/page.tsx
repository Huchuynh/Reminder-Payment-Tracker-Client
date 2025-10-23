'use client'

import React, { useContext, useState } from 'react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { Input } from '@/components/ui/input'
import { DataTable } from '@/components/shared/DataTable'
import { useSubscription } from '@/hooks/subscription/useSubscription'
import { SubscriptionsApiPagination } from '@/models/api'
import { SubscriptionStatus } from '@/models/subscription'
import { useAuth } from '@/hooks/auth/useAuth'
import Loading from '@/components/shared/Loading'
import { Service } from '@/models/service'
import { getSubscriptionColumns } from './column'
import { CustomPagination as Pagination } from "@/components/shared/Pagination";
import Link from 'next/link'
import { DateTimeRange, DateTimeRangePicker } from '@/components/shared/date-time-range-picker'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import Sort from '@/components/user/Sort'
import SelectStatusComponent from '@/components/user/SelectStatusComponent'
import Search from '@/components/user/Search'

const defaultQuery: SubscriptionsApiPagination = {
    page: 1,
    limit: 5,
    sort_by: 'created_at',
    sort_order: 'desc',
    search: '',
    account_id: undefined,
    start_date: undefined,
    end_date: undefined,
    status: SubscriptionStatus.ACTIVE,
}

const MyServices = () => {
    const { currentUser, isLoading: isAuthLoading } = useAuth();
    const { getSubscriptionsByAccount } = useSubscription();
    const [query, setQuery] = useState<SubscriptionsApiPagination>(
        { ...defaultQuery, account_id: currentUser?.id }
    );
    const { data: subscriptionsData, isLoading: isSubscriptionsLoading } = getSubscriptionsByAccount(query);

    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedService, setSelectedService] = useState<Service | null>(null);

    const handleDeleteClick = (service: Service) => {
        setSelectedService(service);
        setDeleteDialogOpen(true);
    };

    const columns = getSubscriptionColumns(handleDeleteClick)

    const [searchInput, setSearchInput] = useState(query.search || '');
    const [sort, setSort] = useState({
        sortBy: query.sort_by,
        sortOrder: query.sort_order,
    });
    const [statusFilter, setStatusFilter] = useState(query.status);
    const [range, setRange] = useState<DateTimeRange>({
        from: undefined,
        to: undefined,
    });

    const handlePageChange = (page: number) => {
        setQuery((prev) => ({
            ...prev,
            page,
        }));
    };

    const handleSearch = () => {
        setQuery({
            ...query,
            search: searchInput,
            sort_by: sort.sortBy,
            sort_order: sort.sortOrder,
            status: statusFilter,
            start_date: range.from?.toISOString(),
            end_date: range.to?.toISOString(),
            page: 1,
        })
    }

    if (isSubscriptionsLoading || isAuthLoading) {
        return <Loading message="Loading Services..." size="lg" />;
    }

    return (
        <div className="page-container">
            <section className="w-full">
                <div className='flex items-center justify-between mb-8'>
                    <h1 className="h1 capitalize">My Services</h1>
                    <Link href="/my-services/new" className="text-white">
                        <Button type="button" className="uploader-button">
                            <Image
                                src="/assets/icons/add.svg"
                                alt="Add Icon"
                                width={24}
                                height={24}
                            />
                            <p>New Service</p>

                        </Button>
                    </Link>
                </div>

                <div className="flex items-center flex-wrap gap-7 mb-6">
                    <Search setSearchInput={setSearchInput} />
                    <DateTimeRangePicker onUpdate={({ range }) => setRange(range)} />
                    <SelectStatusComponent setStatusFilter={setStatusFilter} />
                    <Sort setSort={setSort} />
                    <Button className='search-button' onClick={handleSearch}>
                        <Image
                            src="/assets/icons/search.svg"
                            alt="Search"
                            width={24}
                            height={24}
                        />
                    </Button>
                </div>

                <div className="mt-7 w-full overflow-hidden">
                    <div className="rounded-[18px] bg-white px-10 py-7 shadow-sm transition-all hover:shadow-drop-3">
                        <DataTable
                            columns={columns}
                            data={subscriptionsData?.data || []}
                        />
                        <Pagination
                            currentPage={subscriptionsData?.meta.current_page}
                            lastPage={subscriptionsData?.meta.last_page}
                            onPageChange={handlePageChange}
                        />
                    </div>
                </div>
            </section>
        </div>
    )
}

export default MyServices