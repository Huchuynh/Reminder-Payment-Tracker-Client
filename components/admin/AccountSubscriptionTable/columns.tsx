import { Button } from '@/components/ui/button';
import { Service } from '@/models/service';
import Link from 'next/link';
import { ColumnDef } from '@tanstack/react-table';
import { ArrowUpDown } from "lucide-react";
import Image from 'next/image';
import { avatarPlaceholderUrl, servicePlaceholderUrl } from '@/constants';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useState } from 'react';
import LinkedServiceModal from '@/components/admin/AccountSubscriptionTable/AccountSubscriptionTable';
import { formatCurrency, getSubscriptionStatusColor } from '@/lib/utils';
import { Subscription, SubscriptionStatus } from '@/models/subscription';
import FormattedDateTime from '@/components/user/FormattedDateTime';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';

export const getAccountSubscriptionTableColumns = (
    pageIndex: number,
    selectedRowsByPage: { [page: number]: Set<string> },
    setSelectedRowsByPage: React.Dispatch<React.SetStateAction<{ [page: number]: Set<string> }>>,
): ColumnDef<Partial<Subscription>>[] => [
        {
            id: "select",
            header: ({ table }) => {
                const pageRows = table.getRowModel().rows.map(row => row.original.id);
                const selectedSet = selectedRowsByPage[pageIndex] || new Set();

                const selectedCount = pageRows.filter((id: any) => selectedSet.has(id)).length;
                const allSelected = selectedCount === pageRows.length && pageRows.length > 0;
                const indeterminate = selectedCount > 0 && selectedCount < pageRows.length;
                return (
                    <Checkbox
                        checked={allSelected ? true : indeterminate ? "indeterminate" : false}
                        onCheckedChange={(value) => {
                            setSelectedRowsByPage((prev: any) => ({
                                ...prev,
                                [pageIndex]: value ? new Set(pageRows) : new Set()
                            }));
                        }}
                        aria-label="Select all"
                        className="data-[state=checked]:bg-blue-800"

                    />
                )
            },
            cell: ({ row }: { row: any }) => {
                const rowId = row.original.id;

                if (!selectedRowsByPage[pageIndex])
                    selectedRowsByPage[pageIndex] = new Set();

                const checked = selectedRowsByPage[pageIndex]?.has(rowId);

                return (
                    <Checkbox
                        checked={checked}
                        onCheckedChange={(value) => {
                            setSelectedRowsByPage(prev => {
                                const pageSet = new Set(prev[pageIndex] || []);
                                if (value) pageSet.add(rowId);
                                else pageSet.delete(rowId);
                                return { ...prev, [pageIndex]: pageSet };
                            });
                        }}
                        aria-label="Select row"
                        className="data-[state=checked]:bg-blue-800"

                    />
                )
            },
            enableSorting: false,
            enableHiding: false,
        },
        {
            accessorKey: "id",
            header: "Subscription ID",
        },
        {
            accessorKey: "account.full_name",
            header: "Account",
            cell: ({ row }: { row: any }) => {
                const account = row.original.account;
                return (
                    <div className="flex items-center gap-2" >
                        <Image
                            src={account.avatar || avatarPlaceholderUrl}
                            alt="account"
                            width={36}
                            height={36}
                            className="rounded-full"
                        />
                        <span>{account.full_name} </span>
                    </div>
                );
            },
        },
        {
            accessorKey: "account.email",
            header: "Email",
        },
        {
            accessorKey: "plan",
            header: "Plan",
        },
        {
            accessorKey: "price",
            header: "Price",
            cell: ({ row }: { row: any }) => {
                const subscription = row.original;
                return (
                    <span>{formatCurrency(subscription.price)}</span>
                );
            }
        },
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
    ];
