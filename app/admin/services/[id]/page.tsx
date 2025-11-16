'use client';

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import ServiceForm from "@/components/admin/ServiceForm";
import { useParams, useSearchParams } from "next/navigation";
import { getService } from "@/hooks/service/useGetServiceById";
import Loading from "@/components/shared/Loading";
import AccountSubscriptionTable from "@/components/admin/AccountSubscriptionTable/AccountSubscriptionTable";
import { useGetSubscriptionByService } from "@/hooks/subscription/useGetSubscriptionByService";
import { SubscriptionStatus } from "@/models/subscription";
import { ApiPagination } from "@/models/api";
import { Card } from "@/components/ui/card";
import { servicePlaceholderUrl } from "@/constants";
import Image from "next/image";

const ServiceDetailPage = () => {
    const { id } = useParams();
    const { data: serviceData, isLoading: isServiceLoading } = getService(Number(id));

    if (isServiceLoading) {
        return <Loading message="Loading..." size="lg" />;
    }

    console.log(serviceData.data);


    return (
        <section className="w-full space-y-6">
            <Card className="rounded-2xl shadow-sm p-6">
                <div className="flex items-start gap-6">
                    <Image
                        src={serviceData.data.icon || servicePlaceholderUrl}
                        alt="Service Icon"
                        width={80}
                        height={80}
                        className="w-20 h-20 object-contain rounded-xl"
                    />

                    <div className="space-y-2">
                        <h2 className="text-2xl font-bold">{serviceData.data.name}</h2>
                        <p className="text-gray-600 text-sm">Provider: {serviceData.data.provider}</p>
                        <p className="text-gray-600 text-sm">Service ID: {serviceData.data.id}</p>
                    </div>
                </div>
            </Card>

            <AccountSubscriptionTable serviceId={Number(id)} />
        </section>
    );
};
export default ServiceDetailPage;
