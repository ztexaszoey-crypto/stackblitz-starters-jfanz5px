import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/contexts/AuthContext";
import { Trophy, Flame, Target, Award, TrendingUp, Settings } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const sampleAchievements = [
  { id: "first-login", name: "Welcome!", description: "Signed up for VerbaDoc", icon: "🎉", unlocked: true },
  { id: "first-skill", name: "First Steps", description: "Complete your first skill", icon: "🎯", unlocked: false },
  { id: "week-streak", name: "Week Warrior", description: "Maintain a 7-day streak", icon: "🔥", unlocked: false },
  { id: "level-5", name: "Rising Star", description: "Reach Level 5", icon: "⭐", unlocked: false },
  { id: "perfect-score", name: "Perfectionist", description: "Get 100% on a quiz", icon: "💯", unlocked: false },
  { id: "social", name: "Helpful Friend", description: "Get 10 helpful marks in chat", icon: "💬", unlocked: false },
];

export default function ProfilePage() {
  const { userData } = useAuth();

  if (!userData) return null;

  const xpToNextLevel = 100;
  const currentLevelXP = userData.xp % xpToNextLevel;
  const xpProgress = (currentLevelXP / xpToNextLevel) * 100;

  return (
    <div className="space-y-6 pb-20 md:pb-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl md:text-4xl font-bold">Profile</h1>
        <ThemeToggle />
      </div>

      {/* Profile Hero Card */}
      <Card className="bg-gradient-to-br from-primary/20 via-primary/10 to-transparent border-primary/20">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <div className="relative">
              <Avatar className="w-32 h-32 border-4 border-background shadow-lg">
                <AvatarImage src={userData.avatar || undefined} />
                <AvatarFallback className="bg-primary text-primary-foreground text-4xl font-bold">
                  {userData.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center border-4 border-background font-accent font-bold text-lg">
                {userData.level}
              </div>
            </div>
            <div className="flex-1 text-center md:text-left space-y-3">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold" data-testid="text-profile-name">
                  {userData.name}
                </h2>
                <div className="flex items-center gap-2 justify-center md:justify-start mt-1">
                  <Badge variant="outline" className="capitalize">
                    {userData.role}
                  </Badge>
                  {userData.grade && (
                    <Badge variant="secondary">Grade {userData.grade}</Badge>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-6 justify-center md:justify-start text-sm">
                <div>
                  <div className="text-muted-foreground">Email</div>
                  <div className="font-medium" data-testid="text-profile-email">{userData.email}</div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Level {userData.level} Progress</span>
                  <span className="font-accent font-semibold text-primary">
                    {currentLevelXP}/{xpToNextLevel} XP
                  </span>
                </div>
                <Progress value={xpProgress} className="h-3" data-testid="progress-profile-level" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total XP</CardTitle>
              <Trophy className="w-4 h-4 text-gold" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="font-accent text-3xl font-bold text-foreground" data-testid="text-profile-xp">
              {userData.xp.toLocaleString()}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">Current Streak</CardTitle>
              <Flame className="w-4 h-4 text-streak" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="font-accent text-3xl font-bold text-foreground" data-testid="text-profile-streak">
              {userData.currentStreak}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Best: {userData.longestStreak}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">Skills Mastered</CardTitle>
              <Target className="w-4 h-4 text-success" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="font-accent text-3xl font-bold text-foreground">0</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">Achievements</CardTitle>
              <Award className="w-4 h-4 text-chart-3" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="font-accent text-3xl font-bold text-foreground">
              {sampleAchievements.filter(a => a.unlocked).length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              of {sampleAchievements.length}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Achievements Gallery */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Achievements</CardTitle>
              <CardDescription>Unlock badges by completing challenges</CardDescription>
            </div>
            <TrendingUp className="w-5 h-5 text-muted-foreground" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {sampleAchievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`flex flex-col items-center text-center space-y-2 p-4 rounded-lg border ${
                  achievement.unlocked
                    ? "bg-card hover-elevate cursor-pointer"
                    : "bg-muted/30 opacity-40"
                }`}
                data-testid={`achievement-${achievement.id}`}
              >
                <div className="text-4xl">{achievement.icon}</div>
                <div>
                  <div className="font-semibold text-sm">{achievement.name}</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {achievement.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Subject Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Learning Progress</CardTitle>
          <CardDescription>Your progress across subjects</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h3 className="font-semibold">Algebra 1</h3>
                <p className="text-sm text-muted-foreground">Grade 8 Mathematics</p>
              </div>
              <div className="text-right">
                <div className="font-accent text-2xl font-bold text-primary">0%</div>
                <div className="text-xs text-muted-foreground">Complete</div>
              </div>
            </div>
            <div className="text-center py-8 text-sm text-muted-foreground border-2 border-dashed rounded-lg">
              Start learning to track your progress
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Dark Mode</div>
              <div className="text-sm text-muted-foreground">Toggle between light and dark themes</div>
            </div>
            <ThemeToggle />
          </div>
          <div className="pt-4 border-t">
            <Button variant="outline" className="w-full" data-testid="button-edit-profile">
              Edit Profile
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
