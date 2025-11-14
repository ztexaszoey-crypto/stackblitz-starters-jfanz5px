import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Lock, CheckCircle2, Circle, PlayCircle } from "lucide-react";
import { Link } from "wouter";

interface Subject {
  id: string;
  name: string;
  description: string;
  grade: number;
}

interface Unit {
  id: string;
  title: string;
  description: string;
  order: number;
  progress?: number;
  unlocked: boolean;
}

export default function LearnPage() {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);

  const { data: subjects, isLoading: subjectsLoading } = useQuery<Subject[]>({
    queryKey: ["/api/subjects"],
  });

  const { data: units, isLoading: unitsLoading } = useQuery<Unit[]>({
    queryKey: ["/api/units", selectedSubject],
    enabled: !!selectedSubject,
  });

  if (subjectsLoading) {
    return (
      <div className="space-y-6 pb-20 md:pb-6">
        <Skeleton className="h-32 w-full" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-48" />
          ))}
        </div>
      </div>
    );
  }

  if (!subjects || subjects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4 pb-20 md:pb-6">
        <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center">
          <BookOpen className="w-10 h-10 text-muted-foreground" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold">No Subjects Available</h2>
          <p className="text-muted-foreground max-w-md">
            Subjects and curriculum content will be available soon. Check back later!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-20 md:pb-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Your Learning Path</h1>
        <p className="text-muted-foreground">
          Master skills step by step to unlock new content
        </p>
      </div>

      {/* Subject Selection */}
      {!selectedSubject ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((subject) => (
            <Card
              key={subject.id}
              className="hover-elevate cursor-pointer"
              onClick={() => setSelectedSubject(subject.id)}
              data-testid={`card-subject-${subject.id}`}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle>{subject.name}</CardTitle>
                    <CardDescription className="mt-1">{subject.description}</CardDescription>
                  </div>
                  <Badge variant="outline">Grade {subject.grade}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <Button className="w-full" data-testid={`button-select-subject-${subject.id}`}>
                  Start Learning
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <>
          {/* Back Button */}
          <Button
            variant="ghost"
            onClick={() => setSelectedSubject(null)}
            data-testid="button-back-to-subjects"
          >
            ← Back to Subjects
          </Button>

          {/* Units List */}
          {unitsLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-32" />
              ))}
            </div>
          ) : units && units.length > 0 ? (
            <div className="space-y-6">
              {units.map((unit, index) => (
                <UnitCard key={unit.id} unit={unit} index={index} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">
                  No units available for this subject yet.
                </p>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  );
}

function UnitCard({ unit, index }: { unit: Unit; index: number }) {
  const progress = unit.progress || 0;
  const isLocked = !unit.unlocked;

  return (
    <Card className={isLocked ? "opacity-60" : "hover-elevate"}>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline">Unit {unit.order}</Badge>
              {isLocked && <Lock className="w-4 h-4 text-muted-foreground" />}
            </div>
            <CardTitle className="text-xl">{unit.title}</CardTitle>
            <CardDescription className="mt-1">{unit.description}</CardDescription>
          </div>
          <div className="text-right">
            <div className="font-accent text-3xl font-bold text-primary">
              {Math.round(progress)}%
            </div>
            <div className="text-xs text-muted-foreground">Complete</div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Progress value={progress} className="h-2" data-testid={`progress-unit-${unit.id}`} />
          {isLocked && (
            <p className="text-sm text-muted-foreground">
              Complete 85% of the previous unit to unlock
            </p>
          )}
        </div>

        {/* Skill Nodes Preview */}
        <div className="flex items-center gap-2 flex-wrap">
          {[1, 2, 3].map((skillNum) => (
            <SkillNode
              key={skillNum}
              status={
                isLocked
                  ? "locked"
                  : skillNum === 1
                  ? "unlocked"
                  : "locked"
              }
            />
          ))}
          <span className="text-sm text-muted-foreground">+more skills</span>
        </div>

        <Link href={`/learn/unit/${unit.id}`}>
          <Button
            className="w-full"
            disabled={isLocked}
            data-testid={`button-start-unit-${unit.id}`}
          >
            {isLocked ? (
              <>
                <Lock className="w-4 h-4 mr-2" />
                Locked
              </>
            ) : progress > 0 ? (
              <>
                <PlayCircle className="w-4 h-4 mr-2" />
                Continue
              </>
            ) : (
              "Start Unit"
            )}
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}

function SkillNode({ status }: { status: "locked" | "unlocked" | "completed" }) {
  const icons = {
    locked: <Lock className="w-3 h-3" />,
    unlocked: <Circle className="w-3 h-3 fill-primary" />,
    completed: <CheckCircle2 className="w-3 h-3 fill-success text-success" />,
  };

  const colors = {
    locked: "border-muted bg-muted/20",
    unlocked: "border-primary bg-primary/10",
    completed: "border-gold bg-gold/10",
  };

  return (
    <div
      className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${colors[status]}`}
    >
      {icons[status]}
    </div>
  );
}

function BookOpen({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  );
}
