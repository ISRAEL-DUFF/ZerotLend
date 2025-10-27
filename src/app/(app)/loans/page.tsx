import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Wallet } from "lucide-react";

export default function LoansPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Loans</CardTitle>
        <CardDescription>Manage your individual loan positions in detail.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center gap-4 text-center h-96">
            <div className="rounded-full border bg-secondary p-4">
                <Wallet className="h-12 w-12 text-muted-foreground"/>
            </div>
            <h3 className="text-xl font-semibold">Under Construction</h3>
            <p className="text-muted-foreground">A detailed view of your loan positions will be available here soon.</p>
        </div>
      </CardContent>
    </Card>
  );
}
