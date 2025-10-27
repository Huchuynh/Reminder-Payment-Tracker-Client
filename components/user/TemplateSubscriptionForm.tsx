"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { toast } from "react-hot-toast";
import { useState } from "react";
import FileUploader from "../shared/FileUploader";
import { createService } from "@/hooks/service/useCreateService";
import { updateService } from "@/hooks/service/useUpdateService";
import { ApiResponse } from "@/models/api";
import { getCurrentUser } from "@/hooks/auth/useGetCurrentUser";
import Loading from "../shared/Loading";
import { Subscription, SubscriptionStatus } from "@/models/subscription";
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs"

import { DateTimeRangePicker } from "../shared/date-time-range-picker";
import { Textarea } from "../ui/textarea";
import { SelectServiceComponent } from "./SelectServiceComponent";
import { formatDateString } from "@/lib/utils";
import { createSubscription } from "@/hooks/subscription/useCreateSubscription";
import { updateSubscription } from "@/hooks/subscription/useUpdateSubscription";
import { servicePlaceholderUrl } from "@/constants";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "../ui/select";
import { getBaseServices } from "@/hooks/service/useGetBaseServices";
import { Service } from "@/models/service";
import { getServiceSynchronization } from "@/hooks/service-synchronization/useGetServiceSync";

const subscriptionFormSchema = () => {
    return z.object({
        customer_id: z.string().min(2).max(255),
    })
};

const TemplateSubscriptionForm = () => {
    const { data: baseServices, isLoading: isGetBaseServicesLoading } = getBaseServices();

    const [isLoading, setIsLoading] = useState(false);
    const [selectedService, setSelectedService] = useState({});

    const formSchema = subscriptionFormSchema();
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            customer_id: "",
        },
    });


    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        setIsLoading(true);

        try {
            // const response = getServiceSynchronization();

        } catch (error: any) {
            toast.error(error?.message || "Failed to create service. Please try again.");
            console.log("Failed to create service:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSelect = (value: string) => {
        setSelectedService(JSON.parse(value));
    }

    if (isGetBaseServicesLoading) return <Loading message="Loading template services" size="lg" />

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} >
                <div className="shad-form-item bg-white gap-1">
                    <div className="shad-form-label">Select your service</div>
                    <div className="flex justify-center">
                        <Select
                            defaultValue={JSON.stringify(baseServices.data[0])}
                            onValueChange={handleSelect}
                        >
                            <SelectTrigger className="sort-select">
                                <SelectValue placeholder="Select services" />
                            </SelectTrigger>
                            <SelectContent className="sort-select-content">
                                {baseServices.data.map((service: Service) => <SelectItem key={service.id} value={JSON.stringify(service)} className="shad-select-item">{service.name}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="flex gap-3 mb-5">
                    <FormField
                        control={form.control}
                        name="customer_id"
                        render={({ field }) => (
                            <FormItem className="w-1/2 mt-3">
                                <div className="shad-form-item bg-white">
                                    <FormLabel className="shad-form-label">Customer ID</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="Enter your ID"
                                            className="shad-input"
                                            {...field}
                                        />
                                    </FormControl>
                                </div>

                                <FormMessage className="shad-form-message" />
                            </FormItem>
                        )}
                    />
                    <Button className='search-button' type="submit" disabled={isLoading}>
                        <Image
                            src="/assets/icons/search.svg"
                            alt="Search"
                            width={70}
                            height={70}
                        />
                    </Button>
                </div>




                <div className="flex justify-center w-full">
                    <Button
                        className="form-submit-button w-1/5"
                    >
                        Create
                        {isLoading && (
                            <Image
                                src="/assets/icons/loader.svg"
                                alt="loader"
                                width={24}
                                height={24}
                                className="ml-2 animate-spin"
                            />
                        )}
                    </Button>
                </div>
            </form>
        </Form >
    );
};
export default TemplateSubscriptionForm;
