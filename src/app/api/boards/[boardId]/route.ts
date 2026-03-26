import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { updateBoardSchema } from "@/lib/validations/board";

async function checkBoardAccess(boardId: string, userId: string) {
  return prisma.board.findFirst({
    where: {
      id: boardId,
      OR: [{ ownerId: userId }, { members: { some: { userId } } }],
    },
  });
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ boardId: string }> }) {
  const { boardId } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const userId = (session.user as any).id;
  const board = await checkBoardAccess(boardId, userId);
  if (!board) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const fullBoard = await prisma.board.findUnique({
    where: { id: boardId },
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

  return NextResponse.json(fullBoard);
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ boardId: string }> }) {
  const { boardId } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const userId = (session.user as any).id;
  const board = await checkBoardAccess(boardId, userId);
  if (!board) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (board.ownerId !== userId) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  try {
    const body = await req.json();
    const data = updateBoardSchema.parse(body);
    const updated = await prisma.board.update({ where: { id: boardId }, data });
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ boardId: string }> }) {
  const { boardId } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const userId = (session.user as any).id;
  const board = await checkBoardAccess(boardId, userId);
  if (!board) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (board.ownerId !== userId) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  await prisma.board.delete({ where: { id: boardId } });
  return new NextResponse(null, { status: 204 });
}
