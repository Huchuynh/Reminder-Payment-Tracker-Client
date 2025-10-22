'use client';

import React, { ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";

import "@/styles/admin.css";
import Sidebar from "@/components/admin/Sidebar";
import Header from "@/components/admin/Header";
import { useAuth } from "@/hooks/auth/useAuth";
import Loading from "@/components/shared/Loading";

const Layout = ({ children }: { children: ReactNode }) => {
    const { currentUser, isLoading } = useAuth();

    if (isLoading) {
        return <Loading message="Loading" size="lg" />;
    }

    return (
        <main className="flex min-h-screen w-full flex-row">
            <Sidebar {...currentUser} />

            <div className="admin-container">
                <Header {...currentUser} />
                {children}
            </div>
        </main>
    );
};
export default Layout;
