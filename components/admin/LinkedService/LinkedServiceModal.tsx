'use client';

import { DataTable } from '@/components/shared/DataTable';
import { Subscription } from '@/models/subscription';
import React, { useState } from 'react'
import { getLinkedServiceColumns } from './columns';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';
import toast from 'react-hot-toast';
import { notificationApi } from '@/api/notification';

interface LinkedServiceModalProps {
    subscriptionData: Partial<Subscription>[];
}

const LinkedServiceModal = ({ subscriptionData }: LinkedServiceModalProps) => {

    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedSubscription, setSelectedSubscription] = useState<Subscription | null>(null);

    const handleSendReminderClick = (subscription: Subscription) => {
        setSelectedSubscription(subscription);
        setDeleteDialogOpen(true);
    };

    const columns = getLinkedServiceColumns(handleSendReminderClick);

    const handleConfirmSendReminder = async () => {
        if (!selectedSubscription) return;

        try {
            const response = await notificationApi.sendReminder(selectedSubscription);
            toast.success(response.message || 'Reminder sent successfully.');
        } catch (error: any) {
            console.error('Failed to send reminder:', error);
            toast.error(error?.message || 'Failed to send reminder. Please try again.');
        } finally {
            setSelectedSubscription(null);
        }

    }
    return (
        <>
            <DataTable
                columns={columns}
                data={subscriptionData ?? []}
            />
            <ConfirmDialog
                open={deleteDialogOpen}
                onOpenChange={setDeleteDialogOpen}
                title="Send Reminder"
                description={`Are you sure you want to send a reminder for "${selectedSubscription?.service.name}"?`}
                confirmText="Send"
                cancelText="Cancel"
                onConfirm={handleConfirmSendReminder}
            />
        </>

    )
}

export default LinkedServiceModal