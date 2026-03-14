import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const league = searchParams.get("league"), status = searchParams.get("status");
  const where: Record<string, string> = {};
  if (league && league !== "all") where.league = league;
  if (status && status !== "all") where.status = status;
  const games = await prisma.game.findMany({ where, include: { ratings: true, _count: { select: { ratings: true } } }, orderBy: { scheduledTime: "desc" } });
  return NextResponse.json(games);
}
export async function POST(request: NextRequest) {
  const body = await request.json();
  const game = await prisma.game.create({ data: body });
  return NextResponse.json(game, { status: 201 });
}
