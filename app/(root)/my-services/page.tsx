'use client'

import React, { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { SubscriptionsApiPagination } from '@/models/api'
import { Subscription, SubscriptionStatus } from '@/models/subscription'
import { getCurrentUser } from '@/hooks/auth/useGetCurrentUser'
import Link from 'next/link'
import { DateTimeRangePicker } from '@/components/shared/date-time-range-picker'
import Sort from '@/components/user/Sort'
import SelectStatusComponent from '@/components/user/SelectStatusComponent'
import Search from '@/components/user/Search'
import { useInView } from 'react-intersection-observer';
import Card from '@/components/user/Card'
import { useGetSubscriptionList } from '@/hooks/subscription/useGetSubscriptionList'
import { dateRangesMode, serviceStatus } from '@/constants'
import { useSearchParams } from 'next/navigation'
import ServiceSkelonton from '@/components/user/ServiceSkelonton'
import { swrInfinite } from '@/stores/infiniteStore'

const perPage = 9;

const MyServices = () => {
    const searchParams = useSearchParams();
    const { currentUser, isLoading: isAuthLoading } = getCurrentUser();

    const buildQueryObject = () => {
        const params = new URLSearchParams(searchParams);
        const sortBy = params.get('sort')?.toString().split("-")[0] ?? 'created_at';
        const sortOrder = params.get('sort')?.toString().split("-")[1] ?? 'desc';

        return {
            page: 1,
            limit: perPage,
            account_id: currentUser?.id,
            search: params.get('search')?.toString() ?? '',
            sort_by: sortBy,
            sort_order: sortOrder,
            status: params.get('status') as SubscriptionStatus ?? SubscriptionStatus.ACTIVE,
            start_date: decodeURIComponent(params.get('start_date')?.replace(/\+/g, ' ') ?? ''),
            end_date: decodeURIComponent(params.get('end_date')?.replace(/\+/g, ' ') ?? ''),
        };
    };

    const [query, setQuery] = useState<SubscriptionsApiPagination>(buildQueryObject());

    const {
        data: subscriptionsData,
        isLoading: isSubscriptionsLoading,
        isValidating,
        setSize,
        mutate
    } = useGetSubscriptionList(query);

    swrInfinite.set('subscriptions', mutate, subscriptionsData);

    const handleSearch = () => {
        setQuery(buildQueryObject());
        mutate();
    }

    const { ref } = useInView({
        onChange(inView) {
            if (inView) setSize((x) => x + 1);
        },
    });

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
                    <Search />
                    <DateTimeRangePicker mode={dateRangesMode.FILTER} />
                    <SelectStatusComponent />
                    <Sort />
                    <Button className='search-button' onClick={handleSearch}>
                        <Image
                            src="/assets/icons/search.svg"
                            alt="Search"
                            width={24}
                            height={24}
                        />
                    </Button>
                </div>

                {isSubscriptionsLoading ?
                    <ServiceSkelonton number={perPage} />
                    : subscriptionList.length > 0 ? (
                        <section className="file-list">
                            {subscriptionList.map((subscription: Subscription, index: number) => (
                                <Card key={subscription.id + subscription.service.name + index} subscription={subscription} />
                            ))}
                        </section>
                    ) : (
                        <p className="empty-list">No Services Found</p>
                    )}

                {showLoadMore && (
                    <div className='flex justify-center mt-5' ref={ref}>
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