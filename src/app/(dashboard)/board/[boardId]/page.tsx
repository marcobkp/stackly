import { notFound, redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { BoardView } from "./board-view";

interface BoardPageProps {
  params: Promise<{ boardId: string }>;
}

export async function generateMetadata({ params }: BoardPageProps) {
  const { boardId } = await params;
  const board = await prisma.board.findUnique({ where: { id: boardId }, select: { title: true } });
  return { title: board?.title ?? "Board" };
}

export default async function BoardPage({ params }: BoardPageProps) {
  const { boardId } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");

  const userId = (session.user as any).id;

  const board = await prisma.board.findFirst({
    where: {
      id: boardId,
      OR: [{ ownerId: userId }, { members: { some: { userId } } }],
    },
    include: {
      owner: { select: { id: true, name: true, email: true, image: true } },
      members: { include: { user: { select: { id: true, name: true, email: true, image: true } } } },
      labels: true,
      columns: {
        orderBy: { order: "asc" },
        include: {
          cards: {
            where: { archived: false },
            orderBy: { order: "asc" },
            include: {
              assignees: { select: { id: true, name: true, email: true, image: true } },
              labels: true,
              checklists: { include: { items: { orderBy: { order: "asc" } } } },
              comments: {
                include: { user: { select: { id: true, name: true, email: true, image: true } } },
                orderBy: { createdAt: "asc" },
              },
              attachments: true,
            },
          },
        },
      },
    },
  });

  if (!board) notFound();

  return <BoardView board={board as any} />;
}
