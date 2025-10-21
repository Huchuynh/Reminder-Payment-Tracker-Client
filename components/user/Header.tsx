import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Search from "@/components/user/Search";
import { useAuth } from "@/hooks/auth/useAuth";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const Header = () => {
  const { logout } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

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
    <header className="header">
      <Search />
      <div className="header-wrapper">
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
    </header>
  );
};

export default Header;
