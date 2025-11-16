'use client';
import LogNotification from "@/components/admin/LogNotification";
import RenewCancelChart from "@/components/admin/RenewCancelChart";
import { RevenueChart } from "@/components/admin/RevenueChart";
import { TopServiceRevenueChart } from "@/components/admin/TopServiceRevenueChart";
import { DatePickerWithRange } from "@/components/shared/date-range-picker";
import Loading from "@/components/shared/Loading";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getBaseServices } from "@/hooks/service/useGetBaseServices";
import { Service } from "@/models/service";
import { RevenueStatisticRequest } from "@/models/statistic";
import MenuItem from "@mui/material/MenuItem";
import OutlinedInput from "@mui/material/OutlinedInput";
import { Input, Select as MuiSelect } from "@mui/material";
import { addDays, set } from "date-fns";
import { formatInTimeZone } from "date-fns-tz";
import React, { useEffect, useState } from "react";
import { DateRange } from "react-day-picker";
import toast from "react-hot-toast";
import { Badge } from "@/components/ui/badge";

const Page = () => {
    const { data: baseServices, isLoading: isGetBaseServicesLoading } = getBaseServices();

    const [selectedService, setSelectedService] = useState<number[]>([]);
    const [selectedFilter, setSelectedFilter] = useState<string>("month");

    const [params, setParams] = useState<RevenueStatisticRequest>({
        type: "month",
        start_date: "",
        end_date: "",
        service_ids: [],
    });

    const [date, setDate] = useState<DateRange | undefined>({
        from: addDays(new Date(), -7),
        to: new Date(),
    })

    useEffect(() => {
        if (!isGetBaseServicesLoading && baseServices && baseServices.data.length > 0) {
            setSelectedService([baseServices.data[0].id]);
            setParams({
                type: selectedFilter,
                service_ids: [baseServices.data[0].id],
                start_date: formatInTimeZone(date?.from!, "Asia/Ho_Chi_Minh", 'yyyy-MM-dd'),
                end_date: formatInTimeZone(date?.to!, "Asia/Ho_Chi_Minh", 'yyyy-MM-dd'),
            });
        }
    }, [baseServices, isGetBaseServicesLoading]);

    const handleSelectService = (event: any) => {
        const values = event.target.value as number[];
        if (values.length === 0) return;

        setSelectedService(values);
    }

    const handleSelectFilter = (value: string) => {
        setSelectedFilter(value);
        setDate(undefined);
    }

    const handleShowStatistic = () => {
        if (date?.from == undefined || date?.to == undefined) {
            toast.error("Please select date range");
            return;
        };

        setParams({
            type: selectedFilter,
            service_ids: selectedService,
            start_date: formatInTimeZone(date?.from!, "Asia/Ho_Chi_Minh", 'yyyy-MM-dd'),
            end_date: formatInTimeZone(date?.to!, "Asia/Ho_Chi_Minh", 'yyyy-MM-dd'),
        })
    }

    if (isGetBaseServicesLoading) return <Loading message="Loading..." size="lg" />;

    return <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center gap-5 justify-between w-full px-5 py-3 bg-white border border-gray-200 rounded-lg shadow-sm">
            <div className="flex gap-5 items-center">
                <Label>Select Service:</Label>
                {/* <Select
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
                </Select> */}
                <MuiSelect
                    multiple
                    value={selectedService}
                    onChange={(event) => handleSelectService(event)}
                    input={<Input
                        placeholder="Select Service"
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                '& fieldset': { border: 'none' }, // bỏ viền mặc định
                                '&:hover fieldset': { border: 'none' },
                                '&.Mui-focused fieldset': { border: 'none' },
                            }
                        }}
                    />}
                    renderValue={(selected) => (
                        <div className="flex flex-wrap gap-1">
                            {selected.map((value) => {
                                const option = baseServices.data.find((o: Service) => o.id === value);
                                return (
                                    <Badge className="bg-primary-admin hover:bg-primary-admin" key={value}>
                                        {option.name}
                                    </Badge>
                                )
                            })}
                        </div>
                    )}
                >
                    {baseServices.data.map((service: Service) => (
                        <MenuItem
                            key={service.id}
                            value={service.id}
                            disabled={selectedService.length >= 3 && !selectedService.includes(service.id)}
                        >
                            {service.name}
                        </MenuItem>
                    ))}
                </MuiSelect>
            </div>

            <div className="flex gap-5 items-center">
                <Label>Type:</Label>
                <Select
                    defaultValue="month"
                    onValueChange={handleSelectFilter}
                >
                    <SelectTrigger className="sort-select">
                        <SelectValue placeholder="Select Type" />
                    </SelectTrigger>
                    <SelectContent className="sort-select-content">
                        <SelectItem value="month" className="shad-select-item">Month</SelectItem>
                        <SelectItem value="day" className="shad-select-item">Day</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="flex gap-5 items-center">
                <Label>Date Range:</Label>
                <DatePickerWithRange
                    date={date}
                    setDate={setDate}
                    filterByType={selectedFilter}
                    className="shad-no-focus h-11 w-full rounded-[8px] border-transparent bg-white !shadow-sm sm:w-auto"
                />
            </div>

            <Button className="bg-primary-admin hover:bg-primary-admin/80" onClick={handleShowStatistic}>Show</Button>
        </div>

        {/* <TopServiceRevenueChart params={{
                start_date: params.start_date,
                end_date: params.end_date,
            }} /> */}

        <RevenueChart params={params} />

        <RenewCancelChart params={params} />
        {/* <div className="w-1/2">
        </div> */}
        <LogNotification />
    </div>;
};
export default Page;
