import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ boardId: string }> }) {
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
  if (!access) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { columns } = await req.json();

  await Promise.all(
    columns.map(({ id, order }: { id: string; order: number }) =>
      prisma.column.update({ where: { id }, data: { order } })
    )
  );

  return NextResponse.json({ success: true });
}
