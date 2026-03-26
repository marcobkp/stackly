import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createColumnSchema } from "@/lib/validations/column";

export async function POST(req: NextRequest, { params }: { params: Promise<{ boardId: string }> }) {
  const { boardId } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const userId = (session.user as any).id;

  const access = await prisma.board.findFirst({
    where: {
      id: boardId,
      OR: [{ ownerId: userId }, { members: { some: { userId, role: { in: ["ADMIN", "MEMBER"] } } } }],
    },
  });
  if (!access) return NextResponse.json({ error: "Not found" }, { status: 404 });

  try {
    const body = await req.json();
    const { title, order } = createColumnSchema.parse({ ...body, boardId });

    const maxOrder = order ?? (await prisma.column.count({ where: { boardId } })) + 1;

    const column = await prisma.column.create({
      data: { title, order: maxOrder, boardId },
    });

    return NextResponse.json(column, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}
