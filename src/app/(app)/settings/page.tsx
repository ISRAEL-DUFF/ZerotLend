import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Settings</CardTitle>
        <CardDescription>Manage your profile, API keys, and preferences.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center gap-4 text-center h-96">
            <div className="rounded-full border bg-secondary p-4">
                <Settings className="h-12 w-12 text-muted-foreground"/>
            </div>
            <h3 className="text-xl font-semibold">Under Construction</h3>
            <p className="text-muted-foreground">The settings page will be available here soon.</p>
        </div>
      </CardContent>
    </Card>
  );
}
