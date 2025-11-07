import { Button } from '@/components/ui/button';
import { Service } from '@/models/service';
import Link from 'next/link';
import { ColumnDef } from '@tanstack/react-table';
import { ArrowUpDown } from "lucide-react";
import Image from 'next/image';
import { avatarPlaceholderUrl, servicePlaceholderUrl } from '@/constants';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useState } from 'react';
import LinkedServiceModal from '@/components/admin/LinkedService/LinkedServiceModal';
import { getSubscriptionStatusColor } from '@/lib/utils';
import { Subscription, SubscriptionStatus } from '@/models/subscription';
import FormattedDateTime from '@/components/user/FormattedDateTime';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';

export const getLinkedServiceColumns = (onSendReminderClick: (subscription: Subscription) => void): ColumnDef<Partial<Subscription>>[] => [
    {
        accessorKey: "id",
        header: "#",
        cell: ({ row }: { row: any }) => <div>{row.index + 1} </div>,
    },
    {
        accessorKey: "service.name",
        header: ({ column }: { column: any }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Service Name
                    < ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            )
        },
        cell: ({ row }: { row: any }) => {
            const subscription = row.original;
            return (
                <div className="flex items-center gap-2" >
                    <Image
                        src={subscription.service.icon ?? servicePlaceholderUrl}
                        alt="account"
                        width={24}
                        height={24}
                        className="rounded-full"
                    />
                    <span>{subscription.service.name} </span>
                </div>
            );
        },
    },
    {
        accessorKey: "service.provider",
        header: "Provider",
    },
    {
        accessorKey: "Duration",
        cell: ({ row }: { row: any }) => {
            const subscription = row.original;
            return (
                <div className='flex flex-row'>
                    <FormattedDateTime className='text-sm' date={subscription.start_date} />
                    <span className='mx-2'>-</span>
                    <FormattedDateTime className='text-sm' date={subscription.end_date} />
                </div>
            );
        }
    },
    // {
    //     accessorKey: "plan",
    //     header: "Plan",
    // },
    {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }: { row: any }) => {
            const subscription = row.original;
            return (
                <Badge variant="secondary" className={getSubscriptionStatusColor(subscription.status as SubscriptionStatus) + " hover:" + getSubscriptionStatusColor(subscription.status as SubscriptionStatus)}>
                    {subscription.status}
                </Badge>
            );
        }
    },
    {
        id: 'actions',
        header: 'Actions',
        cell: ({ row }: { row: any }) => {
            const subscription = row.original;
            return [SubscriptionStatus.EXPIRED, SubscriptionStatus.EXPIRING].includes(subscription.status) && (
                <Button size="sm" variant="outline" onClick={() => onSendReminderClick(subscription)}>
                    <Image
                        src="/assets/icons/download.svg"
                        alt="Send Reminder"
                        width={24}
                        height={24}
                    />
                    Send Reminder
                </Button>
            );
        },
    },
];
