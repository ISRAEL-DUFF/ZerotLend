"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { useTheme } from "next-themes"

export default function SettingsPage() {
  const { setTheme } = useTheme()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your profile, API keys, and preferences.</p>
      </div>
      <Tabs defaultValue="theme" className="w-full">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="api-keys">API Keys</TabsTrigger>
          <TabsTrigger value="webhooks">Webhooks</TabsTrigger>
          <TabsTrigger value="addresses">Addresses</TabsTrigger>
          <TabsTrigger value="theme">Theme</TabsTrigger>
          <TabsTrigger value="advanced">Advanced</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle>Profile</CardTitle>
              <CardDescription>This is how others will see you on the site.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Profile settings coming soon.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="api-keys">
           <Card>
            <CardHeader>
              <CardTitle>API Keys</CardTitle>
              <CardDescription>Manage your API keys for programmatic access.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">API key management coming soon.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="webhooks">
           <Card>
            <CardHeader>
              <CardTitle>Webhooks</CardTitle>
              <CardDescription>Configure webhooks for real-time notifications.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Webhook configuration coming soon.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="addresses">
           <Card>
            <CardHeader>
              <CardTitle>Saved Addresses</CardTitle>
              <CardDescription>Manage your frequently used addresses.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Address management coming soon.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="theme">
          <Card>
            <CardHeader>
              <CardTitle>Theme</CardTitle>
              <CardDescription>Select the theme for the dashboard.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="space-y-1">
                  <h3 className="font-medium text-sm">Appearance</h3>
                  <p className="text-sm text-muted-foreground">Customize the look and feel of the interface.</p>
              </div>
              <div className="flex items-center space-x-2">
                  <Button variant="outline" onClick={() => setTheme("light")}>
                      Light
                  </Button>
                  <Button variant="outline" onClick={() => setTheme("dark")}>
                      Dark
                  </Button>
                  <Button variant="outline" onClick={() => setTheme("system")}>
                      System
                  </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="advanced">
           <Card>
            <CardHeader>
              <CardTitle>Advanced</CardTitle>
              <CardDescription>Manage advanced settings and developer tools.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Advanced settings and developer tools coming soon.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
