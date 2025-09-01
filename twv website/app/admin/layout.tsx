
"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Package, LayoutDashboard, Settings, Globe } from "lucide-react";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isActive = (path: string) => pathname.startsWith(path) && (pathname === path || pathname.startsWith(path + '/'));


  return (
    <SidebarProvider>
      <Sidebar side="left" collapsible="icon">
        <SidebarHeader>
           <div className="flex items-center justify-between">
             <Logo className="h-10 w-auto" />
             <SidebarTrigger />
           </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                href="/admin"
                asChild
                isActive={pathname === "/admin"}
                tooltip={{ children: "Dashboard" }}
              >
                <a href="/admin">
                  <LayoutDashboard />
                  <span>Dashboard</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                href="/admin/packages"
                asChild
                isActive={isActive("/admin/packages")}
                tooltip={{ children: "Packages" }}
              >
                <a href="/admin/packages">
                  <Package />
                  <span>Tour Packages</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                href="/admin/settings"
                asChild
                isActive={isActive("/admin/settings")}
                tooltip={{ children: "Settings" }}
              >
                <a href="/admin/settings">
                  <Settings />
                  <span>Settings</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}
