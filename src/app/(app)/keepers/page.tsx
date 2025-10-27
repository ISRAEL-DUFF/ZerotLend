import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Bot } from "lucide-react";

export default function KeepersPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Keeper Console</CardTitle>
        <CardDescription>Monitor and execute liquidation tasks.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center gap-4 text-center h-96">
            <div className="rounded-full border bg-secondary p-4">
                <Bot className="h-12 w-12 text-muted-foreground"/>
            </div>
            <h3 className="text-xl font-semibold">Under Construction</h3>
            <p className="text-muted-foreground">The Keeper console for managing liquidations will be available here soon.</p>
        </div>
      </CardContent>
    </Card>
  );
}
