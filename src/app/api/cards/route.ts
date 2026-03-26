import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createCardSchema } from "@/lib/validations/card";

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const userId = (session.user as any).id;

  try {
    const body = await req.json();
    const { title, columnId } = createCardSchema.parse(body);

    const column = await prisma.column.findFirst({
      where: {
        id: columnId,
        board: {
          OR: [{ ownerId: userId }, { members: { some: { userId, role: { in: ["ADMIN", "MEMBER"] } } } }],
        },
      },
      include: { board: true },
    });
    if (!column) return NextResponse.json({ error: "Not found" }, { status: 404 });

    const cardCount = await prisma.card.count({ where: { columnId } });

    const card = await prisma.card.create({
      data: { title, columnId, order: cardCount + 1 },
      include: {
        assignees: { select: { id: true, name: true, email: true, image: true } },
        labels: true,
        checklists: { include: { items: true } },
        comments: { include: { user: { select: { id: true, name: true, email: true, image: true } } } },
        attachments: true,
      },
    });

    await prisma.activity.create({
      data: {
        type: "card.created",
        payload: { cardTitle: title, columnTitle: column.title },
        userId,
        boardId: column.boardId,
        cardId: card.id,
      },
    });

    return NextResponse.json(card, { status: 201 });
  } catch (error: any) {
    if (error.name === "ZodError") {
      return NextResponse.json({ error: error.errors[0].message }, { status: 400 });
    }
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
