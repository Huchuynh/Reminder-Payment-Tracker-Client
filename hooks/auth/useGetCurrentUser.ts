import useSWR from "swr";
import cookies from "js-cookie";
import toast from "react-hot-toast";
import { authApi } from "@/api/auth";

export function getCurrentUser() {
    const { data, error, isLoading, mutate } = useSWR(
        "authenticated_user",
        async () => {
            try {
                if (cookies.get("auth_token") === undefined) return null;
                const currentUser = await authApi.getCurrentUser();
                return currentUser;
            } catch (error: any) {
                toast.error("Failed to fetch user data: " + error?.message || error?.response?.data);
                throw error;
            }
        },
        {
            revalidateOnFocus: false,
        }
    );

    return {
        currentUser: data,
        isLoading,
        error,
        mutate,
    }
}