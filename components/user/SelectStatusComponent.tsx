"use client";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { usePathname, useRouter } from "next/navigation";
import { serviceStatus, sortTypes } from "@/constants";
import { Badge } from "../ui/badge";
import { Dispatch, SetStateAction } from "react";
import { SubscriptionStatus } from "@/models/subscription";

const SelectStatusComponent = ({ setStatusFilter }: { setStatusFilter: Dispatch<SetStateAction<SubscriptionStatus>> }) => {
    return (
        <Select onValueChange={(value: SubscriptionStatus) => setStatusFilter(value)} defaultValue={serviceStatus[0].value}>
            <SelectTrigger className="sort-select">
                <SelectValue placeholder={serviceStatus[0].value} />
            </SelectTrigger>
            <SelectContent className="sort-select-content">
                {serviceStatus.map((status) => (
                    <SelectItem
                        key={status.value}
                        className="shad-select-item"
                        value={status.value}
                    >
                        <Badge
                            variant="secondary"
                            className={status.className}>
                            {status.value}
                        </Badge>
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
};

export default SelectStatusComponent;