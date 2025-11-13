import { Button } from '@/components/ui/button';
import { Service } from '@/models/service';
import Link from 'next/link';
import { ColumnDef } from '@tanstack/react-table';
import { ArrowUpDown } from "lucide-react";
import Image from 'next/image';
import { avatarPlaceholderUrl } from '@/constants';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useState } from 'react';
import LinkedServiceModal from '@/components/admin/LinkedService/LinkedServiceModal';
import FormattedDateTime from '@/components/user/FormattedDateTime';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { Account } from '@/models/account';

export const getAccountColumns = (
    pageIndex: number,
    selectedRowsByPage: { [page: number]: Set<string> },
    setSelectedRowsByPage: React.Dispatch<React.SetStateAction<{ [page: number]: Set<string> }>>
): ColumnDef<Partial<Account>>[] => [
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
            header: "#",
            cell: ({ row }: { row: any }) => <div>{row.index + 1} </div>,
        },
        {
            accessorKey: "full_name",
            header: ({ column }: { column: any }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    >
                        Full Name
                        < ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                )
            },
            cell: ({ row }: { row: any }) => {
                const account = row.original;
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
            accessorKey: "email",
            header: "Email",
        },
        {
            accessorKey: "is_active",
            header: "Status",
            cell: ({ row }: { row: any }) => {
                const account = row.original;
                return (
                    <Badge
                        variant="secondary"
                        className={account.is_active ?
                            "bg-green-100 text-green-800 hover:bg-green-100 text-green-800/80" :
                            "bg-red-100 text-red-800 hover:bg-red-100 text-red-800/80"}
                    >
                        {account.is_active ? 'active' : 'inactive'}
                    </Badge>
                );
            }

        },
        {
            accessorKey: "last_active_at",
            header: "Last Active",
            cell: ({ row }: { row: any }) => {
                const account = row.original;
                return (
                    <FormattedDateTime date={account.last_active_at} />
                );
            },
        }
        // {
        //     accessorKey: "subscriptions_count",
        //     header: "Linked Services",
        // },
        // {
        //     id: 'actions',
        //     header: 'Actions',
        //     cell: ({ row }: { row: any }) => {
        //         const account = row.original;
        //         return (
        //             <div className="flex gap-2" >
        //                 <Dialog>
        //                     <DialogTrigger asChild>
        //                         <Button size="sm" variant="outline" className="p-0 border-0 rounded-full">
        //                             <Image
        //                                 src="/assets/icons/info.svg"
        //                                 alt="Edit"
        //                                 width={32}
        //                                 height={32}
        //                             />
        //                         </Button>
        //                     </DialogTrigger>
        //                     <DialogContent className="max-w-6xl w-full max-h-[80vh] overflow-y-auto">
        //                         <DialogHeader>
        //                             <DialogTitle>Linked Services</DialogTitle>
        //                             <DialogDescription>
        //                                 View all linked services for <span className="font-semibold">{account.full_name}</span>
        //                             </DialogDescription>
        //                         </DialogHeader>
        //                         <LinkedServiceModal subscriptionData={account.subscriptions} />
        //                     </DialogContent>
        //                 </Dialog>
        //             </div>
        //         );
        //     },
        // },
    ];
