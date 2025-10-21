'use client';

import React, { useEffect } from "react";
import Header from "@/components/user/Header";
import Sidebar from "@/components/user/Sidebar";
import MobileNavigation from "@/components/user/MobileNavigation";
import { useAuth } from "@/hooks/auth/useAuth";
import { useRouter } from "next/navigation";
import Loading from "@/components/shared/Loading";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const { currentUser, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !currentUser) {
      router.replace("/sign-in");
    }
  }, [isLoading, currentUser, router]);

  if (isLoading) {
    return <Loading message="Loading..." size="lg" />;
  }

  if (!currentUser) {
    return <Loading message="Redirecting..." size="lg" />;
  }

  return (
    <main className="flex h-screen">
      <Sidebar {...currentUser} />
      <section className="flex h-full flex-1 flex-col">
        <MobileNavigation {...currentUser} />
        <Header />
        <div className="main-content">
          {children}
        </div>
      </section>
    </main>
  );
};

export default Layout;
