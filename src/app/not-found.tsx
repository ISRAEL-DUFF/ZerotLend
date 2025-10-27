import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { SearchX } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md text-center">
            <CardHeader>
                <div className="mx-auto mb-4 rounded-full border bg-secondary p-4">
                    <SearchX className="h-16 w-16 text-muted-foreground" />
                </div>
                <CardTitle className="text-3xl font-bold">404 - Page Not Found</CardTitle>
                <CardDescription className="text-lg">
                    Oops! The page you are looking for doesn't exist.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="mb-6 text-muted-foreground">
                    It might have been moved or deleted. Let's get you back on track.
                </p>
                <Button asChild>
                    <Link href="/dashboard">Go to Dashboard</Link>
                </Button>
            </CardContent>
        </Card>
    </div>
  );
}
