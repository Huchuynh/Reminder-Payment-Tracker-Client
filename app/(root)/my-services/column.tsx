import { Button } from '@/components/ui/button';
import { Service } from '@/models/service';
import Link from 'next/link';
import { ColumnDef } from '@tanstack/react-table';
import { ArrowUpDown } from "lucide-react";
import Image from 'next/image';
import FormattedDateTime from '@/components/user/FormattedDateTime';
import { Badge } from '@/components/ui/badge';
import { getSubscriptionStatusColor } from '@/lib/utils';

export const getSubscriptionColumns = (onDeleteClick: (service: Service) => void): ColumnDef<Partial<Service>>[] => [
    {
        accessorKey: "id",
        header: "#",
        cell: ({ row }: { row: any }) => <div>{row.index + 1} </div>,
    },
    {
        accessorKey: "name",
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
            const service = row.original.service;
            return (
                <div className="flex items-center gap-2" >
                    <Image
                        src={service.icon || "/assets/icons/admin/service.svg"}
                        alt="service"
                        width={24}
                        height={24}
                    />
                    <span>{service.name}</span>
                </div>
            );
        },
    },
    {
        accessorKey: "Duration",
        cell: ({ row }: { row: any }) => {
            const subscription = row.original;
            return (
                <div className='flex flex-row'>
                    <FormattedDateTime date={subscription.start_date} />
                    <span className='mx-2'>_</span>
                    <FormattedDateTime date={subscription.end_date} />
                </div>
            );
        }

    },
    {
        accessorKey: "Status",
        cell: ({ row }: { row: any }) => {
            const subscription = row.original;
            return (
                <Badge
                    variant="secondary"
                    className={getSubscriptionStatusColor(subscription.status)}>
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
            return (
                <div className="flex gap-2" >
                    <Link href={`/my-services/${subscription.id}`}>
                        <Button size="sm" variant="outline" >
                            <Image
                                src="/assets/icons/admin/edit.svg"
                                alt="Edit"
                                width={18}
                                height={18}
                            />
                        </Button>
                    </Link>
                    <Button size="sm" variant="outline" onClick={() => onDeleteClick(subscription)}>
                        <Image
                            src="/assets/icons/admin/trash.svg"
                            alt="Delete"
                            width={18}
                            height={18}
                        />
                    </Button>
                </div>
            );
        },
    },
];
