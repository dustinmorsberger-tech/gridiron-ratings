import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
export async function GET(_request: NextRequest, { params }: { params: { id: string } }) {
  const game = await prisma.game.findUnique({ where: { id: params.id }, include: { ratings: { orderBy: { createdAt: "desc" } }, _count: { select: { ratings: true } } } });
  if (!game) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(game);
}
export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  const body = await request.json();
  const game = await prisma.game.update({ where: { id: params.id }, data: body });
  return NextResponse.json(game);
}
