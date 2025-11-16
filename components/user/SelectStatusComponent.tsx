"use client";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { serviceStatus } from "@/constants";
import { Badge } from "../ui/badge";
import { SubscriptionStatus } from "@/models/subscription";
import { getSubscriptionStatusColor } from "@/lib/utils";

const SelectStatusComponent = ({ isAdminPage }: { isAdminPage?: boolean }) => {
    const path = usePathname();
    const searchParams = useSearchParams();
    const { replace } = useRouter();

    const handleSelect = (value: SubscriptionStatus) => {
        const params = new URLSearchParams(searchParams);
        if (value) params.set('status', value);
        else params.delete('status');
        replace(`${path}?${params.toString()}`);
    };

    const statusList = isAdminPage
        ? serviceStatus.filter(status => status.value !== SubscriptionStatus.PAID)
        : serviceStatus;

    return (
        <Select onValueChange={handleSelect} defaultValue={searchParams.get('status')?.toString() ?? statusList[0].value}>
            <SelectTrigger className="sort-select">
                <SelectValue placeholder={statusList[0].value} />
            </SelectTrigger>
            <SelectContent className="sort-select-content">
                {statusList.map((status) => (
                    <SelectItem
                        key={status.value}
                        className="shad-select-item"
                        value={status.value}
                    >
                        <Badge
                            variant="secondary"
                            className={getSubscriptionStatusColor(status.value as SubscriptionStatus) + " hover:" + getSubscriptionStatusColor(status.value as SubscriptionStatus)}
                        >
                            {status.value}
                        </Badge>
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
};

export default SelectStatusComponent;