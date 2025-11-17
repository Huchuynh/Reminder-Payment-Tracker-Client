"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { avatarPlaceholderUrl, navItems } from "@/constants";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { logout } from "@/hooks/auth/useLogout";
import toast from "react-hot-toast";
import { Button } from "../ui/button";
import { Account } from "@/models/account";
import { useNotificationContext } from "@/context/NotificationProvider";
import { Badge } from "../ui/badge";

interface Props {
  full_name: string;
  email: string;
  avatar: string;
}

const Sidebar = ({ full_name, email, avatar }: Partial<Account>) => {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const { newCount } = useNotificationContext();

  const handleLogout = async () => {
    try {
      setIsLoading(true);
      await logout();
      router.push("/sign-in");
    } catch (error) {
      toast.error("Failed to log out. Please try again.");
      console.error("Error logging out:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <aside className="sidebar">
      <Link href="/">
        <Image
          src="/assets/icons/logo-full-brand.svg"
          alt="logo"
          width={160}
          height={15}
          className="hidden h-auto lg:block"
        />

        <Image
          src={"/assets/icons/logo-brand.svg"}
          alt="logo"
          width={52}
          height={52}
          className="lg:hidden"
        />
      </Link>

      <nav className="sidebar-nav">
        <ul className="flex flex-1 flex-col gap-6">
          {navItems.map(({ url, name, icon }) => {
            const isActive =
              url === '/'
                ? pathname === '/'
                : pathname.startsWith(url);
            return (
              <Link key={name} href={url} className="lg:w-full">
                <li
                  className={cn(
                    "sidebar-nav-item relative",
                    isActive && "shad-active"
                  )}
                >
                  <Image
                    src={icon}
                    alt={name}
                    width={24}
                    height={24}
                    className={cn(
                      "nav-icon",
                      isActive && "nav-icon-active"
                    )}
                  />
                  <p className="hidden lg:block">{name}</p>
                  {newCount > 0 && url === "/notifications" && (
                    <Badge className="bg-white text-brand hover:bg-white rounded-full sm:[ml-2 absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 px-2 py-1 text-xs font-semibold]">
                      {newCount}
                    </Badge>
                  )}
                </li>
              </Link>
            )
          })}
        </ul>
      </nav>

      <Image
        src="/assets/images/files-2.png"
        alt="logo"
        width={506}
        height={418}
        className="w-full"
      />

      <div className="sidebar-user-info">
        <Image
          src={avatar ?? avatarPlaceholderUrl}
          alt="Avatar"
          width={44}
          height={44}
          className="sidebar-user-avatar"
        />
        <div className="hidden lg:block">
          <p className="subtitle-2 capitalize">{full_name}</p>
          <p className="caption">{email}</p>
        </div>
        <Button className="sign-out-button" onClick={handleLogout} disabled={isLoading}>
          <Image
            src="/assets/icons/logout.svg"
            alt="logo"
            width={24}
            height={24}
            className="w-6"
          />
        </Button>
      </div>
    </aside>
  );
};

export default Sidebar;
