import { authApi } from "@/api/auth";
import { GoogleLoginRequest, LoginRequest, RegisterRequest, VerifyOTPRequest } from "@/models/auth";
import cookies from "js-cookie";
import toast from "react-hot-toast";
import useSWR from "swr";

export function useAuth(
) {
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

    async function verifyOTP(request: VerifyOTPRequest) {
        try {
            const response = await authApi.verifyOTP(request);
            return response;
        } catch (error: any) {
            throw error;
        }
    }

    async function resendOTP(request: LoginRequest) {
        try {
            const response = await authApi.resendOTP(request);
            return response;
        } catch (error: any) {
            throw error;
        }
    }

    async function login(request: LoginRequest) {
        try {
            const response = await authApi.login(request);
            return response;
        } catch (error: any) {
            throw error;
        }
    }

    async function loginGoogle(request: GoogleLoginRequest) {
        try {
            const response = await authApi.loginGoogle(request);
            return response;
        } catch (error: any) {
            throw error;
        }
    }


    async function register(request: RegisterRequest) {
        try {
            const response = await authApi.register(request);
            return response;
        } catch (error: any) {
            throw error;
        }
    }

    async function logout() {
        try {
            const response = await authApi.logout();
            return response;
        } catch (error: any) {
            throw error;
        }
    }

    return {
        currentUser: data,
        isLoading,
        error,
        mutate,
        verifyOTP,
        register,
        login,
        resendOTP,
        loginGoogle,
        logout,
    };
}
