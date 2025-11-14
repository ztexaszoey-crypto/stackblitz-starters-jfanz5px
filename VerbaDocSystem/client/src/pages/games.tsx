import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trophy, Zap, Target, Clock } from "lucide-react";

const games = [
  {
    id: "quick-quiz",
    title: "Quick Quiz",
    description: "Answer 10 questions as fast as you can",
    icon: Zap,
    xpReward: 50,
    timeLimit: "2 min",
    difficulty: "Easy",
  },
  {
    id: "speed-challenge",
    title: "Speed Challenge",
    description: "Race against the clock with rapid-fire questions",
    icon: Clock,
    xpReward: 100,
    timeLimit: "5 min",
    difficulty: "Medium",
  },
  {
    id: "mastery-test",
    title: "Mastery Test",
    description: "Prove your skills with advanced problems",
    icon: Target,
    xpReward: 200,
    timeLimit: "10 min",
    difficulty: "Hard",
  },
];

export default function GamesPage() {
  return (
    <div className="space-y-6 pb-20 md:pb-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Practice Games</h1>
        <p className="text-muted-foreground">
          Challenge yourself and earn bonus XP with fun learning games
        </p>
      </div>

      {/* Leaderboard Teaser */}
      <Card className="bg-gradient-to-br from-gold/20 via-gold/10 to-transparent border-gold/30">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center">
              <Trophy className="w-6 h-6 text-gold" />
            </div>
            <div>
              <CardTitle>Leaderboard</CardTitle>
              <CardDescription>See how you rank against other learners</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground text-center py-4">
            Leaderboard coming soon! Start practicing to be ready.
          </p>
        </CardContent>
      </Card>

      {/* Games Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((game) => {
          const Icon = game.icon;
          return (
            <Card key={game.id} className="hover-elevate">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <Badge variant="outline" className="font-accent">
                    +{game.xpReward} XP
                  </Badge>
                </div>
                <CardTitle>{game.title}</CardTitle>
                <CardDescription>{game.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{game.timeLimit}</span>
                  </div>
                  <Badge
                    variant={
                      game.difficulty === "Easy"
                        ? "default"
                        : game.difficulty === "Medium"
                        ? "secondary"
                        : "outline"
                    }
                  >
                    {game.difficulty}
                  </Badge>
                </div>
                <Button className="w-full" data-testid={`button-start-game-${game.id}`}>
                  Start Game
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Coming Soon */}
      <Card className="border-dashed">
        <CardContent className="py-12 text-center space-y-2">
          <h3 className="text-lg font-semibold">More Games Coming Soon</h3>
          <p className="text-sm text-muted-foreground">
            We're working on exciting new game modes to make learning even more fun!
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
