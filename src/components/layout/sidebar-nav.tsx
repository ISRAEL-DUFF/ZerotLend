"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Wallet,
  ArrowRightLeft,
  ShieldAlert,
  Settings,
  Book,
  HeartPulse,
  Bot,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const menuItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/offers", label: "Offers", icon: ArrowRightLeft },
  { href: "/loans", label: "My Loans", icon: Wallet },
  { href: "/keepers", label: "Keepers", icon: Bot },
  { href: "/risk", label: "Risk", icon: ShieldAlert },
];

export function SidebarNav({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const pathname = usePathname();

  return (
    <div className={className} {...props}>
      <SidebarHeader className="border-b">
        <div className="flex w-full items-center justify-between p-2">
            <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7 text-primary">
                    <path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path>
                </svg>
                <span className="font-bold text-lg">ZeroTrust</span>
            </div>
            <div className="hidden group-data-[collapsible=icon]:block">
              <SidebarTrigger />
            </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} passHref>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  asChild
                  tooltip={item.label}
                >
                  <>
                    <item.icon />
                    <span>{item.label}</span>
                  </>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="border-t p-2">
        <SidebarMenu>
            <SidebarMenuItem>
              <Link href="/settings" passHref>
                <SidebarMenuButton
                  isActive={pathname === "/settings"}
                  asChild
                  tooltip="Settings"
                >
                  <>
                    <Settings />
                    <span>Settings</span>
                  </>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
             <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  tooltip="Documentation"
                  variant="outline"
                >
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    <Book />
                    <span>Docs</span>
                  </a>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </div>
  );
}
