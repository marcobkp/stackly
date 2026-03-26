import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { updateCardSchema } from "@/lib/validations/card";

async function getCardWithAccess(cardId: string, userId: string) {
  return prisma.card.findFirst({
    where: {
      id: cardId,
      column: {
        board: {
          OR: [{ ownerId: userId }, { members: { some: { userId } } }],
        },
      },
    },
    include: { column: { include: { board: true } } },
  });
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ cardId: string }> }) {
  const { cardId } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const userId = (session.user as any).id;
  const cardAccess = await getCardWithAccess(cardId, userId);
  if (!cardAccess) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const card = await prisma.card.findUnique({
    where: { id: cardId },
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
  });

  return NextResponse.json(card);
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ cardId: string }> }) {
  const { cardId } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const userId = (session.user as any).id;
  const cardAccess = await getCardWithAccess(cardId, userId);
  if (!cardAccess) return NextResponse.json({ error: "Not found" }, { status: 404 });

  try {
    const body = await req.json();
    const data = updateCardSchema.parse(body);

    const updateData: any = { ...data };
    if (data.dueDate !== undefined) {
      updateData.dueDate = data.dueDate ? new Date(data.dueDate) : null;
    }

    const card = await prisma.card.update({ where: { id: cardId }, data: updateData });
    return NextResponse.json(card);
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ cardId: string }> }) {
  const { cardId } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const userId = (session.user as any).id;
  const cardAccess = await getCardWithAccess(cardId, userId);
  if (!cardAccess) return NextResponse.json({ error: "Not found" }, { status: 404 });

  await prisma.card.delete({ where: { id: cardId } });
  return new NextResponse(null, { status: 204 });
}
