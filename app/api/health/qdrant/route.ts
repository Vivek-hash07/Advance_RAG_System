import { NextResponse } from "next/server";

import { pingQdrant } from "@/src/rag/vector/qdrant";

export async function GET(request: Request) {
  const cronSecret = process.env.CRON_SECRET;

  if (!cronSecret) {
    return NextResponse.json(
      { error: "Health check is not configured" },
      { status: 503 },
    );
  }

  if (request.headers.get("authorization") !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await pingQdrant();
    return NextResponse.json({ status: "ok" });
  } catch (error) {
    console.error("Qdrant health check failed:", error);
    return NextResponse.json(
      { error: "Qdrant is unavailable" },
      { status: 503 },
    );
  }
}
