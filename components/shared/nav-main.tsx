"use client";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { ChevronRight, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavMain({
  items,
}: {
  items: {
    title: string;
    url: string;
    icon?: LucideIcon;
    isActive?: boolean;
    items?: {
      title: string;
      icon?: LucideIcon;
      url: string;
    }[];
  }[];
}) {
  const pathname = usePathname();

  return (
    <SidebarGroup>
      <SidebarMenu className="space-y-1.5">
        {items?.map((item) => {
          const isSubItemActive = item.items?.some(
            (sub) => pathname === sub.url,
          );
          const isActive =
            item.isActive || pathname === item.url || isSubItemActive;

          if (item.items && item.items.length > 0) {
            return (
              <Collapsible
                key={item.title}
                asChild
                defaultOpen={isActive}
                className="group/collapsible"
              >
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    {/* Increased height to h-11 and adjusted padding */}
                    <SidebarMenuButton
                      tooltip={item.title}
                      className={`w-full h-11 transition-colors duration-150 rounded-lg px-3.5 flex items-center font-medium ${
                        isActive
                          ? "bg-[#128C84] text-white hover:bg-[#0E6F69] hover:text-white"
                          : "text-[#374151] hover:bg-[#F4F6F8] hover:text-[#128C84]"
                      }`}
                    >
                      {item.icon && (
                        <item.icon className="mr-3 h-5 w-5 shrink-0" />
                      )}
                      <span className="text-sm font-medium">{item.title}</span>
                      <ChevronRight className="ml-auto h-4 w-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub className="ml-4 border-l border-[#E5E7EB] pl-2 mt-1 space-y-1">
                      {item.items.map((subItem) => {
                        const isChildActive = pathname === subItem.url;
                        return (
                          <SidebarMenuSubItem key={subItem.title}>
                            <SidebarMenuSubButton asChild>
                              <Link
                                href={subItem.url}
                                className={`flex items-center gap-2 h-9 rounded-md px-3 text-xs font-medium transition-colors ${
                                  isChildActive
                                    ? "bg-[#128C84]/10 text-[#128C84] font-semibold"
                                    : "text-[#6B7280] hover:bg-[#F4F6F8] hover:text-[#111827]"
                                }`}
                              >
                                {subItem.icon && (
                                  <subItem.icon className="h-4 w-4 shrink-0" />
                                )}
                                <span>{subItem.title}</span>
                              </Link>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        );
                      })}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
            );
          }

          // Simple Link with increased height (h-11)
          return (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                tooltip={item.title}
                className={`w-full h-11 transition-colors duration-150 rounded-lg px-3.5 flex items-center font-medium ${
                  isActive
                    ? "bg-[#128C84] text-white hover:bg-[#0E6F69] hover:text-white"
                    : "text-[#374151] hover:bg-[#F4F6F8] hover:text-[#128C84]"
                }`}
              >
                <Link href={item.url} className="flex items-center">
                  {item.icon && <item.icon className="mr-3 h-5 w-5 shrink-0" />}
                  <span className="text-sm font-medium">{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
