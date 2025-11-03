"use client";

import React, { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import Link from "next/link";
import OTPModal from "@/components/shared/OTPModal";
import { register } from "@/hooks/auth/useRegister";
import { login } from "@/hooks/auth/useLogin";
import { loginGoogle } from "@/hooks/auth/useLoginGoogle";
import { CredentialResponse, GoogleLogin } from '@react-oauth/google';
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { USER_ROLE } from "@/constants";
import { getFcmToken } from "@/lib/actions/firebase";

type FormType = "sign-up" | "sign-in";

const authFormSchema = (type: FormType) => {
  return z.object({
    email: z.string().email(),
    fullName:
      type === "sign-up" ? z.string().min(2).max(50) : z.string().optional(),
  });
};

const AuthForm = ({ type }: { type: FormType }) => {
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [accountId, setAccountId] = useState<number | null>(null);

  const formSchema = authFormSchema(type);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const response =
        type === "sign-up"
          ? await register({
            full_name: values.fullName || "",
            email: values.email,
          })
          : await login({ email: values.email });

      setAccountId(response.data.id);
      toast.success(response.message);
    } catch (error: any) {
      setErrorMessage(error?.message || "Failed to create account. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoginSuccess = async (credentialResponse: CredentialResponse) => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      if (credentialResponse.credential) {
        const fcmToken = await getFcmToken();
        const response = await loginGoogle({ credentials: credentialResponse.credential, fcm_token: fcmToken ?? "" });

        if (response.data.account.role === USER_ROLE.USER) {
          router.push("/");
        } else {
          router.push("/admin");
        }

        toast.success(response.message);
      } else {
        setErrorMessage("No credentials returned from Google. Please try again.");
      }
    } catch (error: any) {
      console.error("Google login error:", error?.message || error);
      setErrorMessage(error?.message || "Failed to login with Google. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="auth-form">
          <h1 className="form-title">
            {type === "sign-in" ? "Sign In" : "Sign Up"}
          </h1>
          {type === "sign-up" && (
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <div className="shad-form-item">
                    <FormLabel className="shad-form-label">Full Name</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter your full name"
                        className="shad-input"
                        {...field}
                      />
                    </FormControl>
                  </div>

                  <FormMessage className="shad-form-message" />
                </FormItem>
              )}
            />
          )}

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <div className="shad-form-item">
                  <FormLabel className="shad-form-label">Email</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter your email"
                      className="shad-input"
                      {...field}
                    />
                  </FormControl>
                </div>

                <FormMessage className="shad-form-message" />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            className="form-submit-button"
            disabled={isLoading}
          >
            {type === "sign-in" ? "Sign In" : "Sign Up"}

            {isLoading && (
              <Image
                src="/assets/icons/loader.svg"
                alt="loader"
                width={24}
                height={24}
                className="ml-2 animate-spin"
              />
            )}
          </Button>

          <div className="flex items-center my-4">
            <div className="flex-1 h-px bg-gray-300" />
            <span className="px-3 text-gray-400">or</span>
            <div className="flex-1 h-px bg-gray-300" />
          </div>

          <GoogleLogin
            onSuccess={credentialResponse => {
              handleLoginSuccess(credentialResponse);
            }}
            onError={() => {
              toast.error("Google Sign-In was unsuccessful. Please try again.");
            }}
          />

          {errorMessage && <p className="error-message">{errorMessage}</p>}

          <div className="body-2 flex justify-center">
            <p className="text-light-100">
              {type === "sign-in"
                ? "Don't have an account?"
                : "Already have an account?"}
            </p>
            <Link
              href={type === "sign-in" ? "/sign-up" : "/sign-in"}
              className="ml-1 font-medium text-brand"
            >
              {type === "sign-in" ? "Sign Up" : "Sign In"}
            </Link>
          </div>
        </form>
      </Form>

      {accountId && (
        <OTPModal email={form.getValues("email")} />
      )}
    </>
  );
};

export default AuthForm;
