import { authApi } from "@/api/auth";
import { GoogleLoginRequest, LoginRequest, RegisterRequest, VerifyOTPRequest } from "@/models/auth";
import cookies from "js-cookie";
import useSWR from "swr";

export function useAuth(
) {
    const { data, error, isLoading, mutate } = useSWR(
        "authenticated_user",
        async () => {
            if (cookies.get("auth_token") === undefined) return null;
            const currentUser = await authApi.getCurrentUser();
            return currentUser;
        },
        {
            revalidateOnFocus: false,
        }
    );

    async function verifyOTP(request: VerifyOTPRequest) {
        const response = await authApi.verifyOTP(request);
        return response;
    }

    async function resendOTP(request: LoginRequest) {
        const response = await authApi.resendOTP(request);
        return response;
    }

    async function login(request: LoginRequest) {
        const response = await authApi.login(request);
        return response;
    }

    async function loginGoogle(request: GoogleLoginRequest) {
        const response = await authApi.loginGoogle(request);
        return response;
    }


    async function register(request: RegisterRequest) {
        const response = await authApi.register(request);
        return response;
    }

    async function logout() {
        const response = await authApi.logout();
        return response;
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
