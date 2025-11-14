import { Home, BookOpen, Gamepad2, User, MessageSquare, LogOut } from "lucide-react";
import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/contexts/AuthContext";
import { Flame } from "lucide-react";

const menuItems = [
  { title: "Home", url: "/", icon: Home, testId: "nav-home" },
  { title: "Learn", url: "/learn", icon: BookOpen, testId: "nav-learn" },
  { title: "Games", url: "/games", icon: Gamepad2, testId: "nav-games" },
  { title: "Chat", url: "/chat", icon: MessageSquare, testId: "nav-chat" },
  { title: "Profile", url: "/profile", icon: User, testId: "nav-profile" },
];

export function AppSidebar() {
  const [location] = useLocation();
  const { userData, signOut } = useAuth();

  if (!userData) return null;

  const xpToNextLevel = 100;
  const currentLevelXP = userData.xp % xpToNextLevel;
  const xpProgress = (currentLevelXP / xpToNextLevel) * 100;

  return (
    <Sidebar>
      <SidebarHeader className="p-4 border-b">
        <div className="flex items-center gap-3">
          <Avatar className="w-12 h-12">
            <AvatarImage src={userData.avatar || undefined} />
            <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
              {userData.name.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="font-semibold truncate" data-testid="text-user-name">{userData.name}</p>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <span className="font-accent font-bold text-primary">Level {userData.level}</span>
            </div>
          </div>
        </div>
        <div className="mt-3 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">XP Progress</span>
            <span className="font-accent font-semibold text-primary">
              {currentLevelXP}/{xpToNextLevel}
            </span>
          </div>
          <Progress value={xpProgress} className="h-2" data-testid="progress-xp" />
          {userData.currentStreak > 0 && (
            <div className="flex items-center gap-2 text-sm bg-streak/10 rounded-md px-2 py-1">
              <Flame className="w-4 h-4 text-streak" />
              <span className="font-accent font-semibold text-streak" data-testid="text-streak">
                {userData.currentStreak} day streak
              </span>
            </div>
          )}
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location === item.url}
                    data-testid={item.testId}
                  >
                    <Link href={item.url}>
                      <item.icon className="w-5 h-5" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup className="mt-auto">
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={() => signOut()} data-testid="button-signout">
                  <LogOut className="w-5 h-5" />
                  <span>Sign Out</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
