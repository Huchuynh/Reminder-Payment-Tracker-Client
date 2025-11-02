'use client';

import React, { useEffect } from "react";
import Sidebar from "@/components/user/Sidebar";
import MobileNavigation from "@/components/user/MobileNavigation";
import { getCurrentUser } from "@/hooks/auth/useGetCurrentUser";
import Loading from "@/components/shared/Loading";
import { onMessageListener } from "@/lib/actions/firebase";
import toast from "react-hot-toast";
import { NotificationProvider } from "@/context/NotificationProvider";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const { currentUser, isLoading } = getCurrentUser();

  if (isLoading) {
    return <Loading message="Loading..." size="lg" />;
  }

  return (
    <main className="flex h-screen">
      <NotificationProvider>
        <Sidebar {...currentUser} />
        <section className="flex h-full flex-1 flex-col">
          <MobileNavigation {...currentUser} />
          <div className="main-content">
            {children}
          </div>
        </section>
      </NotificationProvider>

    </main>
  );
};

export default Layout;
