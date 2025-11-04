'use client';
import LogNotification from "@/components/admin/LogNotification";
import RenewCancelChart from "@/components/admin/RenewCancelChart";
import { DateTimeRangePicker } from "@/components/shared/date-time-range-picker";
import Loading from "@/components/shared/Loading";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { dateRangesMode } from "@/constants";
import { getBaseServices } from "@/hooks/service/useGetBaseServices";
import { Service } from "@/models/service";
import React, { useEffect, useState } from "react";

const Page = () => {
    const { data: baseServices, isLoading: isGetBaseServicesLoading } = getBaseServices();

    const [selectedService, setSelectedService] = useState(0);
    const [range, setRange] = useState<DateTimeRange>({
        from: new Date(new Date().setDate(new Date().getDate() - 7)),
        to: new Date(new Date().setHours(23, 59, 59, 999))
    });

    useEffect(() => {
        if (!isGetBaseServicesLoading && baseServices && baseServices.data.length > 0) {
            setSelectedService(baseServices.data[0].id);
        }
    }, [baseServices, isGetBaseServicesLoading]);

    const handleSelect = (value: string) => {
        setSelectedService(parseInt(value));
    }

    if (isGetBaseServicesLoading) return <Loading message="Loading..." size="lg" />;

    return <div className="flex gap-5">
        <div className="flex flex-col gap-5 w-1/2 items-center dashboard-recent-files">
            <div className="flex gap-5">
                <DateTimeRangePicker mode={dateRangesMode.FORM} onUpdate={({ range }) => setRange(range)} />
                <Select
                    defaultValue={baseServices.data[0].id.toString()}
                    onValueChange={handleSelect}
                >
                    <SelectTrigger className="sort-select">
                        <SelectValue placeholder="Select services" />
                    </SelectTrigger>
                    <SelectContent className="sort-select-content">
                        {baseServices.data.map((service: Service) =>
                            <SelectItem key={service.id} value={service.id.toString()} className="shad-select-item">{service.name}</SelectItem>
                        )}
                        <SelectItem value="0" className="shad-select-item">Others</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <RenewCancelChart params={{
                service_id: selectedService,
                from: range.from!.toISOString().slice(0, 19).replace('T', ' '),
                to: range.to!.toISOString().slice(0, 19).replace('T', ' ')
            }} />
        </div>
        <div className="w-1/2">
            <LogNotification />
        </div>
    </div>;
};
export default Page;
