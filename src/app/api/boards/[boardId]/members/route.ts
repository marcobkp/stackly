import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest, { params }: { params: Promise<{ boardId: string }> }) {
  const { boardId } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const userId = (session.user as any).id;

  const board = await prisma.board.findFirst({
    where: { id: boardId, ownerId: userId },
  });
  if (!board) return NextResponse.json({ error: "Not found or forbidden" }, { status: 403 });

  const { email, role = "MEMBER" } = await req.json();
  if (!email) return NextResponse.json({ error: "Email required" }, { status: 400 });

  const invitee = await prisma.user.findUnique({ where: { email } });
  if (!invitee) return NextResponse.json({ error: "No user found with that email" }, { status: 404 });

  if (invitee.id === userId) return NextResponse.json({ error: "You are already the owner" }, { status: 400 });

  const existing = await prisma.boardMember.findFirst({
    where: { boardId, userId: invitee.id },
  });
  if (existing) return NextResponse.json({ error: "User is already a member" }, { status: 400 });

  const member = await prisma.boardMember.create({
    data: { boardId, userId: invitee.id, role },
    include: { user: { select: { id: true, name: true, email: true, image: true } } },
  });

  return NextResponse.json(member, { status: 201 });
}
