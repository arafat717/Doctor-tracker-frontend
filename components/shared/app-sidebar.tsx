"use client";

import logo from "../../public/images/color.png";
import Link from "next/link";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { LayoutDashboard, Stethoscope, Users, LogOut } from "lucide-react";
import { NavMain } from "./nav-main";
import { useRouter } from "next/navigation";
import Image from "next/image";

const data = {
  admin: {
    navMain: [
      {
        title: "Overview",
        url: "/",
        icon: LayoutDashboard,
      },
      {
        title: "Doctors",
        url: "/doctors",
        icon: Stethoscope,
      },
      {
        title: "Patients",
        url: "/patients",
        icon: Users,
      },
    ],
  },
};

interface AppSidebarProps {
  role: string;
}

export default function AppSidebar({ role, ...props }: AppSidebarProps) {
  const router = useRouter();
  const sidebarData =
    data[role?.toLowerCase() as keyof typeof data] || data.admin;

  const handleLogout = () => {
    document.cookie =
      "accessToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    router.push("/login");
    router.refresh();
  };

  return (
    <Sidebar
      collapsible="icon"
      className="w-64 bg-white border-r border-[#E5E7EB]"
      {...props}
    >
      {/* Sidebar Brand Header */}
      <SidebarHeader className="px-0 py-4 mb-5 border-b border-[#F1F5F9]">
        <Link href="/" className="flex flex-col items-center px-2">
          <Image
            src={logo}
            width={1000}
            height={1000}
            alt="logo image"
            className="w-30 h-22"
          ></Image>
          <span className="text-2xl font-bold tracking-tight text-[#111827] group-data-[collapsible=icon]:hidden">
            doctor<span className="text-[#128C84]">tracker</span>
          </span>
        </Link>
      </SidebarHeader>

      {/* Navigation Main Content */}
      <SidebarContent className="py-5">
        <NavMain items={sidebarData?.navMain} />
      </SidebarContent>

      <button
        onClick={handleLogout}
        className="
        cursor-pointer
    group flex w-full items-center gap-2.5 mb-5
    rounded-xl border border-red-100
    bg-red-50 px-3 py-2.5
    text-sm font-semibold text-red-600
    transition-all duration-200
    hover:border-red-200
    hover:bg-red-500
    hover:text-white
    hover:shadow-md hover:shadow-red-100
    active:scale-[0.98]
    group-data-[collapsible=icon]:justify-center
  "
      >
        <LogOut
          className="
      h-4 w-4 shrink-0
      transition-transform duration-200
      group-hover:translate-x-0.5
    "
        />

        <span className="group-data-[collapsible=icon]:hidden">Log out</span>
      </button>

      <SidebarRail />
    </Sidebar>
  );
}
