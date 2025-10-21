"use client";
import React from "react";

interface LoadingProps {
    message?: string;
    size?: "sm" | "md" | "lg";
}

const sizeMap = {
    sm: "h-6 w-6 border-2",
    md: "h-10 w-10 border-4",
    lg: "h-16 w-16 border-4",
};

export default function Loading({
    message = "Loading...",
    size = "md",
}: LoadingProps) {
    return (
        <div className="fixed inset-0 flex flex-col items-center justify-center bg-white/80 z-50">
            <div
                className={`rounded-full border-t-transparent border-brand animate-spin ${sizeMap[size]}`}
            ></div>

            <p className="mt-4 text-gray-700 text-sm font-medium animate-pulse">
                {message}
            </p>
        </div>
    );
}
