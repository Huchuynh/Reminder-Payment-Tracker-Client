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
import { Service } from "@/models/service";
import { useState } from "react";
import FileUploader from "../shared/FileUploader";
import { updateService } from "@/hooks/service/useUpdateService";
import { createService } from "@/hooks/service/useCreateService";
import { ApiResponse } from "@/models/api";
import FileUpload from "./FileUpload";
import { getCurrentUser } from "@/hooks/auth/useGetCurrentUser";
import Loading from "../shared/Loading";
import { servicePlaceholderUrl } from "@/constants";

interface ServiceFormProps {
  initialData?: Service;
}

const serviceFormSchema = () => {
  return z.object({
    name: z.string().min(2).max(255),
    provider: z.string().min(2).max(255),
    icon: z.string().optional(),
    base_url: z.string().url().optional(),
    method: z.string().optional(),
    token: z.string().optional(),
  });
};

const ServiceForm = ({ initialData }: ServiceFormProps) => {
  const router = useRouter();
  const { currentUser, isLoading: isAuthLoading } = getCurrentUser();
  const [isLoading, setIsLoading] = useState(false);

  const formSchema = serviceFormSchema();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: initialData?.name ?? "",
      provider: initialData?.provider ?? "",
      icon: initialData?.icon ?? "",
      base_url: initialData?.service_apis?.[0]?.base_url ?? "",
      method: initialData?.service_apis?.[0]?.method ?? "",
      token: initialData?.service_apis?.[0]?.token ?? "",
    },
  });

  if (isAuthLoading) return <Loading message="Loading current user..." size="lg" />

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);

    try {
      const response: ApiResponse<Service> = initialData
        ? await updateService(initialData.id, {
          name: values.name,
          account_id: currentUser.id,
          provider: values.provider,
          icon: values.icon ?? servicePlaceholderUrl,
          is_base: true,
        })
        : await createService({
          name: values.name,
          account_id: currentUser.id,
          provider: values.provider,
          icon: values.icon ?? servicePlaceholderUrl,
          is_base: true,
        });

      toast.success(response.message || `Service ${initialData ? "updated" : "created"} successfully.`);
      router.refresh();
      router.push("/admin/services");
    } catch (error: any) {
      toast.error(error?.message || "Failed to submit service. Please try again.");
      console.log("Failed to submit service:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Form {...form}>
      <form className="space-y-8" onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          control={form.control}
          name={"name"}
          render={({ field }) => (
            <FormItem className="flex flex-col gap-1">
              <FormLabel className="text-base font-normal text-dark-500">
                Service Name
              </FormLabel>
              <FormControl>
                <Input
                  required
                  placeholder="Service name"
                  {...field}
                  className="book-form_input"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name={"provider"}
          render={({ field }) => (
            <FormItem className="flex flex-col gap-1">
              <FormLabel className="text-base font-normal text-dark-500">
                Provider
              </FormLabel>
              <FormControl>
                <Input
                  required
                  placeholder="Service provider"
                  {...field}
                  className="book-form_input"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name={"base_url"}
          render={({ field }) => (
            <FormItem className="flex flex-col gap-1">
              <FormLabel className="text-base font-normal text-dark-500">
                Base URL
              </FormLabel>
              <FormControl>
                <Input
                  required
                  placeholder="Service base URL"
                  {...field}
                  className="book-form_input"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name={"method"}
          render={({ field }) => (
            <FormItem className="flex flex-col gap-1">
              <FormLabel className="text-base font-normal text-dark-500">
                Method
              </FormLabel>
              <FormControl>
                <Input
                  required
                  placeholder="Method"
                  {...field}
                  className="book-form_input"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name={"token"}
          render={({ field }) => (
            <FormItem className="flex flex-col gap-1">
              <FormLabel className="text-base font-normal text-dark-500">
                Token
              </FormLabel>
              <FormControl>
                <Input
                  required
                  placeholder="Token"
                  {...field}
                  className="book-form_input"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {/* <FormField
          control={form.control}
          name={"icon"}
          render={({ field }) => (
            <FormItem className="flex flex-col gap-1">
              <FormLabel className="text-base font-normal text-dark-500">
                Service Icon
              </FormLabel>
              <FormControl>
                <FileUpload
                  type="image"
                  accept="image/*"
                  placeholder="Upload a book cover"
                  folder="books/covers"
                  variant="light"
                  onFileChange={field.onChange}
                  value={field.value}
                />
                <Image
                  src={field.value || "/assets/icons/upload.svg"}
                  alt="Service Icon"
                  width={100}
                  height={100}
                  className="object-contain"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        /> */}
        <Button type="submit" className="book-form_btn text-white" disabled={isLoading}>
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
      </form>
    </Form>
  );
};
export default ServiceForm;
