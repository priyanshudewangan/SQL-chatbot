import { Sidebar } from "@/components/Sidebar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Save } from "lucide-react";

const Settings = () => {
  const { toast } = useToast();

  const handleSave = () => {
    toast({
      title: "Settings saved",
      description: "Your preferences have been updated",
    });
  };

  return (
    <div className="flex min-h-screen w-full">
      <Sidebar />

      <main className="flex-1 md:ml-20 lg:ml-64">
        {/* Header */}
        <header className="glass border-b px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Settings</h1>
            <p className="text-sm text-muted-foreground">
              Manage your account and preferences
            </p>
          </div>
          <ThemeToggle />
        </header>

        {/* Content */}
        <div className="p-6 max-w-4xl mx-auto space-y-8 animate-fade-in">
          {/* Profile Section */}
          <section className="glass rounded-2xl p-6 shadow-glass">
            <h2 className="text-lg font-semibold mb-4">Profile Information</h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  defaultValue="johndoe"
                  className="glass border-border/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  defaultValue="john@example.com"
                  className="glass border-border/50"
                />
              </div>
            </div>
          </section>

          <Separator />

          {/* Theme Section */}
          <section className="glass rounded-2xl p-6 shadow-glass">
            <h2 className="text-lg font-semibold mb-4">Appearance</h2>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Theme</p>
                <p className="text-sm text-muted-foreground">
                  Choose your preferred theme
                </p>
              </div>
              <ThemeToggle />
            </div>
          </section>

          <Separator />

          {/* Chat Preferences */}
          <section className="glass rounded-2xl p-6 shadow-glass">
            <h2 className="text-lg font-semibold mb-4">Chat Preferences</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Show Timestamps</p>
                  <p className="text-sm text-muted-foreground">
                    Display message timestamps
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Auto-clear Chat</p>
                  <p className="text-sm text-muted-foreground">
                    Clear chat history on logout
                  </p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Show SQL Queries</p>
                  <p className="text-sm text-muted-foreground">
                    Display generated SQL in responses
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </section>

          <Separator />

          {/* About Section */}
          <section className="glass rounded-2xl p-6 shadow-glass">
            <h2 className="text-lg font-semibold mb-4">About</h2>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>SQL Chatbot v1.0.0</p>
              <p>AI-powered database query assistant</p>
              <Button variant="link" className="p-0 h-auto text-primary">
                View Documentation
              </Button>
            </div>
          </section>

          {/* Save Button */}
          <div className="flex justify-end">
            <Button
              onClick={handleSave}
              className="gradient-primary text-white shadow-glow hover:opacity-90 transition-all duration-300"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Settings;
