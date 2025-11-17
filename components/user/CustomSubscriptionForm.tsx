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
import { ReminderChannel, Subscription, SubscriptionStatus } from "@/models/subscription";
import { DateTimeRangePicker } from "../shared/date-time-range-picker";
import { Textarea } from "../ui/textarea";
import { formatDateString } from "@/lib/utils";
import { createSubscription } from "@/hooks/subscription/useCreateSubscription";
import { updateSubscription } from "@/hooks/subscription/useUpdateSubscription";
import { dateRangesMode, servicePlaceholderUrl } from "@/constants";
import { Account } from "@/models/account";
import ReminderSettingsForm from "./ReminderSettingsForm";
import { deleteService } from "@/hooks/service/useDeleteService";
import FormattedDateTime from "./FormattedDateTime";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";
import { Label } from "../ui/label";
import { formatInTimeZone } from "date-fns-tz";
import { swrInfinite } from "@/stores/infiniteStore";

interface SubscriptionFormProps {
    initialData?: Subscription;
    currentUser: Account;
    mutate?: () => void;
}

const subscriptionFormSchema = () => {
    return z.object({
        name: z.string().min(1, "Name is required").max(255),
        provider: z.string().min(1, "Provider is required").max(255),
        icon: z.string().optional(),
        start_date: z.string(),
        end_date: z.string(),
        plan: z.string().min(1, "Plan is required").max(255),
        price: z.string().regex(/^\d+$/, "Price must be a numeric string"),
        notes: z.string().optional(),
        reminder_frequency: z.coerce.number().min(1).max(168).nullable().optional(),
        alert_thresholds: z.coerce.number().min(1).max(30).nullable().optional(),
        reminder_channels: z.array(z.nativeEnum(ReminderChannel)).nullable().optional(),
    })
};

const CustomSubscriptionForm = ({ initialData, currentUser, mutate }: SubscriptionFormProps) => {
    const router = useRouter();

    const [range, setRange] = useState<DateTimeRange>({
        from: initialData ? new Date(initialData.start_date) : undefined,
        to: initialData ? new Date(initialData.end_date) : undefined,
    });
    const [isLoading, setIsLoading] = useState(false);

    const formSchema = subscriptionFormSchema();
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: initialData?.service.name ?? "",
            provider: initialData?.service.provider ?? "",
            icon: initialData?.service.icon ?? "",
            start_date: initialData?.start_date ?? new Date().toISOString().split("T")[0],
            end_date: initialData?.end_date ?? new Date().toISOString().split("T")[0],
            plan: initialData?.plan ?? "",
            price: initialData ? Number(initialData?.price).toString() ?? "" : "",
            notes: initialData?.notes ?? "",
            reminder_frequency: initialData?.reminder_frequency ?? null,
            alert_thresholds: initialData?.alert_thresholds ?? null,
            reminder_channels: initialData?.reminder_channels ?? [],
        },
    });

    const onSubmit = async (values: z.infer<typeof formSchema>, errors: any) => {
        if (!range.from || !range.to) {
            toast.error("Please select a valid date range.");
            return;
        }
        setIsLoading(true);

        try {

            const serviceResponse: ApiResponse<Subscription> = initialData
                ? !initialData.service.is_base ? await updateService(initialData.service.id, {
                    name: values.name,
                    account_id: currentUser.id,
                    provider: values.provider,
                    icon: values.icon ?? servicePlaceholderUrl,
                    is_base: false,
                }) : null
                : await createService({
                    name: values.name,
                    account_id: currentUser.id,
                    provider: values.provider,
                    icon: values.icon ?? servicePlaceholderUrl,
                    is_base: false,
                });

            const serviceId = serviceResponse ? serviceResponse.data?.id : initialData?.service.id;

            if (!serviceId) {
                throw new Error("Failed to obtain service id from service response.");
            }

            try {
                const subscriptionResponse: ApiResponse<Subscription> = initialData
                    ? await updateSubscription(initialData.id, {
                        account_id: currentUser.id,
                        service_id: serviceId,
                        start_date: formatDateString(range.from ?? new Date()) ?? "",
                        end_date: formatDateString(range.to ?? new Date()) ?? "",
                        status: initialData.status,
                        plan: values.plan,
                        price: Number(values.price),
                        notes: values.notes ?? "",
                        reminder_frequency: values.reminder_frequency!,
                        alert_thresholds: values.alert_thresholds!,
                        reminder_channels: values.reminder_channels ?? [],
                    })
                    : await createSubscription({
                        account_id: currentUser.id,
                        service_id: serviceId,
                        start_date: formatDateString(range.from ?? new Date()) ?? "",
                        end_date: formatDateString(range.to ?? new Date()) ?? "",
                        status: SubscriptionStatus.ACTIVE,
                        plan: values.plan,
                        price: Number(values.price),
                        notes: values.notes ?? "",
                        reminder_frequency: values.reminder_frequency!,
                        alert_thresholds: values.alert_thresholds!,
                        reminder_channels: values.reminder_channels ?? [],
                    });

                mutate?.();
                swrInfinite.mutate("subscriptions");
                toast.success(`Service ${initialData ? "updated" : "created"} successfully.`);
                router.refresh();
                router.push("/my-services");
            } catch (subError: any) {
                await deleteService([serviceId]);
                throw subError;
            }
        } catch (error: any) {
            toast.error(error?.message || "Failed to create service. Please try again.");
            console.log("Failed to create service:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} id="subscription-form" >
                <div className="flex max-h-[800px] w-full flex-col justify-center space-y-6 transition-all lg:h-full lg:space-y-8">
                    {/* <FormField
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
                    /> */}
                    <div className="flex gap-5 w-full">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem className="w-1/2">
                                    <div className="shad-form-item bg-white">
                                        <FormLabel className="shad-form-label">Service Name<span className="text-red-500">*</span></FormLabel>
                                        <FormControl>
                                            <Input
                                                disabled={initialData?.service.is_base}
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
                                        <FormLabel className="shad-form-label">Provider<span className="text-red-500">*</span></FormLabel>
                                        <FormControl>
                                            <Input
                                                disabled={initialData?.service.is_base}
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
                    <div className="flex gap-5">
                        <div className="shad-form-item bg-white w-1/2">
                            <Label className="shad-form-label">Duration<span className="text-red-500">*</span></Label>
                            <div className="flex justify-center">
                                <DateTimeRangePicker
                                    isDisabled={initialData?.service.is_base}
                                    initialDateFrom={initialData ? formatInTimeZone(initialData.start_date, "Asia/Ho_Chi_Minh", "yyyy-MM-dd HH:mm:ss") : undefined}
                                    initialDateTo={initialData ? formatInTimeZone(initialData.end_date, "Asia/Ho_Chi_Minh", "yyyy-MM-dd HH:mm:ss") : undefined}
                                    mode={dateRangesMode.FORM}
                                    onUpdate={({ range }) => setRange(range)}
                                />
                            </div>
                        </div>
                        <FormField
                            control={form.control}
                            name="plan"
                            render={({ field }) => (
                                <FormItem className="w-1/2">
                                    <div className="shad-form-item bg-white">
                                        <FormLabel className="shad-form-label">Plan<span className="text-red-500">*</span></FormLabel>
                                        <FormControl>
                                            <Input
                                                disabled={initialData?.service.is_base}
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
                        name="price"
                        render={({ field }) => (
                            <FormItem>
                                <div className="shad-form-item bg-white">
                                    <FormLabel className="shad-form-label">Price<span className="text-red-500">*</span></FormLabel>
                                    <FormControl>
                                        <Input
                                            disabled={initialData?.service.is_base}
                                            placeholder="Enter price"
                                            className="shad-input"
                                            {...field}
                                        />
                                    </FormControl>
                                </div>

                                <FormMessage className="shad-form-message" />
                            </FormItem>
                        )}
                    />

                    <ReminderSettingsForm
                        control={form.control}
                        setValue={form.setValue}
                    />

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
                            className="form-submit-button w-1/5"
                            disabled={isLoading}
                            type="submit"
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
                </div>
            </form>
        </Form >

    );
};
export default CustomSubscriptionForm;
