import robotLogo from "@/assets/robot.png";
import { NavLink } from "@/components/NavLink";
import { Home, Settings, User, LogOut, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";

export const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  const navItems = [
    { to: "/chat", icon: Home, label: "Chat" },
    { to: "/settings", icon: Settings, label: "Settings" },
    { to: "/profile", icon: User, label: "Profile" },
  ];

  return (
    <>
      {/* Mobile Toggle */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-50 md:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 h-screen glass border-r transition-all duration-300 z-40",
          isOpen ? "w-64" : "w-0 md:w-20",
          !isOpen && "md:block hidden"
        )}
      >
        <div className="flex flex-col h-full p-4">
          {/* Logo */}
          <div className="mb-8 mt-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-glow overflow-hidden">
                <img
                  src={"/robot.png"}
                  alt="SQL Chatbot Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              {isOpen && (
                <div className="animate-fade-in">
                  <h1 className="font-bold text-lg">SQL Chatbot</h1>
                  <p className="text-xs text-muted-foreground">AI-Powered Queries</p>
                </div>
              )}
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                  "hover:bg-sidebar-accent text-sidebar-foreground"
                )}
                activeClassName="bg-gradient-primary text-white shadow-glow"
              >
                <item.icon className="h-5 w-5 flex-shrink-0" />
                {isOpen && <span className="animate-fade-in">{item.label}</span>}
              </NavLink>
            ))}
          </nav>

          {/* Logout */}
          <NavLink
            to="/login"
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
              "hover:bg-destructive/10 text-destructive"
            )}
          >
            <LogOut className="h-5 w-5 flex-shrink-0" />
            {isOpen && <span className="animate-fade-in">Logout</span>}
          </NavLink>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};
