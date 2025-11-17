'use client';

import { Skeleton } from '@/components/ui/skeleton';
import { servicePlaceholderUrl } from '@/constants';
import { useGetNotificationList } from '@/hooks/notification/useGetNotificationList'
import { ApiPagination } from '@/models/api';
import { Notification } from '@/models/notification';
import React, { useEffect } from 'react'
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';
import { onMessageListener } from '@/lib/actions/firebase';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/button';
import { swrInfinite } from '@/stores/infiniteStore';

const queryParams: ApiPagination = {
    page: 1,
    limit: 10,
};

const NotificationPage = () => {
    const {
        data: notificationsData,
        isLoading,
        isValidating,
        setSize,
        mutate,
    } = useGetNotificationList(queryParams);

    useEffect(() => {
        swrInfinite.set("notifications", mutate, notificationsData);
    }, [mutate, notificationsData]);

    const { ref } = useInView({
        onChange(inView) {
            if (inView) setSize((x) => x + 1);
        },
    });

    const notificationList: Array<Notification> = notificationsData?.flatMap((page) => page?.data) || [];

    const totalNotifications = notificationsData?.[0]?.meta.total || 0;
    const showLoadMore = totalNotifications > notificationList.length;
    const loadingMore = isValidating && notificationList.length > 0;

    return (
        <div className="page-container">
            <section className="dashboard-recent-files w-full">
                <div className='flex justify-between items-center'>
                    <h2 className="h3 xl:h2 text-light-100">Recent notifications</h2>
                    {/* <Button className="text-sm text-white primary-btn p-2">Mark all as read</Button> */}
                </div>
                {isLoading ?
                    Array.from({ length: 5 }).map((_, index) =>
                        <Skeleton className="h-12 w-full mt-5" key={index} />
                    ) : notificationList.length > 0 ? (
                        <ul className="mt-5 flex flex-col gap-5">
                            {notificationList.map((notification: Notification, index: number) => (
                                // <Card key={notification.id} notification={notification} />
                                <div key={index} className='flex items-center gap-3'>
                                    <Image
                                        src={notification.notification_data.service_icon ?? servicePlaceholderUrl}
                                        alt="thumbnail"
                                        width={100}
                                        height={100}
                                        className="size-8 object-contain"
                                    />
                                    <div className="recent-file-details">
                                        <div className="flex flex-col gap-1">
                                            <p className="recent-file-name">{notification.notification_data.message}</p>
                                            <p className='body-1 text-light-200'>{notification.created_at}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </ul>
                    ) : (
                        <p className="empty-list">No Notifications</p>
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
        </div >
    )
}

export default NotificationPage;