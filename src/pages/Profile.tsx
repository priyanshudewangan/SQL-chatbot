import { Sidebar } from "@/components/Sidebar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Calendar, Mail, User as UserIcon } from "lucide-react";

const Profile = () => {
  return (
    <div className="flex min-h-screen w-full">
      <Sidebar />

      <main className="flex-1 md:ml-20 lg:ml-64">
        {/* Header */}
        <header className="glass border-b px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Profile</h1>
            <p className="text-sm text-muted-foreground">
              View and manage your profile
            </p>
          </div>
          <ThemeToggle />
        </header>

        {/* Content */}
        <div className="p-6 max-w-4xl mx-auto animate-fade-in">
          {/* Profile Card */}
          <div className="glass rounded-2xl p-8 shadow-glass">
            <div className="flex flex-col md:flex-row gap-8">
              {/* Avatar Section */}
              <div className="flex flex-col items-center gap-4">
                <Avatar className="w-32 h-32 border-4 border-primary shadow-glow">
                  <AvatarImage src="" />
                  <AvatarFallback className="text-3xl gradient-primary text-white">
                    PD
                  </AvatarFallback>
                </Avatar>
                <Button variant="outline" className="glass border-border/50">
                  Change Avatar
                </Button>
              </div>

              {/* Info Section */}
              <div className="flex-1 space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-1">Priyanshu Dewangan</h2>
                  <Badge className="gradient-primary text-white border-0">
                    Premium User
                  </Badge>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <UserIcon className="h-4 w-4" />
                    <span className="text-sm">@priyanshuDewangan</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <span className="text-sm">priyanshuDewangan@example.com</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm">Joined January 2024</span>
                  </div>
                </div>

                <Button className="gradient-primary text-white shadow-glow hover:opacity-90 transition-all duration-300">
                  Edit Profile
                </Button>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="glass rounded-xl p-6 shadow-glass text-center">
              <p className="text-3xl font-bold gradient-primary bg-clip-text text-transparent">
                127
              </p>
              <p className="text-sm text-muted-foreground mt-1">Queries Made</p>
            </div>
            <div className="glass rounded-xl p-6 shadow-glass text-center">
              <p className="text-3xl font-bold gradient-secondary bg-clip-text text-transparent">
                45
              </p>
              <p className="text-sm text-muted-foreground mt-1">Days Active</p>
            </div>
            <div className="glass rounded-xl p-6 shadow-glass text-center">
              <p className="text-3xl font-bold text-primary">
                98%
              </p>
              <p className="text-sm text-muted-foreground mt-1">Success Rate</p>
            </div>
          </div>

          {/* Activity Section */}
          <div className="glass rounded-2xl p-6 shadow-glass mt-6">
            <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {[
                "Generated SQL query for user analytics",
                "Exported query results to CSV",
                "Created new database connection",
                "Updated profile settings",
              ].map((activity, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/30 transition-colors"
                >
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <p className="text-sm">{activity}</p>
                  <span className="text-xs text-muted-foreground ml-auto">
                    {idx + 1}h ago
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;
