import React from 'react'
import { Skeleton } from "@/components/ui/skeleton"

const ServiceSkelonton = ({ number }: { number: number }) => {
    return (
        <section className="file-list">
            {Array.from({ length: number }).map((_, index) => (
                <div key={index} className="file-card">
                    <Skeleton className="h-12 w-12 rounded-full" />
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-[250px]" />
                        <Skeleton className="h-4 w-[200px]" />
                    </div>
                </div>
            ))}
        </section>
    )
}

export default ServiceSkelonton