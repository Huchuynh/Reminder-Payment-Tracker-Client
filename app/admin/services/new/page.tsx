import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import ServiceForm from "@/components/admin/ServiceForm";

const NewServicePage = () => {
    return (
        <>
            <Button asChild className="back-btn">
                <Link href="/admin/services">Go Back</Link>
            </Button>

            <section className="w-full max-w-2xl">
                <ServiceForm />
            </section>
        </>
    );
};
export default NewServicePage;
