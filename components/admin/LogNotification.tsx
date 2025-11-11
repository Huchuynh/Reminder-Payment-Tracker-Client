'use client';

import { useGetAdminNotificationLogList } from '@/hooks/notification/useGetAdminNotificationLogList';
import { ApiPagination } from '@/models/api';
import React from 'react'
import { useInView } from 'react-intersection-observer';
import { Skeleton } from '../ui/skeleton';
import { Notification } from '@/models/notification';
import FormattedDateTime from '../user/FormattedDateTime';

const queryParams: ApiPagination = {
    page: 1,
    limit: 5,
};

const LogNotification = () => {
    const {
        data: notificationsData,
        isLoading,
        isValidating,
        setSize
    } = useGetAdminNotificationLogList(queryParams);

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
        <section className="dashboard-recent-files">
            <h2 className="h3 xl:h2 text-light-100 mb-5">Recent Reminders Sent</h2>
            <div className="flex flex-col gap-4 max-h-[500px] overflow-y-auto pr-2">
                {isLoading ?
                    <Skeleton className="h-10 w-full mb-2" /> :
                    notificationList.length > 0 ? notificationList.map((notification: Notification) => (
                        <div key={notification.id + notification.notification_data.service_name} className="relative pl-8">
                            <div className="absolute left-0 top-2 size-3 bg-blue-700 rounded-full" />
                            <div className="flex justify-between">
                                <p className="text-sm text-gray-500">
                                    To: {notification.notifiable.full_name}
                                </p>
                                <span>{<FormattedDateTime date={notification.sent_at} className="text-sm text-gray-700" />}</span>
                            </div>
                            <p className="font-medium">{notification.notification_data.message}</p>

                        </div>
                    )) : (
                        <p className="empty-list">No notifications found</p>
                    )}


                {showLoadMore && (
                    <div className='flex justify-center mt-5' ref={ref}>
                        {loadingMore &&
                            <div
                                className="rounded-full border-t-transparent border-blue-700 animate-spin h-10 w-10 border-4 mt-3"
                            ></div>}
                    </div>
                )}
            </div>

        </section>
    )
}

export default LogNotification