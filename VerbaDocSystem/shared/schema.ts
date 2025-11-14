import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, jsonb, real } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table
export const users = pgTable("users", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()`),
  firebaseUid: varchar("firebase_uid", { length: 255 }).notNull().unique(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  avatar: text("avatar"),
  role: text("role", { enum: ["student", "teacher", "parent"] }).notNull().default("student"),
  grade: integer("grade"),
  xp: integer("xp").notNull().default(0),
  level: integer("level").notNull().default(1),
  currentStreak: integer("current_streak").notNull().default(0),
  longestStreak: integer("longest_streak").notNull().default(0),
  lastLoginDate: timestamp("last_login_date"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const usersRelations = relations(users, ({ many }) => ({
  progress: many(progress),
  achievements: many(userAchievements),
  messages: many(messages),
}));

// Subjects table
export const subjects = pgTable("subjects", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  grade: integer("grade").notNull(),
  order: integer("order").notNull(),
});

export const subjectsRelations = relations(subjects, ({ many }) => ({
  units: many(units),
}));

// Units table
export const units = pgTable("units", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()`),
  subjectId: varchar("subject_id", { length: 255 }).notNull().references(() => subjects.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description"),
  order: integer("order").notNull(),
  unlockRequirement: real("unlock_requirement").notNull().default(0.85),
});

export const unitsRelations = relations(units, ({ one, many }) => ({
  subject: one(subjects, {
    fields: [units.subjectId],
    references: [subjects.id],
  }),
  lessons: many(lessons),
  chatRooms: many(chatRooms),
}));

// Lessons table
export const lessons = pgTable("lessons", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()`),
  unitId: varchar("unit_id", { length: 255 }).notNull().references(() => units.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description"),
  order: integer("order").notNull(),
});

export const lessonsRelations = relations(lessons, ({ one, many }) => ({
  unit: one(units, {
    fields: [lessons.unitId],
    references: [units.id],
  }),
  skills: many(skills),
  chatRooms: many(chatRooms),
}));

// Skills table
export const skills = pgTable("skills", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()`),
  lessonId: varchar("lesson_id", { length: 255 }).notNull().references(() => lessons.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  objective: text("objective"),
  difficulty: text("difficulty", { enum: ["easy", "medium", "hard"] }).notNull().default("medium"),
  order: integer("order").notNull(),
  unlockRequirement: real("unlock_requirement").notNull().default(0.80),
});

export const skillsRelations = relations(skills, ({ one, many }) => ({
  lesson: one(lessons, {
    fields: [skills.lessonId],
    references: [lessons.id],
  }),
  activities: many(activities),
  progress: many(progress),
}));

// Activities table
export const activities = pgTable("activities", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()`),
  skillId: varchar("skill_id", { length: 255 }).notNull().references(() => skills.id, { onDelete: "cascade" }),
  type: text("type", { enum: ["multiple_choice", "true_false", "flashcard", "matching"] }).notNull(),
  question: text("question").notNull(),
  options: jsonb("options"),
  correctAnswer: text("correct_answer").notNull(),
  explanation: text("explanation"),
  xpValue: integer("xp_value").notNull().default(5),
  order: integer("order").notNull(),
});

export const activitiesRelations = relations(activities, ({ one }) => ({
  skill: one(skills, {
    fields: [activities.skillId],
    references: [skills.id],
  }),
}));

// Progress table
export const progress = pgTable("progress", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id", { length: 255 }).notNull().references(() => users.id, { onDelete: "cascade" }),
  skillId: varchar("skill_id", { length: 255 }).notNull().references(() => skills.id, { onDelete: "cascade" }),
  accuracy: real("accuracy").notNull().default(0),
  attempts: integer("attempts").notNull().default(0),
  correctAttempts: integer("correct_attempts").notNull().default(0),
  lastCompleted: timestamp("last_completed"),
  mastery: text("mastery", { enum: ["needs_practice", "in_progress", "mastered"] }).notNull().default("needs_practice"),
  confidence: real("confidence").notNull().default(0),
});

export const progressRelations = relations(progress, ({ one }) => ({
  user: one(users, {
    fields: [progress.userId],
    references: [users.id],
  }),
  skill: one(skills, {
    fields: [progress.skillId],
    references: [skills.id],
  }),
}));

// Achievements table
export const achievements = pgTable("achievements", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  description: text("description").notNull(),
  criteria: text("criteria").notNull(),
  xpReward: integer("xp_reward").notNull().default(0),
  icon: text("icon"),
});

// UserAchievements table
export const userAchievements = pgTable("user_achievements", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id", { length: 255 }).notNull().references(() => users.id, { onDelete: "cascade" }),
  achievementId: varchar("achievement_id", { length: 255 }).notNull().references(() => achievements.id, { onDelete: "cascade" }),
  unlockedAt: timestamp("unlocked_at").notNull().defaultNow(),
});

export const userAchievementsRelations = relations(userAchievements, ({ one }) => ({
  user: one(users, {
    fields: [userAchievements.userId],
    references: [users.id],
  }),
  achievement: one(achievements, {
    fields: [userAchievements.achievementId],
    references: [achievements.id],
  }),
}));

// ChatRooms table
export const chatRooms = pgTable("chat_rooms", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  unitId: varchar("unit_id", { length: 255 }).references(() => units.id, { onDelete: "cascade" }),
  lessonId: varchar("lesson_id", { length: 255 }).references(() => lessons.id, { onDelete: "cascade" }),
  pinnedMessage: text("pinned_message"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const chatRoomsRelations = relations(chatRooms, ({ one, many }) => ({
  unit: one(units, {
    fields: [chatRooms.unitId],
    references: [units.id],
  }),
  lesson: one(lessons, {
    fields: [chatRooms.lessonId],
    references: [lessons.id],
  }),
  messages: many(messages),
}));

// Messages table
export const messages = pgTable("messages", {
  id: varchar("id", { length: 255 }).primaryKey().default(sql`gen_random_uuid()`),
  roomId: varchar("room_id", { length: 255 }).notNull().references(() => chatRooms.id, { onDelete: "cascade" }),
  userId: varchar("user_id", { length: 255 }).notNull().references(() => users.id, { onDelete: "cascade" }),
  content: text("content").notNull(),
  parentMessageId: varchar("parent_message_id", { length: 255 }).references(() => messages.id, { onDelete: "cascade" }),
  likes: integer("likes").notNull().default(0),
  isHelpful: boolean("is_helpful").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const messagesRelations = relations(messages, ({ one, many }) => ({
  room: one(chatRooms, {
    fields: [messages.roomId],
    references: [chatRooms.id],
  }),
  user: one(users, {
    fields: [messages.userId],
    references: [users.id],
  }),
  parentMessage: one(messages, {
    fields: [messages.parentMessageId],
    references: [messages.id],
  }),
  replies: many(messages),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
}).extend({
  firebaseUid: z.string().min(1),
  email: z.string().email(),
  name: z.string().min(1),
  role: z.enum(["student", "teacher", "parent"]),
});

export const insertSubjectSchema = createInsertSchema(subjects).omit({ id: true });
export const insertUnitSchema = createInsertSchema(units).omit({ id: true });
export const insertLessonSchema = createInsertSchema(lessons).omit({ id: true });
export const insertSkillSchema = createInsertSchema(skills).omit({ id: true });
export const insertActivitySchema = createInsertSchema(activities).omit({ id: true });
export const insertProgressSchema = createInsertSchema(progress).omit({ id: true });
export const insertAchievementSchema = createInsertSchema(achievements).omit({ id: true });
export const insertUserAchievementSchema = createInsertSchema(userAchievements).omit({ id: true, unlockedAt: true });
export const insertChatRoomSchema = createInsertSchema(chatRooms).omit({ id: true, createdAt: true });
export const insertMessageSchema = createInsertSchema(messages).omit({ id: true, createdAt: true });

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertSubject = z.infer<typeof insertSubjectSchema>;
export type Subject = typeof subjects.$inferSelect;

export type InsertUnit = z.infer<typeof insertUnitSchema>;
export type Unit = typeof units.$inferSelect;

export type InsertLesson = z.infer<typeof insertLessonSchema>;
export type Lesson = typeof lessons.$inferSelect;

export type InsertSkill = z.infer<typeof insertSkillSchema>;
export type Skill = typeof skills.$inferSelect;

export type InsertActivity = z.infer<typeof insertActivitySchema>;
export type Activity = typeof activities.$inferSelect;

export type InsertProgress = z.infer<typeof insertProgressSchema>;
export type Progress = typeof progress.$inferSelect;

export type InsertAchievement = z.infer<typeof insertAchievementSchema>;
export type Achievement = typeof achievements.$inferSelect;

export type InsertUserAchievement = z.infer<typeof insertUserAchievementSchema>;
export type UserAchievement = typeof userAchievements.$inferSelect;

export type InsertChatRoom = z.infer<typeof insertChatRoomSchema>;
export type ChatRoom = typeof chatRooms.$inferSelect;

export type InsertMessage = z.infer<typeof insertMessageSchema>;
export type Message = typeof messages.$inferSelect;
