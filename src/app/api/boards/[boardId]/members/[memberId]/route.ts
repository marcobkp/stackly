import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ boardId: string; memberId: string }> }
) {
  const { boardId, memberId } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const userId = (session.user as any).id;

  const board = await prisma.board.findFirst({ where: { id: boardId, ownerId: userId } });
  if (!board) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  await prisma.boardMember.delete({ where: { id: memberId } });
  return new NextResponse(null, { status: 204 });
}
