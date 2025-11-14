import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { Flame, Trophy, Target, BookOpen, Award, TrendingUp } from "lucide-react";
import { Link } from "wouter";

export default function HomePage() {
  const { userData } = useAuth();

  if (!userData) return null;

  const xpToNextLevel = 100;
  const currentLevelXP = userData.xp % xpToNextLevel;
  const xpProgress = (currentLevelXP / xpToNextLevel) * 100;

  return (
    <div className="space-y-6 pb-20 md:pb-6">
      {/* Hero Card */}
      <Card className="bg-gradient-to-br from-primary/20 via-primary/10 to-transparent border-primary/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl md:text-3xl">Welcome back, {userData.name.split(" ")[0]}!</CardTitle>
              <CardDescription className="text-base mt-1">
                Keep up the great work. You're on a roll!
              </CardDescription>
            </div>
            {userData.currentStreak > 0 && (
              <div className="flex flex-col items-center gap-1 bg-streak/10 rounded-lg p-3">
                <Flame className="w-8 h-8 text-streak animate-pulse-glow" />
                <span className="font-accent font-bold text-2xl text-streak" data-testid="text-home-streak">
                  {userData.currentStreak}
                </span>
                <span className="text-xs text-muted-foreground">day streak</span>
              </div>
            )}
          </div>
        </CardHeader>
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
            <div className="font-accent text-2xl font-bold text-foreground" data-testid="text-total-xp">
              {userData.xp.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Level {userData.level}</p>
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
            <div className="font-accent text-2xl font-bold text-foreground" data-testid="text-current-streak">
              {userData.currentStreak}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Best: {userData.longestStreak} days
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
            <div className="font-accent text-2xl font-bold text-foreground" data-testid="text-skills-mastered">
              0
            </div>
            <p className="text-xs text-muted-foreground mt-1">Keep practicing!</p>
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
            <div className="font-accent text-2xl font-bold text-foreground" data-testid="text-achievements">
              0
            </div>
            <p className="text-xs text-muted-foreground mt-1">Earn your first!</p>
          </CardContent>
        </Card>
      </div>

      {/* XP Progress Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Level Progress</CardTitle>
              <CardDescription>
                {xpToNextLevel - currentLevelXP} XP until Level {userData.level + 1}
              </CardDescription>
            </div>
            <Badge variant="outline" className="font-accent text-lg px-3 py-1">
              Level {userData.level}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Current XP</span>
              <span className="font-accent font-semibold text-primary">
                {currentLevelXP}/{xpToNextLevel}
              </span>
            </div>
            <Progress value={xpProgress} className="h-3" data-testid="progress-level" />
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <TrendingUp className="w-4 h-4 text-success" />
            <span>Complete lessons to earn XP and level up!</span>
          </div>
        </CardContent>
      </Card>

      {/* Continue Learning Card */}
      <Card className="hover-elevate cursor-pointer">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            Continue Learning
          </CardTitle>
          <CardDescription>Pick up where you left off</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h3 className="font-semibold">Algebra 1</h3>
              <p className="text-sm text-muted-foreground">Unit 1: Foundations</p>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium text-muted-foreground">Progress</div>
              <div className="font-accent text-xl font-bold text-primary">0%</div>
            </div>
          </div>
          <Link href="/learn">
            <Button className="w-full" data-testid="button-start-learning">
              Start Learning
            </Button>
          </Link>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="hover-elevate">
          <CardHeader>
            <CardTitle className="text-lg">Practice Games</CardTitle>
            <CardDescription>Challenge yourself with fun quizzes</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/games">
              <Button variant="outline" className="w-full" data-testid="button-practice-games">
                <Gamepad2 className="w-4 h-4 mr-2" />
                Play Games
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardHeader>
            <CardTitle className="text-lg">Join Discussion</CardTitle>
            <CardDescription>Connect with other learners</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/chat">
              <Button variant="outline" className="w-full" data-testid="button-join-chat">
                <MessageSquare className="w-4 h-4 mr-2" />
                Open Chat
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function MessageSquare({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  );
}

function Gamepad2({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}
