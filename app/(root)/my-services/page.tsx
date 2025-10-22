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

    const handlePageChange = (page: number) => {
        setQuery((prev) => ({
            ...prev,
            page,
        }));
    };

    if (isSubscriptionsLoading || isAuthLoading) {
        return <Loading message="Loading Services..." size="lg" />;
    }


    console.log(subscriptionsData);


    return (
        <div className="page-container">
            <section className="w-full">
                <div className='flex items-center justify-between mb-8'>
                    <h1 className="h1 capitalize">My Services</h1>
                    <Button type="button" className="uploader-button">
                        <Image
                            src="/assets/icons/add.svg"
                            alt="Add Icon"
                            width={24}
                            height={24}
                        />
                        <p>New Service</p>
                    </Button>
                </div>

                <div className="flex items-center flex-wrap gap-4 mb-6">
                    <div className="search">
                        <div className="search-input-wrapper">

                            <Input
                                // value={query}
                                placeholder="Search..."
                                className="search-input"
                            // onChange={(e) => setQuery(e.target.value)}
                            />

                        </div>

                    </div>
                    <Button className='search-button'>
                        <Image
                            src="/assets/icons/search.svg"
                            alt="Search"
                            width={24}
                            height={24}
                        />
                    </Button>
                </div>

                <div className="mt-7 w-full overflow-hidden">
                    <div className="rounded-[18px] bg-white p-5 shadow-sm transition-all hover:shadow-drop-3">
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