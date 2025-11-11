import { useGetSubscriptionHistory } from '@/hooks/subscription/useGetSubscriptionHistory';
import React from 'react'
import { Skeleton } from '../ui/skeleton';
import { SubscriptionHistory, SubscriptionHistoryAction } from '@/models/subscription-history';
import FormattedDateTime from './FormattedDateTime';

interface SubscriptionHistoryProps {
    subscriptionId: number;
}

const getSubscriptionHistoryMessage = (action: SubscriptionHistoryAction) => {
    switch (action) {
        case SubscriptionHistoryAction.RENEWED:
            return "Your subscription has been renewed";
        case SubscriptionHistoryAction.CANCELED:
            return "Your subscription has been canceled";
        case SubscriptionHistoryAction.EXPIRED:
            return "Your subscription has expired";
        default:
            return "Unknown Action";
    }
}

const SubscriptionHistoryPage = ({ subscriptionId }: SubscriptionHistoryProps) => {
    const { data: subscriptionHistoryData, isLoading } = useGetSubscriptionHistory(subscriptionId);

    return (
        <div className="flex flex-col gap-4 max-h-96 overflow-y-auto pr-2">
            {isLoading ?
                <Skeleton className="h-40 w-full mb-2" /> :
                subscriptionHistoryData.data.length > 0 ? subscriptionHistoryData.data.map((history: SubscriptionHistory) => (
                    <div key={history.id} className="relative pl-8">
                        <div className="absolute left-0 top-2 size-3 bg-red rounded-full" />
                        <div className="flex justify-between">
                            <span>{<FormattedDateTime date={history.created_at} className="text-xs text-gray-700" />}</span>
                        </div>
                        <p className="font-medium">{getSubscriptionHistoryMessage(history.action)}</p>
                    </div>
                )) : (
                    <p className="body-1 mt-5 text-center text-light-200">No data available</p>
                )}
        </div>
    )
}

export default SubscriptionHistoryPage