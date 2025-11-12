'use client';
import LogNotification from "@/components/admin/LogNotification";
import RenewCancelChart from "@/components/admin/RenewCancelChart";
import { RevenueChart } from "@/components/admin/RevenueChart";
import { DatePickerWithRange } from "@/components/shared/date-range-picker";
import { DateTimeRangePicker } from "@/components/shared/date-time-range-picker";
import Loading from "@/components/shared/Loading";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { dateRangesMode, revenuePeriods } from "@/constants";
import { getBaseServices } from "@/hooks/service/useGetBaseServices";
import { Service } from "@/models/service";
import { RevenueFilter, RevenueStatisticRequest } from "@/models/statistic";
import { addDays, set } from "date-fns";
import { formatInTimeZone } from "date-fns-tz";
import React, { useEffect, useState } from "react";
import { DateRange } from "react-day-picker";

const Page = () => {
    const { data: baseServices, isLoading: isGetBaseServicesLoading } = getBaseServices();

    const [selectedService, setSelectedService] = useState<number>();
    const [selectedFilter, setSelectedFilter] = useState<string>(revenuePeriods[0].value);
    const [params, setParams] = useState<RevenueStatisticRequest>({
        filter: RevenueFilter.THIS_MONTH,
        from: null,
        to: null,
        service_id: 0,
    });

    const [date, setDate] = React.useState<DateRange | undefined>({
        from: addDays(new Date(), -7),
        to: new Date(),
    })


    useEffect(() => {
        if (!isGetBaseServicesLoading && baseServices && baseServices.data.length > 0) {
            setSelectedService(baseServices.data[0].id);
        }
    }, [baseServices, isGetBaseServicesLoading]);

    const handleSelectService = (value: string) => {
        setSelectedService(parseInt(value));
    }

    const handleSelectFilter = (value: string) => {
        setSelectedFilter(value as RevenueFilter);
    }

    const handleShowStatistic = () => {
        setParams({
            filter: selectedFilter === "custom" ? null : selectedFilter as RevenueFilter,
            service_id: selectedService!,
            from: selectedFilter === "custom" ? formatInTimeZone(date?.from!, "Asia/Ho_Chi_Minh", 'yyyy-MM-dd') : null,
            to: selectedFilter === "custom" ? formatInTimeZone(date?.to!, "Asia/Ho_Chi_Minh", 'yyyy-MM-dd') : null,
        })
    }

    if (isGetBaseServicesLoading) return <Loading message="Loading..." size="lg" />;

    return <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center gap-5 justify-between w-full px-5 py-3 bg-white border border-gray-200 rounded-lg shadow-sm">
            <div className="flex gap-5 items-center">
                <Label>Select Service:</Label>
                <Select
                    defaultValue={baseServices.data[0].id.toString()}
                    onValueChange={handleSelectService}
                >
                    <SelectTrigger className="sort-select">
                        <SelectValue placeholder="Select services" />
                    </SelectTrigger>
                    <SelectContent className="sort-select-content">
                        {baseServices.data.map((service: Service) =>
                            <SelectItem key={service.id} value={service.id.toString()} className="shad-select-item">{service.name}</SelectItem>
                        )}
                    </SelectContent>
                </Select>
            </div>

            <div className="flex gap-5 items-center">
                <Label>Filter:</Label>
                <Select
                    defaultValue={revenuePeriods[0].value}
                    onValueChange={handleSelectFilter}
                >
                    <SelectTrigger className="sort-select">
                        <SelectValue placeholder="Select period" />
                    </SelectTrigger>
                    <SelectContent className="sort-select-content">
                        {revenuePeriods.map((period) =>
                            <SelectItem key={period.value} value={period.value} className="shad-select-item">{period.label}</SelectItem>
                        )}
                        <SelectItem key="custom" value="custom" className="shad-select-item">Custom</SelectItem>
                    </SelectContent>
                </Select>
                {
                    selectedFilter === "custom" && <DatePickerWithRange
                        date={date}
                        setDate={setDate}
                        className="shad-no-focus h-11 w-full rounded-[8px] border-transparent bg-white !shadow-sm sm:w-[400px]"
                    />
                }
            </div>

            <Button className="bg-primary-admin hover:bg-primary-admin/80" onClick={handleShowStatistic}>Show</Button>
        </div>

        <RevenueChart params={params} />
        {/* <RenewCancelChart params={{
                service_id: selectedService,
                from: range.from!.toISOString().slice(0, 19).replace('T', ' '),
                to: range.to!.toISOString().slice(0, 19).replace('T', ' ')
            }} /> */}
        {/* <div className="w-1/2">
            <LogNotification />
        </div> */}
    </div>;
};
export default Page;
