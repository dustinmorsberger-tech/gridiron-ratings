import { NextRequest, NextResponse } from "next/server";
import { syncAllLeagues } from "@/lib/espn";

export async function POST(request: NextRequest) {
  const secret = request.headers.get("x-sync-secret");
  if (!secret || secret !== process.env.SYNC_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const results = await syncAllLeagues();
    const total = results.reduce((sum, r) => sum + r.count, 0);
    return NextResponse.json({ ok: true, total, results });
  } catch (err) {
    console.error("Sync error:", err);
    return NextResponse.json({ error: "Sync failed" }, { status: 500 });
  }
}
