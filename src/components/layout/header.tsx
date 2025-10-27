import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { UserNav } from "@/components/layout/user-nav";
import { NetworkSwitcher } from "./network-switcher";
import { Bell } from "lucide-react";
import { ConnectButton } from "../wallet/connect-button";

export function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <SidebarTrigger className="md:hidden" />
      <div className="flex-1">
        {/* Placeholder for breadcrumbs or page title */}
      </div>
      <NetworkSwitcher />
      <Button variant="ghost" size="icon" aria-label="Notifications" className="rounded-full">
        <Bell className="h-5 w-5" />
      </Button>
      <ConnectButton />
    </header>
  );
}
