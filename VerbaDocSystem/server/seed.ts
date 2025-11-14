import { storage } from "./storage";

async function seed() {
  console.log("Starting seed...");

  try {
    // Create Algebra 1 subject
    const algebra1 = await storage.createSubject({
      name: "Algebra 1",
      description: "Master fundamental algebraic concepts and problem-solving skills",
      grade: 8,
      order: 1,
    });

    console.log("Created subject: Algebra 1");

    // Unit 1: Foundations
    const unit1 = await storage.createUnit({
      subjectId: algebra1.id,
      title: "Foundations",
      description: "Build a strong foundation with numbers, operations, and basic expressions",
      order: 1,
      unlockRequirement: 0,
    });

    // Unit 2: Solving Equations
    const unit2 = await storage.createUnit({
      subjectId: algebra1.id,
      title: "Solving Equations",
      description: "Learn to solve linear equations and apply them to real-world problems",
      order: 2,
      unlockRequirement: 0.85,
    });

    // Unit 3: Inequalities
    const unit3 = await storage.createUnit({
      subjectId: algebra1.id,
      title: "Inequalities",
      description: "Understand and solve inequalities, including compound inequalities",
      order: 3,
      unlockRequirement: 0.85,
    });

    // Unit 4: Graphing
    const unit4 = await storage.createUnit({
      subjectId: algebra1.id,
      title: "Graphing",
      description: "Visualize relationships with coordinate planes and linear graphs",
      order: 4,
      unlockRequirement: 0.85,
    });

    // Unit 5: Systems of Equations
    const unit5 = await storage.createUnit({
      subjectId: algebra1.id,
      title: "Systems of Equations",
      description: "Solve systems using substitution, elimination, and graphing",
      order: 5,
      unlockRequirement: 0.85,
    });

    // Unit 6: Exponents
    const unit6 = await storage.createUnit({
      subjectId: algebra1.id,
      title: "Exponents",
      description: "Master the rules of exponents and scientific notation",
      order: 6,
      unlockRequirement: 0.85,
    });

    // Unit 7: Quadratics
    const unit7 = await storage.createUnit({
      subjectId: algebra1.id,
      title: "Quadratics",
      description: "Explore quadratic functions, factoring, and the quadratic formula",
      order: 7,
      unlockRequirement: 0.85,
    });

    // Unit 8: Data Analysis
    const unit8 = await storage.createUnit({
      subjectId: algebra1.id,
      title: "Data Analysis",
      description: "Analyze data using statistics and probability",
      order: 8,
      unlockRequirement: 0.85,
    });

    // Unit 9: Real-world Applications
    const unit9 = await storage.createUnit({
      subjectId: algebra1.id,
      title: "Real-world Applications",
      description: "Apply algebraic concepts to solve practical problems",
      order: 9,
      unlockRequirement: 0.85,
    });

    console.log("Created 9 units");

    // Create lessons for Unit 1: Foundations
    const lesson1 = await storage.createLesson({
      unitId: unit1.id,
      title: "Order of Operations",
      description: "Learn PEMDAS and evaluate expressions correctly",
      order: 1,
    });

    const lesson2 = await storage.createLesson({
      unitId: unit1.id,
      title: "Variables and Expressions",
      description: "Understand variables and how to write algebraic expressions",
      order: 2,
    });

    const lesson3 = await storage.createLesson({
      unitId: unit1.id,
      title: "Combining Like Terms",
      description: "Simplify expressions by combining similar terms",
      order: 3,
    });

    console.log("Created 3 lessons for Unit 1");

    // Create skills for Lesson 1: Order of Operations
    const skill1 = await storage.createSkill({
      lessonId: lesson1.id,
      name: "PEMDAS Basics",
      objective: "Apply the order of operations to evaluate numerical expressions",
      difficulty: "easy",
      order: 1,
      unlockRequirement: 0,
    });

    const skill2 = await storage.createSkill({
      lessonId: lesson1.id,
      name: "Nested Expressions",
      objective: "Evaluate expressions with multiple levels of parentheses",
      difficulty: "medium",
      order: 2,
      unlockRequirement: 0.80,
    });

    console.log("Created 2 skills for Lesson 1");

    // Create activities for Skill 1: PEMDAS Basics
    await storage.createActivity({
      skillId: skill1.id,
      type: "multiple_choice",
      question: "Evaluate: 2 + 3 × 4",
      options: JSON.stringify(["14", "20", "24", "10"]),
      correctAnswer: "14",
      explanation: "According to PEMDAS, we multiply first: 3 × 4 = 12, then add: 2 + 12 = 14",
      xpValue: 5,
      order: 1,
    });

    await storage.createActivity({
      skillId: skill1.id,
      type: "multiple_choice",
      question: "Evaluate: (8 + 2) ÷ 5",
      options: JSON.stringify(["2", "6", "10", "1.6"]),
      correctAnswer: "2",
      explanation: "Parentheses first: 8 + 2 = 10, then divide: 10 ÷ 5 = 2",
      xpValue: 5,
      order: 2,
    });

    await storage.createActivity({
      skillId: skill1.id,
      type: "true_false",
      question: "True or False: In the expression 6 - 2 + 3, you should subtract before adding.",
      options: JSON.stringify(["True", "False"]),
      correctAnswer: "False",
      explanation: "Addition and subtraction have equal priority, so we work left to right: 6 - 2 = 4, then 4 + 3 = 7",
      xpValue: 5,
      order: 3,
    });

    console.log("Created 3 activities for Skill 1");

    // Create activities for Skill 2: Nested Expressions
    await storage.createActivity({
      skillId: skill2.id,
      type: "multiple_choice",
      question: "Evaluate: 3 × (2 + (4 - 1))",
      options: JSON.stringify(["15", "9", "21", "12"]),
      correctAnswer: "15",
      explanation: "Start with innermost parentheses: 4 - 1 = 3, then: 2 + 3 = 5, finally: 3 × 5 = 15",
      xpValue: 5,
      order: 1,
    });

    await storage.createActivity({
      skillId: skill2.id,
      type: "multiple_choice",
      question: "Evaluate: ((8 - 3) × 2) + 6",
      options: JSON.stringify(["16", "10", "22", "7"]),
      correctAnswer: "16",
      explanation: "Innermost: 8 - 3 = 5, then: 5 × 2 = 10, finally: 10 + 6 = 16",
      xpValue: 5,
      order: 2,
    });

    console.log("Created 2 activities for Skill 2");

    // Create a general chat room
    await storage.createChatRoom({
      name: "Algebra 1 - General Discussion",
      unitId: null,
      lessonId: null,
      pinnedMessage: "Welcome to the Algebra 1 discussion! Ask questions, share insights, and help each other learn. Remember to be respectful and give hints rather than direct answers.",
    });

    await storage.createChatRoom({
      name: "Unit 1: Foundations",
      unitId: unit1.id,
      lessonId: null,
      pinnedMessage: "Discuss topics from Unit 1: Foundations. Share tips for mastering order of operations, variables, and expressions!",
    });

    console.log("Created chat rooms");
    console.log("Seed completed successfully!");
  } catch (error) {
    console.error("Seed error:", error);
    throw error;
  }
}

seed()
  .then(() => {
    console.log("Done!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
  });
