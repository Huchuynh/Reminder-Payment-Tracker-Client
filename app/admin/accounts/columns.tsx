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

export const getAccountColumns = (): ColumnDef<Partial<Service>>[] => [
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
        accessorKey: "subscriptions_count",
        header: "Linked Services",
    },
    {
        id: 'actions',
        header: 'Actions',
        cell: ({ row }: { row: any }) => {
            const account = row.original;
            return (
                <div className="flex gap-2" >
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button size="sm" variant="outline" className="p-0 border-0 rounded-full">
                                <Image
                                    src="/assets/icons/info.svg"
                                    alt="Edit"
                                    width={32}
                                    height={32}
                                />
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-6xl w-full max-h-[80vh] overflow-y-auto">
                            <DialogHeader>
                                <DialogTitle>Linked Services</DialogTitle>
                                <DialogDescription>
                                    View all linked services for <span className="font-semibold">{account.full_name}</span>
                                </DialogDescription>
                            </DialogHeader>
                            <LinkedServiceModal subscriptionData={account.subscriptions} />
                        </DialogContent>
                    </Dialog>
                </div>
            );
        },
    },
];
