import { Button } from '@/components/ui/button';
import { Service } from '@/models/service';
import Link from 'next/link';
import { ColumnDef } from '@tanstack/react-table';
import { ArrowUpDown } from "lucide-react";
import Image from 'next/image';
import { avatarPlaceholderUrl } from '@/constants';
import { Checkbox } from '@/components/ui/checkbox';

export const getServiceColumns = (
    pageIndex: number,
    selectedRowsByPage: { [page: number]: Set<string> },
    setSelectedRowsByPage: React.Dispatch<React.SetStateAction<{ [page: number]: Set<string> }>>,
): ColumnDef<Partial<Service>>[] => [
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
            header: ({ column }: { column: any }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    >
                        ID
                        < ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                )
            },
        },
        {
            accessorKey: "name",
            header: "Service Name",
            cell: ({ row }: { row: any }) => {
                const service = row.original;
                return (
                    <div className="flex items-center gap-2" >
                        <Image
                            src={service.icon || "/assets/icons/admin/service.svg"}
                            alt="service"
                            width={24}
                            height={24}
                        />
                        <span>{service.name} </span>
                    </div>
                );
            },
        },
        {
            accessorKey: "provider",
            header: "Provider",
        },
        {
            accessorKey: "subscription_count",
            header: "Subscribers",
        },
        {
            accessorKey: "active_count",
            header: "Active",
        },
        {
            accessorKey: "expiring_count",
            header: "Expiring",
        },
        {
            accessorKey: "expired_count",
            header: "Expired",
        },
        {
            accessorKey: "canceled_count",
            header: "Canceled",
        },
        {
            id: 'details',
            header: 'Details',
            cell: ({ row }: { row: any }) => {
                const service = row.original;
                return (
                    <div className="flex gap-2" >
                        <Link href={`/admin/services/${service.id}`}>
                            <Button size="sm" variant="outline" >
                                <Image
                                    src="/assets/icons/admin/info.svg"
                                    alt="Edit"
                                    width={18}
                                    height={18}
                                />
                            </Button>
                        </Link>
                    </div>
                );
            },
        },
    ];
