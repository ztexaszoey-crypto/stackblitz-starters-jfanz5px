import { Home, BookOpen, Gamepad2, User, MessageSquare } from "lucide-react";
import { Link, useLocation } from "wouter";

const menuItems = [
  { title: "Home", url: "/", icon: Home, testId: "nav-home" },
  { title: "Learn", url: "/learn", icon: BookOpen, testId: "nav-learn" },
  { title: "Games", url: "/games", icon: Gamepad2, testId: "nav-games" },
  { title: "Chat", url: "/chat", icon: MessageSquare, testId: "nav-chat" },
  { title: "Profile", url: "/profile", icon: User, testId: "nav-profile" },
];

export function BottomNav() {
  const [location] = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t md:hidden z-50">
      <div className="flex items-center justify-around h-16">
        {menuItems.map((item) => {
          const isActive = location === item.url;
          const Icon = item.icon;
          
          return (
            <Link key={item.title} href={item.url}>
              <button
                className={`flex flex-col items-center justify-center w-16 h-full gap-1 transition-colors ${
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                data-testid={item.testId}
              >
                <Icon className={`w-5 h-5 ${isActive ? "fill-current" : ""}`} />
                <span className="text-xs font-medium">{item.title}</span>
              </button>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
