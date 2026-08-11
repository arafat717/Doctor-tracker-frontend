"use client";

import React from "react";
import Link from "next/link";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import {
  Activity,
  LayoutDashboard,
  Stethoscope,
  Users,
  User,
} from "lucide-react";
import { NavMain } from "./nav-main";
import { NavUser } from "./nav-user";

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
      // {
      //   title: "Profile",
      //   url: "/profile",
      //   icon: User,
      // }
    ],
  },
};

interface AppSidebarProps {
  role: string;
}

export default function AppSidebar({ role, ...props }: AppSidebarProps) {
  const sidebarData =
    data[role?.toLowerCase() as keyof typeof data] || data.admin;

  return (
    <Sidebar
      collapsible="icon"
      className="w-64 bg-white border-r border-[#E5E7EB]"
      {...props}
    >
      {/* Sidebar Brand Header */}
      <SidebarHeader className="p-4 mb-5 border-b border-[#F1F5F9]">
        <Link href="/" className="flex items-center gap-2.5 px-2">
          <div className="bg-[#128C84] text-white p-2 rounded-lg shrink-0">
            <Activity className="h-5 w-5 stroke-[2.5]" />
          </div>
          <span className="text-xl font-bold tracking-tight text-[#111827] group-data-[collapsible=icon]:hidden">
            doctor<span className="text-[#128C84]">tracker</span>
          </span>
        </Link>
      </SidebarHeader>

      {/* Navigation Main Content */}
      <SidebarContent className="px-2 py-4">
        <NavMain items={sidebarData?.navMain} />
      </SidebarContent>

      {/* Sidebar Footer for User Settings */}
      <SidebarFooter className="p-2 border-t border-[#F1F5F9]">
        <NavUser />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
