'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { useSubscription } from '@/hooks/subscription/useSubscription'
import { SubscriptionsApiPagination } from '@/models/api'
import { Subscription, SubscriptionStatus } from '@/models/subscription'
import { useAuth } from '@/hooks/auth/useAuth'
import Loading from '@/components/shared/Loading'
import Link from 'next/link'
import { DateTimeRange, DateTimeRangePicker } from '@/components/shared/date-time-range-picker'
import Sort from '@/components/user/Sort'
import SelectStatusComponent from '@/components/user/SelectStatusComponent'
import Search from '@/components/user/Search'
import { useInView } from 'react-intersection-observer';
import Card from '@/components/user/Card'
import { formatDateString } from '@/lib/utils'
import { useGetSubscriptionList } from '@/hooks/subscription/useGetSubscriptionList'

const MyServices = () => {
    const { currentUser, isLoading: isAuthLoading } = useAuth();

    const defaultQuery: SubscriptionsApiPagination = {
        page: 1,
        limit: 9,
        sort_by: 'created_at',
        sort_order: 'desc',
        search: '',
        account_id: currentUser?.id,
        start_date: undefined,
        end_date: undefined,
        status: SubscriptionStatus.ACTIVE,
    };

    const [query, setQuery] = useState<SubscriptionsApiPagination>(defaultQuery);
    const {
        data: subscriptionsData,
        isLoading: isSubscriptionsLoading,
        isValidating,
        size,
        setSize,
        mutate
    } = useGetSubscriptionList(query);

    const [searchInput, setSearchInput] = useState('');
    const [sort, setSort] = useState({
        sortBy: query.sort_by,
        sortOrder: query.sort_order,
    });
    const [statusFilter, setStatusFilter] = useState(query.status);
    const [range, setRange] = useState<DateTimeRange>({
        from: undefined,
        to: undefined,
    });

    const handleSearch = () => {
        setQuery({
            ...query,
            search: searchInput,
            sort_by: sort.sortBy,
            sort_order: sort.sortOrder,
            status: statusFilter,
            start_date: formatDateString(range.from?.toString() ?? ''),
            end_date: formatDateString(range.to?.toString() ?? ''),
            page: 1,
        })
    }

    const { ref } = useInView({
        onChange(inView) {
            if (inView) setSize((x) => x + 1);
        },
    });
    if (isSubscriptionsLoading || isAuthLoading) {
        return <Loading message="Loading Services..." size="lg" />;
    }

    const subscriptionList: Array<Subscription> = subscriptionsData?.flatMap((page) => page?.data) || [];

    const totalSubscriptions = subscriptionsData?.[0]?.meta.total || 0;
    const showLoadMore = totalSubscriptions > subscriptionList.length;
    const loadingMore = isValidating && subscriptionList.length > 0;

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

                {subscriptionList.length > 0 ? (
                    <section className="file-list">
                        {subscriptionList.map((subscription: Subscription) => (
                            <Card key={subscription.id} subscription={subscription} />
                        ))}
                    </section>
                ) : (
                    <p className="empty-list">No Services Found</p>
                )}

                {showLoadMore && (
                    <div className='flex justify-center' ref={ref}>
                        {loadingMore &&
                            <div
                                className="rounded-full border-t-transparent border-brand animate-spin h-16 w-16 border-4 mt-3"
                            ></div>}
                    </div>
                )}
            </section>
        </div>
    )
}

export default MyServices