/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Activity, Mail } from "lucide-react";
import Form from "@/components/Common/Form/Form";
import NInput from "@/components/Common/Form/NInput";
import { FieldValues } from "react-hook-form";
import NPassword from "@/components/Common/Form/NPassword";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLoginMutation } from "@/redux/api/authApi";
import { useAppDispatch } from "@/redux/hooks";
import { setUser } from "@/redux/features/authSlice";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Cookies from "js-cookie";

export const loginValidationSchema = z.object({
  email: z
    .string({ message: "Email address is required" })
    .min(1, { message: "Email address is required" })
    .email({ message: "Please enter a valid email address" }),
  password: z
    .string({ message: "Password is required" })
    .min(1, { message: "Password is required" })
    .min(6, { message: "Password must be at least 6 characters" }),
});

export default function LoginPage() {
  const [login, { isLoading }] = useLoginMutation();
  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleSubmit = async (data: FieldValues) => {
    const toastId = toast.loading("Logging in...");
    const result = await login(data);
    if (result?.data) {
      toast.success((result?.data as any).message, { id: toastId });
      Cookies.set("accessToken", (result?.data as any)?.data?.accessToken);
      const token = (result?.data as any)?.data?.accessToken;
      const user = {
        token: token,
        user: {
          id: (result?.data as any)?.data?.id,
          name: (result?.data as any)?.data?.name,
          email: (result?.data as any)?.data?.email,
          role: (result?.data as any)?.data?.role,
        },
      };
      dispatch(setUser(user));
      router.push("/");
    } else {
      toast.error((result?.error as any)?.data?.message || "Login failed", {
        id: toastId,
      });
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-[#F4F6F8] font-sans antialiased text-[#111827]">
      {/* Left Side - Brand & Visual Hero */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#128C84] relative overflow-hidden flex-col justify-between p-12 text-white">
        {/* Background Decorative Patterns */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white/5 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-black/10 blur-3xl pointer-events-none" />

        {/* Top Brand Logo */}
        <div className="flex items-center gap-2.5 z-10">
          <div className="bg-white text-[#128C84] p-2 rounded-lg shadow-sm">
            <Activity className="h-6 w-6 stroke-[2.5]" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-white">
            doctor<span className="font-semibold text-teal-100">tracker</span>
          </span>
        </div>

        {/* Hero Content & Dashboard Highlights */}
        <div className="my-auto z-10 max-w-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-teal-100 text-xs font-medium mb-6 backdrop-blur-sm border border-white/10">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Healthcare Administration Portal
          </div>
          <h1 className="text-4xl xl:text-5xl font-bold tracking-tight leading-tight mb-4">
            Streamline your practice and patient management.
          </h1>
          <p className="text-teal-50 text-base leading-relaxed mb-8">
            Access real-time analytics, manage doctor assignments, and track
            patient conditions effortlessly through a single unified dashboard.
          </p>

          {/* Quick Metrics Card Overlay */}
          <div className="grid grid-cols-2 gap-4 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/15">
            <div className="p-3 bg-white/10 rounded-lg">
              <p className="text-xs text-teal-100 font-medium">
                Total Active Patients
              </p>
              <p className="text-2xl font-bold mt-1 text-white">1,284</p>
              <span className="text-[11px] text-emerald-300 font-medium">
                +12.5% this month
              </span>
            </div>
            <div className="p-3 bg-white/10 rounded-lg">
              <p className="text-xs text-teal-100 font-medium">
                Active Doctors
              </p>
              <p className="text-2xl font-bold mt-1 text-white">24</p>
              <span className="text-[11px] text-emerald-300 font-medium">
                +2 new this month
              </span>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="z-10 text-xs text-teal-100/70">
          © {new Date().getFullYear()} Doctor Tracker. Secure Medical Portal.
        </div>
      </div>

      {/* Right Side - Login Form with React Hook Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-16">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile Logo Display */}
          <div className="flex items-center gap-2 lg:hidden mb-6">
            <div className="bg-[#128C84] text-white p-2 rounded-lg">
              <Activity className="h-6 w-6 stroke-[2.5]" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-[#111827]">
              doctor<span className="text-[#128C84]">tracker</span>
            </span>
          </div>

          {/* Form Header */}
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight text-[#111827]">
              Welcome back
            </h2>
            <p className="text-sm text-[#6B7280]">
              Enter your credentials to access the administrative workspace.
            </p>
          </div>

          {/* Form */}
          <Form
            onSubmit={handleSubmit}
            resolver={zodResolver(loginValidationSchema)}
          >
            {/* Email Field */}
            <NInput
              name="email"
              label="Email Address"
              placeholder="admin@doctortracker.com"
              type="email"
              icon={Mail}
            />

            {/* Password Field */}
            <NPassword
              name="password"
              label="Password"
              placeholder="••••••••"
            />
            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              aria-busy={isLoading}
              className="w-full cursor-pointer flex items-center justify-center gap-2 py-2.5 px-4 bg-[#128C84] hover:bg-[#0E6F69] text-white text-sm font-medium rounded-lg shadow-sm hover:shadow transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#128C84] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Sign into Dashboard
            </button>
          </Form>
        </div>
      </div>
    </div>
  );
}
