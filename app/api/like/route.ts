import { NextRequest, NextResponse } from "next/server";
import { incrementLike } from "@/lib/paintings";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { paintingId } = body;

  if (!paintingId || typeof paintingId !== "string") {
    return NextResponse.json({ error: "paintingId is required" }, { status: 400 });
  }

  const painting = incrementLike(paintingId);
  if (!painting) {
    return NextResponse.json({ error: "Painting not found" }, { status: 404 });
  }

  return NextResponse.json({ likes: painting.likes });
}
