import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
export async function POST(request: NextRequest) {
  const body = await request.json();
  const { gameId, excitement, competitiveness, qualityOfPlay, overallEnjoyment, storylineDrama, comment } = body;
  if (!gameId) return NextResponse.json({ error: "gameId required" }, { status: 400 });
  const validate = (v: number) => typeof v === "number" && v >= 1 && v <= 10;
  if (!validate(excitement) || !validate(competitiveness) || !validate(qualityOfPlay) || !validate(overallEnjoyment) || !validate(storylineDrama))
    return NextResponse.json({ error: "All rating dimensions must be 1-10" }, { status: 400 });
  const game = await prisma.game.findUnique({ where: { id: gameId } });
  if (!game) return NextResponse.json({ error: "Game not found" }, { status: 404 });
  const rating = await prisma.rating.create({ data: { gameId, excitement, competitiveness, qualityOfPlay, overallEnjoyment, storylineDrama, comment: comment || null } });
  return NextResponse.json(rating, { status: 201 });
}
