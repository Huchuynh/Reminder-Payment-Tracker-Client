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
import { getSubscriptionStatusColor } from "@/lib/utils";

const AccountStatusSelect = () => {
    const path = usePathname();
    const searchParams = useSearchParams();
    const { replace } = useRouter();

    const handleSelect = (value: string) => {
        const params = new URLSearchParams(searchParams);
        if (value) params.set('is_active', value);
        else params.delete('is_active');
        replace(`${path}?${params.toString()}`);
    };

    return (
        <Select onValueChange={handleSelect} defaultValue={searchParams.get('is_active')?.toString() ?? "1"}>
            <SelectTrigger className="sort-select">
                <SelectValue placeholder="active" />
            </SelectTrigger>
            <SelectContent className="sort-select-content">
                <SelectItem
                    className="shad-select-item"
                    value="1"
                >
                    <Badge
                        variant="secondary"
                        className="bg-green-100 text-green-800"
                    >
                        active
                    </Badge>
                </SelectItem>
                <SelectItem
                    className="shad-select-item"
                    value="0"
                >
                    <Badge
                        variant="secondary"
                        className="bg-red-100 text-red-800"
                    >
                        inactive
                    </Badge>
                </SelectItem>

            </SelectContent>
        </Select>
    );
};

export default AccountStatusSelect;