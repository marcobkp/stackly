import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create demo users
  const password = await bcrypt.hash("password123", 12);

  const alice = await prisma.user.upsert({
    where: { email: "alice@stackly.dev" },
    update: {},
    create: {
      name: "Alice Johnson",
      email: "alice@stackly.dev",
      password,
      image: "https://avatars.githubusercontent.com/u/1?v=4",
    },
  });

  const bob = await prisma.user.upsert({
    where: { email: "bob@stackly.dev" },
    update: {},
    create: {
      name: "Bob Smith",
      email: "bob@stackly.dev",
      password,
      image: "https://avatars.githubusercontent.com/u/2?v=4",
    },
  });

  // Create demo board
  const board = await prisma.board.create({
    data: {
      title: "Product Roadmap Q1",
      description: "Main product development board for Q1 2025",
      background: "#3B82F6",
      ownerId: alice.id,
      members: {
        create: [
          { userId: alice.id, role: "ADMIN" },
          { userId: bob.id, role: "MEMBER" },
        ],
      },
      labels: {
        create: [
          { name: "Bug", color: "#ef4444" },
          { name: "Feature", color: "#3b82f6" },
          { name: "Enhancement", color: "#8b5cf6" },
          { name: "Design", color: "#ec4899" },
          { name: "Backend", color: "#f59e0b" },
          { name: "Frontend", color: "#10b981" },
        ],
      },
    },
  });

  // Create columns
  const [backlog, todo, inProgress, review, done] = await Promise.all([
    prisma.column.create({ data: { title: "Backlog", order: 1, boardId: board.id } }),
    prisma.column.create({ data: { title: "To Do", order: 2, boardId: board.id } }),
    prisma.column.create({ data: { title: "In Progress", order: 3, boardId: board.id } }),
    prisma.column.create({ data: { title: "In Review", order: 4, boardId: board.id } }),
    prisma.column.create({ data: { title: "Done", order: 5, boardId: board.id } }),
  ]);

  // Create sample cards
  await prisma.card.createMany({
    data: [
      { title: "Research competitor products", order: 1, columnId: backlog.id, priority: "LOW" },
      { title: "Set up CI/CD pipeline", order: 2, columnId: backlog.id, priority: "MEDIUM" },
      { title: "Design onboarding flow", order: 3, columnId: backlog.id, priority: "HIGH" },
      { title: "Implement user authentication", order: 1, columnId: todo.id, priority: "HIGH", dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) },
      { title: "Create API documentation", order: 2, columnId: todo.id, priority: "MEDIUM" },
      { title: "Build drag & drop Kanban board", order: 1, columnId: inProgress.id, priority: "URGENT", description: "Implement full drag and drop support using dnd-kit" },
      { title: "Dashboard analytics page", order: 2, columnId: inProgress.id, priority: "HIGH" },
      { title: "Mobile responsive layout", order: 1, columnId: review.id, priority: "MEDIUM" },
      { title: "Dark mode support", order: 1, columnId: done.id, priority: "LOW" },
      { title: "Landing page redesign", order: 2, columnId: done.id, priority: "MEDIUM" },
    ],
  });

  console.log("✅ Seed complete!");
  console.log("📧 Demo login: alice@stackly.dev / password123");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
