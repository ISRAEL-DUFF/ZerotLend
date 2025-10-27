
"use client";

import * as React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Bell, Check, ShieldAlert, BadgeCent, CheckCircle } from "lucide-react";
import { notifications as allNotifications, type Notification } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from 'date-fns';

const notificationIcons = {
    repayment: <CheckCircle className="text-green-500" />,
    liquidation: <ShieldAlert className="text-red-500" />,
    health: <ShieldAlert className="text-yellow-500" />,
    confirmation: <BadgeCent className="text-blue-500" />,
}

export function NotificationsDropdown() {
    const [notifications, setNotifications] = React.useState<Notification[]>(allNotifications);

    const unreadCount = notifications.filter(n => !n.read).length;

    const markAsRead = (id: string) => {
        setNotifications(
            notifications.map(n => n.id === id ? { ...n, read: true } : n)
        );
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Notifications" className="relative rounded-full">
                    <Bell className="h-5 w-5" />
                    {unreadCount > 0 && (
                        <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 justify-center p-0">{unreadCount}</Badge>
                    )}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {notifications.map(notification => (
                     <DropdownMenuItem key={notification.id} onSelect={() => markAsRead(notification.id)} className={cn("flex items-start gap-3 p-3", !notification.read && "bg-accent/50")}>
                        <div className="mt-1">
                            {notificationIcons[notification.type]}
                        </div>
                        <div className="flex-1 space-y-1">
                            <p className="text-sm font-medium">{notification.title}</p>
                            <p className="text-xs text-muted-foreground">{notification.description}</p>
                            <p className="text-xs text-muted-foreground/70">{formatDistanceToNow(new Date(notification.timestamp), { addSuffix: true })}</p>
                        </div>
                        {!notification.read && <div className="h-2 w-2 rounded-full bg-primary mt-1" />}
                     </DropdownMenuItem>
                ))}
                {notifications.length === 0 && (
                    <p className="py-4 text-center text-sm text-muted-foreground">No new notifications</p>
                )}
                 <DropdownMenuSeparator />
                 <DropdownMenuItem className="justify-center">
                    Mark all as read
                 </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
