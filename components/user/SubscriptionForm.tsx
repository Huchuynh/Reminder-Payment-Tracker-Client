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
import { Service, ServiceRequest } from "@/models/service";
import { useContext, useState } from "react";
import FileUploader from "../shared/FileUploader";
import { useService } from "@/hooks/service/useService";
import { ApiResponse } from "@/models/api";
import { useAuth } from "@/hooks/auth/useAuth";
import Loading from "../shared/Loading";
import { Subscription, SubscriptionStatus } from "@/models/subscription";
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { DateTimeRange, DateTimeRangePicker } from "../shared/date-time-range-picker";
import { Textarea } from "../ui/textarea";
import { SelectServiceComponent } from "./SelectServiceComponent";
import { useSubscription } from "@/hooks/subscription/useSubscription";
import { formatDateString } from "@/lib/utils";

interface SubscriptionFormProps {
    initialData?: Subscription;
}

const subscriptionFormSchema = () => {
    return z.object({
        name: z.string().min(2).max(255),
        provider: z.string().min(2).max(255),
        icon: z.string().optional(),
        start_date: z.string(),
        end_date: z.string(),
        plan: z.string().min(2).max(255),
        notes: z.string().optional(),
    });
};

const SubscriptionForm = ({ initialData }: SubscriptionFormProps) => {
    const router = useRouter();
    const { createService, updateService } = useService();
    const { createSubscription, updateSubscription } = useSubscription();
    const { currentUser, isLoading: isAuthLoading } = useAuth();
    const [range, setRange] = useState<DateTimeRange>({
        from: undefined,
        to: undefined,
    });
    const [isLoading, setIsLoading] = useState(false);

    const formSchema = subscriptionFormSchema();
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: initialData?.service.name || "",
            provider: initialData?.service.provider || "",
            icon: initialData?.service.icon || "",
            start_date: initialData?.start_date || new Date().toISOString().split("T")[0],
            end_date: initialData?.end_date || new Date().toISOString().split("T")[0],
            plan: initialData?.plan || "",
            notes: initialData?.notes || "",
        },
    });

    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        setIsLoading(true);

        try {
            const serviceResponse: ApiResponse<Subscription> = initialData
                ? await updateService(initialData.id, {
                    name: values.name,
                    account_id: isAuthLoading ? undefined : currentUser?.id,
                    provider: values.provider,
                    icon: values.icon || "",
                    is_base: true,
                })
                : await createService({
                    name: values.name,
                    account_id: isAuthLoading ? undefined : currentUser?.id,
                    provider: values.provider,
                    icon: values.icon || "",
                    is_base: true,
                });

            const serviceId = serviceResponse.data?.id;
            // const serviceId = 28;
            if (!serviceId) {
                throw new Error("Failed to obtain service id from service response.");
            }

            console.log({
                account_id: isAuthLoading ? undefined : currentUser?.id,
                service_id: serviceId,
                start_date: formatDateString(range.from?.toString() || "") || "",
                end_date: formatDateString(range.to?.toString() || "") || "",
                status: SubscriptionStatus.ACTIVE,
                plan: values.plan,
                notes: values.notes,
            });


            const subscriptionResponse: ApiResponse<Subscription> = initialData
                ? await updateSubscription(initialData.id, {
                    account_id: isAuthLoading ? undefined : currentUser?.id,
                    service_id: serviceId,
                    start_date: values.start_date,
                    end_date: values.end_date,
                    status: initialData.status,
                    plan: values.plan,
                    notes: values.notes,
                })
                : await createSubscription({
                    account_id: isAuthLoading ? undefined : currentUser?.id,
                    service_id: serviceId,
                    start_date: formatDateString(range.from?.toString() || "") || "",
                    end_date: formatDateString(range.to?.toString() || "") || "",
                    status: SubscriptionStatus.ACTIVE,
                    plan: values.plan,
                    notes: values.notes,
                });

            toast.success(`Service ${initialData ? "updated" : "created"} successfully.`);
            router.refresh();
            router.push("/my-services");
        } catch (error: any) {
            toast.error(error?.message || "Failed to create service. Please try again.");
            console.log("Failed to create service:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} >
                <Tabs defaultValue="custom" className="flex max-h-[800px] w-full flex-col justify-center space-y-6 transition-all lg:h-full lg:space-y-8">
                    <h1 className="form-title mb-3">
                        {initialData ? "Service Details" : "Create Service"}
                    </h1>
                    <TabsList className="mb-6">
                        <TabsTrigger value="custom">Custom</TabsTrigger>
                        <TabsTrigger value="templates">Templates</TabsTrigger>
                    </TabsList>
                    <TabsContent value="custom" className="flex flex-col gap-5">
                        <FormField
                            control={form.control}
                            name="icon"
                            render={({ field }) => (
                                <FormItem>
                                    <div className="flex flex-col gap-5 items-start">
                                        <FormLabel className="shad-form-label">Service Icon</FormLabel>
                                        <FormControl>
                                            <FileUploader />
                                        </FormControl>
                                    </div>

                                    <FormMessage className="shad-form-message" />
                                </FormItem>
                            )}
                        />
                        <div className="flex gap-5 w-full">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem className="w-1/2">
                                        <div className="shad-form-item bg-white">
                                            <FormLabel className="shad-form-label">Service Name</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Enter service name"
                                                    className="shad-input"
                                                    {...field}
                                                />
                                            </FormControl>
                                        </div>

                                        <FormMessage className="shad-form-message" />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="provider"
                                render={({ field }) => (
                                    <FormItem className="w-1/2">
                                        <div className="shad-form-item bg-white">
                                            <FormLabel className="shad-form-label">Provider</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Enter provider name"
                                                    className="shad-input"
                                                    {...field}
                                                />
                                            </FormControl>
                                        </div>

                                        <FormMessage className="shad-form-message" />
                                    </FormItem>
                                )}
                            />
                        </div>


                    </TabsContent>
                    <TabsContent value="templates">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <div className="shad-form-item bg-white gap-1">
                                        <FormLabel className="shad-form-label">Select your service</FormLabel>
                                        <FormControl>
                                            <div className="flex justify-center">
                                                <SelectServiceComponent />
                                            </div>
                                        </FormControl>
                                    </div>
                                    <FormMessage className="shad-form-message" />
                                </FormItem>
                            )}
                        />
                    </TabsContent>

                    <div className="flex gap-3">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem className="w-1/2">
                                    <div className="shad-form-item bg-white">
                                        <FormLabel className="shad-form-label">Duration</FormLabel>
                                        <FormControl>
                                            <div className="flex justify-center">
                                                <DateTimeRangePicker onUpdate={({ range }) => setRange(range)} />
                                            </div>
                                        </FormControl>
                                    </div>

                                    <FormMessage className="shad-form-message" />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="plan"
                            render={({ field }) => (
                                <FormItem className="w-1/2">
                                    <div className="shad-form-item bg-white">
                                        <FormLabel className="shad-form-label">Plan</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter plan name"
                                                className="shad-input"
                                                {...field}
                                            />
                                        </FormControl>
                                    </div>

                                    <FormMessage className="shad-form-message" />
                                </FormItem>
                            )}
                        />
                    </div>

                    <FormField
                        control={form.control}
                        name="notes"
                        render={({ field }) => (
                            <FormItem>
                                <div className="flex flex-col justify-center rounded-xl border border-light-300 px-4 py-1 shadow-drop-1 bg-white w-full">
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

                    <div className="flex justify-center w-full">
                        <Button
                            type="submit"
                            className="form-submit-button w-1/5"
                            disabled={isLoading}
                        >
                            {initialData ? "Update" : "Create"}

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

                </Tabs>
            </form>
        </Form>
    );
};
export default SubscriptionForm;
