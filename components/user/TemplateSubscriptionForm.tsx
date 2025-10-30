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
import { TemplateServiceDetails } from "./ActionModalContent";
import { Account } from "@/models/account";
import { useRouter } from "next/navigation";
import { Skeleton } from "../ui/skeleton";
import { thirdPartyServiceApi } from "@/api/third-party-service";
import { formatDateString } from "@/lib/utils";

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

    const [isSubmitLoading, setSubmitIsLoading] = useState(false);
    const [isCreateLoading, setCreateLoading] = useState(false);
    const [selectedService, setSelectedService] = useState<Service>(baseServices?.data[0] ?? null);

    const [thirdPartySubscription, setThirdPartySubscription] = useState<any>();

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
        setSubmitIsLoading(true);
        try {
            const response = await thirdPartyServiceApi.getThirdPartyServices(selectedService, values.customer_id);
            setThirdPartySubscription(response);
            toast.success("Service fetched successfully!");
        } catch (error: any) {
            toast.error(error?.message || "Failed to create service. Please try again.");
            console.log("Failed to create service:", error);
        } finally {
            setSubmitIsLoading(false);
        }
    };

    const handleSelect = (value: string) => {
        setSelectedService(JSON.parse(value));
    }

    const handleCreate = async () => {
        setCreateLoading(true);
        try {
            await createSubscription({
                account_id: currentUser.id,
                service_id: selectedService?.id ?? 0,
                start_date: formatDateString(thirdPartySubscription.start_date ?? new Date().toISOString()),
                end_date: formatDateString(thirdPartySubscription.end_date ?? new Date().toISOString()),
                status: thirdPartySubscription.status ?? "active",
                plan: thirdPartySubscription.plan ?? "",
                notes: "",
            })
            toast.success("Service created successfully!");
            router.refresh();
            router.push("/my-services");
        } catch (error: any) {
            toast.error(error?.message || "Failed to create service. Please try again.");
            console.log("Failed to create service:", error);
        } finally {
            setCreateLoading(false);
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

                        <Button className='search-button my-auto' type="submit" disabled={isSubmitLoading}>
                            <Image
                                src="/assets/icons/search.svg"
                                alt="Search"
                                width={24}
                                height={24}
                            />
                        </Button>
                    </div>
                </div>

                {isSubmitLoading && (
                    <Skeleton className="rounded-xl h-full w-full" />
                )}

                {thirdPartySubscription &&
                    <div className="rounded-xl bg-white border border-light-300 p-5 shadow-drop-1 mb-5">
                        <TemplateServiceDetails service={selectedService!} subscription={thirdPartySubscription} />
                    </div>
                }

                <div className="flex justify-center w-full">
                    <Button
                        disabled={!thirdPartySubscription || isCreateLoading}
                        onClick={handleCreate}
                        className="form-submit-button w-1/5"
                    >
                        Create
                        {isCreateLoading && (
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
