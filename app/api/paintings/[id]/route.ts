import { NextRequest, NextResponse } from "next/server";
import { deletePainting } from "@/lib/paintings";

export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const deleted = deletePainting(params.id);

  if (!deleted) {
    return NextResponse.json({ error: "Painting not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
