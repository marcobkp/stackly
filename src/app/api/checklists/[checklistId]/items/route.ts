import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest, { params }: { params: Promise<{ checklistId: string }> }) {
  const { checklistId } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { text } = await req.json();
  if (!text?.trim()) return NextResponse.json({ error: "Text required" }, { status: 400 });

  const count = await prisma.checklistItem.count({ where: { checklistId } });

  const item = await prisma.checklistItem.create({
    data: { text: text.trim(), checklistId, order: count },
  });

  return NextResponse.json(item, { status: 201 });
}
