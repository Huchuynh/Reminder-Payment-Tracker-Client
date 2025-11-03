import axios, { AxiosError } from "axios";
import toast from "react-hot-toast";
// import { authApi } from "./auth";
import cookies from "js-cookie";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL,
  timeout: 50000,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});
let isRefreshing = false;

const PUBLIC_ENDPOINTS_POST_METHOD = [
  "api/auth/login",
  // "api/auth/refresh",
  // "api/auth/logout",
  "api/auth/register",
];
// const PUBLIC_ENDPOINTS_GET_METHOD = ["api/court-types", "api/courts"];

function isPublicEndpoint(method: string, url: string) {
  const publicEndpoints =
    method === "POST"
      ? PUBLIC_ENDPOINTS_POST_METHOD
      // : method === "GET"
      // ? PUBLIC_ENDPOINTS_GET_METHOD
      : [];

  // Match if `url` starts with any of the public endpoints
  return publicEndpoints.some((endpoint) => url.startsWith(endpoint));
}

axiosInstance.interceptors.request.use(
  async (config) => {
    const token = cookies.get("auth_token");
    if (
      token &&
      config.method &&
      config.url &&
      !isPublicEndpoint(config.method, config.url)
    ) {
      const tokenPayload = JSON.parse(atob(token.split(".")[1]));
      const currentTime = Math.floor(Date.now() / 1000);
      const remainingTime = tokenPayload.exp - currentTime;

      if (remainingTime <= 20 && !isRefreshing) {
        isRefreshing = true;
        try {
          //   const res = await authApi.refresh({ token: token });
          //   config.headers.Authorization = `Bearer ${res?.token}`;
        } catch (error) {
          console.error("Error refreshing token:", error);
        } finally {
          isRefreshing = false;
        }
      } else {
        config.headers.Authorization = `Bearer ${token.replace(/^"|"$/g, "")}`;
      }
    }
    return config;
  },
  (error: any) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error: Error) => {
    if (error.response) {
      console.log("1. API Error:", error.request);

      if (error.response.status === 400) {
        toast.error(error.response.data.message);
      } else if (error.response.status === 404) {
        console.error("Resource not found");
        toast.error(error.response.data.message);
      } else if (error.response.status >= 500) {
        console.error("Server error, please try again later");
        toast.error("Không thể kết nối đến server");
      }
    } else if (error.request) {
      console.error("No response received from server:", error.request);
    } else {
      console.error("Error setting up request:", error.message);
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
