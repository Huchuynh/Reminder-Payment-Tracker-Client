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
import { ReminderChannel, Subscription } from "@/models/subscription";
import { Textarea } from "../ui/textarea";
import ReminderSettingsForm from "./ReminderSettingsForm";

interface TemplateSubscriptionFormProps {
    initialData?: Subscription;
    currentUser: Account;
}

const templateSubscriptionFormSchema = () => {
    return z.object({
        notes: z.string().optional(),
        reminder_frequency: z.coerce.number().min(1).max(168).nullable().optional(),
        alert_thresholds: z.coerce.number().min(1).max(30).nullable().optional(),
        reminder_channels: z.array(z.nativeEnum(ReminderChannel)).nullable().optional(),
    })
};

const TemplateSubscriptionForm = ({ initialData, currentUser }: TemplateSubscriptionFormProps) => {
    const router = useRouter();

    const { data: baseServices, isLoading: isGetBaseServicesLoading } = getBaseServices();

    const [isSubmitLoading, setSubmitIsLoading] = useState(false);
    const [isCreateLoading, setCreateLoading] = useState(false);
    const [selectedService, setSelectedService] = useState<Service>(baseServices?.data[0] ?? null);

    const [customerEmail, setCustomerEmail] = useState("");
    const [thirdPartySubscription, setThirdPartySubscription] = useState<any>();

    const formSchema = templateSubscriptionFormSchema();
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            notes: initialData?.notes ?? "",
            reminder_frequency: initialData?.reminder_frequency ?? null,
            alert_thresholds: initialData?.alert_thresholds ?? null,
            reminder_channels: initialData?.reminder_channels ?? [],
        },
    });

    useEffect(() => {
        if (!isGetBaseServicesLoading && baseServices && baseServices.data.length > 0) {
            setSelectedService(baseServices.data[0]);
        }
    }, [baseServices, isGetBaseServicesLoading]);

    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        setCreateLoading(true);
        try {
            await createSubscription({
                account_id: currentUser.id,
                service_id: selectedService?.id ?? 0,
                start_date: formatDateString(thirdPartySubscription.start_date ?? new Date().toISOString()),
                end_date: formatDateString(thirdPartySubscription.end_date ?? new Date().toISOString()),
                status: thirdPartySubscription.status ?? "active",
                plan: thirdPartySubscription.plan ?? "",
                price: thirdPartySubscription.price ?? 0,
                notes: values.notes ?? "",
                reminder_frequency: values.reminder_frequency!,
                alert_thresholds: values.alert_thresholds!,
                reminder_channels: values.reminder_channels ?? [],
            })
            toast.success("Service created successfully!");
            router.refresh();
            router.push("/my-services");
        } catch (error: any) {
            console.log("Failed to create service:", error);
            console.log(error?.status);

            if (error?.status === 422)
                toast.error("A subscription for this service already exists.");
            else
                toast.error(error?.message || "Failed to create service. Please try again.");
        } finally {
            setCreateLoading(false);
        }
    };

    const handleSearch = async () => {
        setSubmitIsLoading(true);
        try {
            const response = await thirdPartyServiceApi.getThirdPartyServices(selectedService, customerEmail);
            setThirdPartySubscription(response);
            toast.success("Service found!");
        } catch (error: any) {
            toast.error(error?.message || "Failed to create service. Please try again.");
            console.log("Failed to create service:", error);
        } finally {
            setSubmitIsLoading(false);
        }
    }

    const handleSelect = (value: string) => {
        setSelectedService(JSON.parse(value));
    }


    if (isGetBaseServicesLoading) return <Loading message="Loading..." size="lg" />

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

                        <div className="shad-form-item w-[550px] bg-white">
                            <FormLabel className="shad-form-label">Customer Email</FormLabel>
                            <Input
                                placeholder="Enter your email associated with the service"
                                className="shad-input"
                                onChange={(e) => setCustomerEmail(e.target.value)}
                            />
                        </div>
                        <Button className='search-button my-auto' onClick={handleSearch} disabled={isSubmitLoading}>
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

                {thirdPartySubscription && <>
                    <div className="rounded-xl bg-white border border-light-300 p-5 shadow-drop-1 mb-5">
                        <TemplateServiceDetails service={selectedService!} subscription={thirdPartySubscription} />
                    </div>

                    <div className="flex flex-col gap-8">
                        <ReminderSettingsForm
                            control={form.control}
                            setValue={form.setValue}
                        />

                        <FormField
                            control={form.control}
                            name="notes"
                            render={({ field }) => (
                                <FormItem>
                                    <div className="flex flex-col justify-center rounded-xl border border-light-300 px-4 py-1 shadow-drop-1 bg-white w-full mb-5">
                                        <FormLabel className="shad-form-label">Notes</FormLabel>
                                        <FormControl>
                                            <Textarea
                                                placeholder="Enter additional notes"
                                                className="shad-input"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage className="shad-form-message" />
                                    </div>
                                </FormItem>
                            )}
                        />
                    </div>
                </>}

                <div className="flex justify-center w-full mt-5">
                    <Button
                        disabled={!thirdPartySubscription || isCreateLoading}
                        type="submit"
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
