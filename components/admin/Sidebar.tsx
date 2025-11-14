"use client";

import Image from "next/image";
import { adminSideBarLinks, avatarPlaceholderUrl } from "@/constants";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { logout } from "@/hooks/auth/useLogout";
import { useState } from "react";
import toast from "react-hot-toast";
import { Dialog } from "../ui/dialog";
import SendNotificationDialog from "./SendNotificationDialog";

interface Props {
  full_name: string;
  email: string;
  avatar: string;
}

const Sidebar = ({ full_name, email, avatar }: Props) => {
  const pathname = usePathname();
  const router = useRouter();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogout = async () => {
    try {
      setIsLoading(true);
      const response = await logout();
      toast.success(response);
      router.push("/sign-in");
    } catch (error: any) {
      toast.error(error?.message || "Failed to log out. Please try again.");
      console.error("Error logging out:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="admin-sidebar">
      <div>
        <div className="logo">
          <Image
            src="/assets/icons/admin/logo.svg"
            alt="logo"
            height={37}
            width={37}
          />
          <h1>Tracker</h1>
        </div>

        <div className="mt-10 flex flex-col gap-5">
          {adminSideBarLinks.map((link) => {
            const isSelected =
              (link.route !== "/admin" &&
                pathname.includes(link.route) &&
                link.route.length > 1) ||
              pathname === link.route;

            return (
              <Link href={link.route} key={link.route}>
                <div
                  className={cn(
                    "link",
                    isSelected && "bg-primary-admin shadow-sm",
                  )}
                >
                  <div className="relative size-5">
                    <Image
                      src={link.img}
                      alt="icon"
                      fill
                      className={`${isSelected ? "brightness-0 invert" : ""}  object-contain`}
                    />
                  </div>

                  <p className={cn(isSelected ? "text-white" : "text-dark")}>
                    {link.text}
                  </p>
                </div>
              </Link>
            );
          })}

          <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <div
              className="link cursor-pointer"
              onClick={() => setIsModalOpen(true)}
            >
              <div className="relative size-5">
                <Image
                  src="/assets/icons/admin/bookmark.svg"
                  alt="icon"
                  fill
                  className='object-contain'
                />
              </div>

              <p className="text-dark">
                Send Notification
              </p>
            </div>

            {/* <SendNotificationDialog setIsModalOpen={setIsModalOpen} /> */}
          </Dialog>

        </div>
      </div >

      <div className="user">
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
          {
            !isLoading ? <Image
              src="/assets/icons/logout.svg"
              alt="logo"
              width={24}
              height={24}
              className="w-6"
            /> :
              <Image
                src="/assets/icons/loader.svg"
                alt="logo"
                width={24}
                height={24}
                className="w-6"
              />
          }

        </Button>
      </div>


    </div >
  );
};

export default Sidebar;
