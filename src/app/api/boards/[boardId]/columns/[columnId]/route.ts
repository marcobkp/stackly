import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { updateColumnSchema } from "@/lib/validations/column";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ boardId: string; columnId: string }> }
) {
  const { boardId, columnId } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const userId = (session.user as any).id;

  const access = await prisma.board.findFirst({
    where: {
      id: boardId,
      OR: [{ ownerId: userId }, { members: { some: { userId, role: { in: ["ADMIN", "MEMBER"] } } } }],
    },
  });
  if (!access) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  try {
    const body = await req.json();
    const data = updateColumnSchema.parse(body);
    const column = await prisma.column.update({ where: { id: columnId }, data });
    return NextResponse.json(column);
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ boardId: string; columnId: string }> }
) {
  const { boardId, columnId } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const userId = (session.user as any).id;

  const access = await prisma.board.findFirst({
    where: {
      id: boardId,
      OR: [{ ownerId: userId }, { members: { some: { userId, role: { in: ["ADMIN", "MEMBER"] } } } }],
    },
  });
  if (!access) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  await prisma.column.delete({ where: { id: columnId } });
  return new NextResponse(null, { status: 204 });
}
