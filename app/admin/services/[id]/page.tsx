'use client';

import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import ServiceForm from "@/components/admin/ServiceForm";
import { useParams } from "next/navigation";
import { useService } from "@/hooks/service/useService";
import Loading from "@/components/shared/Loading";

const ServiceDetailPage = () => {
    const { id } = useParams();
    const { getService } = useService();
    const { data: serviceData, isLoading } = getService(Number(id));

    if (isLoading) {
        return <Loading message="Loading..." size="lg" />;
    }

    return (
        <>
            <Button asChild className="back-btn">
                <Link href="/admin/services">Go Back</Link>
            </Button>

            <section className="w-full max-w-2xl">
                <ServiceForm initialData={serviceData.data || {}} />
            </section>
        </>
    );
};
export default ServiceDetailPage;
