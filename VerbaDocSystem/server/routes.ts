import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { auth as firebaseAuth } from "./firebase-admin";
import {
  insertUserSchema,
  insertSubjectSchema,
  insertUnitSchema,
  insertLessonSchema,
  insertSkillSchema,
  insertActivitySchema,
  insertProgressSchema,
  insertChatRoomSchema,
  insertMessageSchema,
  type User,
} from "@shared/schema";

declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}

// Middleware to verify Firebase token
async function authenticateUser(req: Request, res: Response, next: NextFunction) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const token = authHeader.split("Bearer ")[1];
    const decodedToken = await firebaseAuth.verifyIdToken(token);
    
    const user = await storage.getUserByFirebaseUid(decodedToken.uid);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("Auth error:", error);
    res.status(401).json({ error: "Unauthorized" });
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth routes
  app.post("/api/auth/register", async (req: Request, res: Response) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const token = authHeader.split("Bearer ")[1];
      const decodedToken = await firebaseAuth.verifyIdToken(token);

      const { name, role, grade } = req.body;
      
      const existingUser = await storage.getUserByFirebaseUid(decodedToken.uid);
      if (existingUser) {
        return res.json(existingUser);
      }

      const userData = insertUserSchema.parse({
        firebaseUid: decodedToken.uid,
        email: decodedToken.email!,
        name,
        role,
        grade: role === "student" ? grade : null,
      });

      const user = await storage.createUser(userData);
      res.json(user);
    } catch (error: any) {
      console.error("Registration error:", error);
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/auth/me", authenticateUser, async (req: Request, res: Response) => {
    res.json(req.user);
  });

  // Subjects routes
  app.get("/api/subjects", authenticateUser, async (req: Request, res: Response) => {
    try {
      const grade = req.query.grade ? parseInt(req.query.grade as string) : undefined;
      const subjects = await storage.getSubjects(grade);
      res.json(subjects);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/subjects", authenticateUser, async (req: Request, res: Response) => {
    try {
      const subjectData = insertSubjectSchema.parse(req.body);
      const subject = await storage.createSubject(subjectData);
      res.json(subject);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Units routes
  app.get("/api/units/:subjectId", authenticateUser, async (req: Request, res: Response) => {
    try {
      const units = await storage.getUnitsBySubject(req.params.subjectId);
      
      // Calculate progress and unlock status for each unit
      const unitsWithProgress = await Promise.all(
        units.map(async (unit) => {
          // Get all lessons and skills for this unit
          const lessons = await storage.getLessonsByUnit(unit.id);
          let totalSkills = 0;
          let masteredSkills = 0;

          for (const lesson of lessons) {
            const skills = await storage.getSkillsByLesson(lesson.id);
            totalSkills += skills.length;

            for (const skill of skills) {
              const progress = await storage.getSkillProgress(req.user!.id, skill.id);
              if (progress && progress.mastery === "mastered") {
                masteredSkills++;
              }
            }
          }

          const unitProgress = totalSkills > 0 ? (masteredSkills / totalSkills) * 100 : 0;

          // Check if unit is unlocked (first unit always unlocked, others need previous unit completion)
          let unlocked = unit.order === 1;
          if (unit.order > 1) {
            const previousUnit = units.find((u) => u.order === unit.order - 1);
            if (previousUnit) {
              const previousLessons = await storage.getLessonsByUnit(previousUnit.id);
              let prevTotalSkills = 0;
              let prevMasteredSkills = 0;

              for (const lesson of previousLessons) {
                const skills = await storage.getSkillsByLesson(lesson.id);
                prevTotalSkills += skills.length;

                for (const skill of skills) {
                  const progress = await storage.getSkillProgress(req.user!.id, skill.id);
                  if (progress && progress.mastery === "mastered") {
                    prevMasteredSkills++;
                  }
                }
              }

              const prevProgress = prevTotalSkills > 0 ? (prevMasteredSkills / prevTotalSkills) * 100 : 0;
              unlocked = prevProgress >= (previousUnit.unlockRequirement * 100);
            }
          }

          return {
            ...unit,
            progress: unitProgress,
            unlocked,
          };
        })
      );

      res.json(unitsWithProgress);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/units", authenticateUser, async (req: Request, res: Response) => {
    try {
      const unitData = insertUnitSchema.parse(req.body);
      const unit = await storage.createUnit(unitData);
      res.json(unit);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Lessons routes
  app.get("/api/lessons/:unitId", authenticateUser, async (req: Request, res: Response) => {
    try {
      const lessons = await storage.getLessonsByUnit(req.params.unitId);
      res.json(lessons);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/lessons", authenticateUser, async (req: Request, res: Response) => {
    try {
      const lessonData = insertLessonSchema.parse(req.body);
      const lesson = await storage.createLesson(lessonData);
      res.json(lesson);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Skills routes
  app.get("/api/skills/:lessonId", authenticateUser, async (req: Request, res: Response) => {
    try {
      const skills = await storage.getSkillsByLesson(req.params.lessonId);
      res.json(skills);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/skills", authenticateUser, async (req: Request, res: Response) => {
    try {
      const skillData = insertSkillSchema.parse(req.body);
      const skill = await storage.createSkill(skillData);
      res.json(skill);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Activities routes
  app.get("/api/activities/:skillId", authenticateUser, async (req: Request, res: Response) => {
    try {
      const activities = await storage.getActivitiesBySkill(req.params.skillId);
      res.json(activities);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/activities", authenticateUser, async (req: Request, res: Response) => {
    try {
      const activityData = insertActivitySchema.parse(req.body);
      const activity = await storage.createActivity(activityData);
      res.json(activity);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Submit activity answer
  app.post("/api/activities/:activityId/submit", authenticateUser, async (req: Request, res: Response) => {
    try {
      const activity = await storage.getActivity(req.params.activityId);
      if (!activity) {
        return res.status(404).json({ error: "Activity not found" });
      }

      const { answer } = req.body;
      const isCorrect = answer === activity.correctAnswer;
      const xpEarned = isCorrect ? activity.xpValue : 0;

      // Update user progress
      const skill = await storage.getSkill(activity.skillId);
      if (skill) {
        let progress = await storage.getSkillProgress(req.user!.id, skill.id);
        
        if (!progress) {
          progress = await storage.createProgress({
            userId: req.user!.id,
            skillId: skill.id,
            accuracy: isCorrect ? 100 : 0,
            attempts: 1,
            correctAttempts: isCorrect ? 1 : 0,
            mastery: isCorrect ? "in_progress" : "needs_practice",
            confidence: isCorrect ? 0.2 : 0,
          });
        } else {
          const newAttempts = progress.attempts + 1;
          const newCorrect = progress.correctAttempts + (isCorrect ? 1 : 0);
          const newAccuracy = (newCorrect / newAttempts) * 100;
          let newMastery = progress.mastery;
          
          if (newAccuracy >= 80) {
            newMastery = "mastered";
          } else if (newAccuracy >= 60) {
            newMastery = "in_progress";
          }

          await storage.updateProgress(progress.id, {
            accuracy: newAccuracy,
            attempts: newAttempts,
            correctAttempts: newCorrect,
            mastery: newMastery,
            confidence: newAccuracy / 100,
            lastCompleted: new Date(),
          });
        }

        // Update user XP
        if (isCorrect) {
          const newXP = req.user!.xp + xpEarned;
          const newLevel = Math.floor(newXP / 100) + 1;
          await storage.updateUser(req.user!.id, { xp: newXP, level: newLevel });
        }
      }

      res.json({
        correct: isCorrect,
        xpEarned,
        explanation: activity.explanation,
        correctAnswer: activity.correctAnswer,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Progress routes
  app.get("/api/progress", authenticateUser, async (req: Request, res: Response) => {
    try {
      const progress = await storage.getUserProgress(req.user!.id);
      res.json(progress);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Achievements routes
  app.get("/api/achievements", authenticateUser, async (req: Request, res: Response) => {
    try {
      const achievements = await storage.getAchievements();
      res.json(achievements);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/achievements/user", authenticateUser, async (req: Request, res: Response) => {
    try {
      const userAchievements = await storage.getUserAchievements(req.user!.id);
      res.json(userAchievements);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Streak update
  app.post("/api/streak/update", authenticateUser, async (req: Request, res: Response) => {
    try {
      const updatedUser = await storage.updateUserStreak(req.user!.id);
      res.json(updatedUser);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Chat routes
  app.get("/api/chat/rooms", authenticateUser, async (req: Request, res: Response) => {
    try {
      const rooms = await storage.getChatRooms();
      res.json(rooms);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/chat/rooms", authenticateUser, async (req: Request, res: Response) => {
    try {
      const roomData = insertChatRoomSchema.parse(req.body);
      const room = await storage.createChatRoom(roomData);
      res.json(room);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/chat/messages/:roomId", authenticateUser, async (req: Request, res: Response) => {
    try {
      const messages = await storage.getMessagesByRoom(req.params.roomId);
      
      // Enrich messages with user information
      const enrichedMessages = await Promise.all(
        messages.map(async (message) => {
          const user = await storage.getUser(message.userId);
          return {
            ...message,
            userName: user?.name || "Unknown",
            userAvatar: user?.avatar,
            userRole: user?.role || "student",
          };
        })
      );
      
      res.json(enrichedMessages);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/chat/messages", authenticateUser, async (req: Request, res: Response) => {
    try {
      const messageData = insertMessageSchema.parse({
        ...req.body,
        userId: req.user!.id,
      });
      
      const message = await storage.createMessage(messageData);
      
      // Award XP for posting
      const newXP = req.user!.xp + 5;
      const newLevel = Math.floor(newXP / 100) + 1;
      await storage.updateUser(req.user!.id, { xp: newXP, level: newLevel });

      res.json(message);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/chat/messages/:messageId/helpful", authenticateUser, async (req: Request, res: Response) => {
    try {
      if (req.user!.role !== "teacher") {
        return res.status(403).json({ error: "Only teachers can mark messages as helpful" });
      }

      const message = await storage.updateMessage(req.params.messageId, { isHelpful: true });
      
      // Award bonus XP to message author
      if (message) {
        const author = await storage.getUser(message.userId);
        if (author) {
          const newXP = author.xp + 10;
          const newLevel = Math.floor(newXP / 100) + 1;
          await storage.updateUser(author.id, { xp: newXP, level: newLevel });
        }
      }

      res.json(message);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
