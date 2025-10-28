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
import { Button } from "@/components/ui/button";
import { toast } from "react-hot-toast";
import { useEffect, useState } from "react";
import Loading from "../shared/Loading";
import { createSubscription } from "@/hooks/subscription/useCreateSubscription";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { getBaseServices } from "@/hooks/service/useGetBaseServices";
import { Service } from "@/models/service";
import { getServiceSynchronization } from "@/hooks/service-synchronization/useGetServiceSync";
import { TemplateServiceDetails } from "./ActionModalContent";
import { Account } from "@/models/account";
import { useRouter } from "next/navigation";
import { Skeleton } from "../ui/skeleton";

interface TemplateSubscriptionFormProps {
    currentUser: Account;
}

const templateSubscriptionFormSchema = () => {
    return z.object({
        customer_id: z.string().min(2).max(255),
    })
};

const TemplateSubscriptionForm = ({ currentUser }: TemplateSubscriptionFormProps) => {
    const router = useRouter();

    const { data: baseServices, isLoading: isGetBaseServicesLoading } = getBaseServices();

    const [isLoading, setIsLoading] = useState(false);
    const [selectedService, setSelectedService] = useState<Service>();

    const [baseUrl, setBaseUrl] = useState<string>("");
    const [customerId, setCustomerId] = useState<string>("");
    const { data: serviceDetail, isLoading: isServiceDetailLoading } = getServiceSynchronization(baseUrl, customerId, !!baseUrl && !!customerId);

    const formSchema = templateSubscriptionFormSchema();
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            customer_id: "",
        },
    });

    useEffect(() => {
        if (!isGetBaseServicesLoading && baseServices && baseServices.data.length > 0) {
            setSelectedService(baseServices.data[0]);
        }
    }, [baseServices, isGetBaseServicesLoading]);

    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        try {
            const baseUrl = selectedService?.service_apis?.[0]?.base_url;
            if (!baseUrl) {
                toast.error("No service selected or service has no base URL.");
                return;
            }

            setBaseUrl(baseUrl);
            setCustomerId(values.customer_id);
        } catch (error: any) {
            toast.error(error?.message || "Failed to create service. Please try again.");
            console.log("Failed to create service:", error);
        }
    };

    const handleSelect = (value: string) => {
        setSelectedService(JSON.parse(value));
    }

    const handleCreate = async () => {
        setIsLoading(true);
        try {
            await createSubscription({
                account_id: currentUser.id,
                service_id: selectedService?.id ?? 0,
                start_date: serviceDetail.data.start_date ?? new Date().toISOString(),
                end_date: serviceDetail.data.end_date ?? new Date().toISOString(),
                status: serviceDetail.data.status ?? "active",
                plan: serviceDetail.data.plan ?? "",
                notes: serviceDetail.data.notes ?? "",
            })
            toast.success("Service created successfully!");
            router.refresh();
            router.push("/my-services");
        } catch (error: any) {
            toast.error(error?.message || "Failed to create service. Please try again.");
            console.log("Failed to create service:", error);
        } finally {
            setIsLoading(false);
        }
    }

    if (isGetBaseServicesLoading) return <Loading message="Loading template services" size="lg" />

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} >
                <div className="flex gap-5 mb-10">
                    <div className="shad-form-item bg-white gap-1 w-1/2">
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

                    <div className="flex gap-3 w-1/2">
                        <FormField
                            control={form.control}
                            name="customer_id"
                            render={({ field }) => (
                                <FormItem>
                                    <div className="shad-form-item w-[550px] bg-white">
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

                        <Button className='search-button my-auto' type="submit" disabled={isServiceDetailLoading}>
                            <Image
                                src="/assets/icons/search.svg"
                                alt="Search"
                                width={24}
                                height={24}
                            />
                        </Button>
                    </div>
                </div>

                {isServiceDetailLoading && !serviceDetail &&
                    <Skeleton className="rounded-xl h-[125px] w-[250px]" />
                }

                {serviceDetail &&
                    <div className="rounded-xl bg-white border border-light-300 p-5 shadow-drop-1 mb-5">
                        <TemplateServiceDetails serviceDetail={serviceDetail.data} />
                    </div>
                }

                <div className="flex justify-center w-full">
                    <Button
                        disabled={!serviceDetail || isLoading}
                        onClick={handleCreate}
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
