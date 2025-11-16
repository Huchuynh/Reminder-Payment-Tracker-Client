'use client';

import { DataTable } from '@/components/shared/DataTable';
import { Subscription, SubscriptionStatus } from '@/models/subscription';
import React, { useState } from 'react'
import { getAccountSubscriptionTableColumns } from './columns';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';
import toast from 'react-hot-toast';
import { notificationApi } from '@/api/notification';
import { useSearchParams } from 'next/navigation';
import { ApiPagination } from '@/models/api';
import { useGetSubscriptionByService } from '@/hooks/subscription/useGetSubscriptionByService';
import Loading from '@/components/shared/Loading';
import { CustomPagination as Pagination } from "@/components/shared/Pagination";
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import Search from '@/components/user/Search';
import Image from 'next/image';
import SelectStatusComponent from '@/components/user/SelectStatusComponent';

const perPage = 5;

const AccountSubscriptionTable = ({ serviceId }: { serviceId: number }) => {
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

    const [query, setQuery] = useState(buildQueryObject());
    const {
        data: subscriptionData,
        isLoading: isSubscriptionLoading,
        mutate
    } = useGetSubscriptionByService(Number(serviceId), query);

    const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);

    const [selectedRowsByPage, setSelectedRowsByPage] = useState<{ [page: number]: Set<string> }>({});
    const [pageIndex, setPageIndex] = useState(1);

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

    const handleSendReminderClick = () => {
        setConfirmDialogOpen(true);
    };

    const handleConfirmSendReminder = async () => {
        const selectedIds = getAllSelectedIds(selectedRowsByPage);

        try {
            const response = await notificationApi.sendReminder(selectedIds.map(id => Number(id)));
            toast.success(response.message || 'Reminder sent successfully.');
        } catch (error: any) {
            console.error('Failed to send reminder:', error);
            toast.error(error?.message || 'Failed to send reminder. Please try again.');
        }
    }

    const columns = getAccountSubscriptionTableColumns(pageIndex, selectedRowsByPage, setSelectedRowsByPage);

    return (
        <div className="w-full rounded-2xl bg-white p-7">
            <div className="flex gap-5 flex-wrap items-center justify-between mb-5">
                <h2 className="text-xl font-semibold">Subscriptions</h2>
                <div className="flex items-center gap-5 xs:flex-wrap xl:flex-nowrap">
                    <Search />
                    <SelectStatusComponent isAdminPage={true} />
                    <Button
                        className='bg-primary-admin hover:bg-primary-admin/80'
                        size="lg"
                        onClick={handleSearch}
                    >
                        Search
                    </Button>
                </div>
            </div>


            <div className="mt-7 w-full overflow-hidden">
                {[SubscriptionStatus.EXPIRING, SubscriptionStatus.EXPIRED].includes(query.status as SubscriptionStatus)
                    &&
                    <div className="flex items-center gap-2 justify-end mb-5">
                        <Button
                            variant="outline"
                            size="lg"
                            className='bg-green-700 text-white hover:bg-green-700 hover:text-white'
                            onClick={handleSendReminderClick}
                            disabled={!selectedRowsByPage[pageIndex]?.size}
                        >
                            Send Reminder
                        </Button>
                    </div>
                }

                {isSubscriptionLoading ? <Skeleton className='h-40 w-full mb-4' /> : <>
                    <DataTable
                        columns={columns}
                        data={subscriptionData?.data ?? []}
                    />
                    <span className="text-sm text-gray-500">
                        {`${getAllSelectedIds(selectedRowsByPage).length} of ${subscriptionData?.meta.total} selected`}
                    </span>
                    <Pagination
                        currentPage={subscriptionData?.meta.current_page}
                        lastPage={subscriptionData?.meta.last_page}
                        onPageChange={handlePageChange}
                    />
                </>}
            </div>

            <ConfirmDialog
                open={confirmDialogOpen}
                onOpenChange={setConfirmDialogOpen}
                title="Send Reminder"
                description={`Are you sure you want to send a reminder for the selected subscriptions?`}
                confirmText="Send"
                cancelText="Cancel"
                onConfirm={handleConfirmSendReminder}
            />

        </div >
    )
}

export default AccountSubscriptionTable