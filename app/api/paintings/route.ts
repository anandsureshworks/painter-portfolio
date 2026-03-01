import { NextRequest, NextResponse } from "next/server";
import path from "path";
import fs from "fs";
import { getPaintings, addPainting } from "@/lib/paintings";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(getPaintings());
}

export async function POST(request: NextRequest) {
  const formData = await request.formData();

  const title = formData.get("title") as string | null;
  const description = formData.get("description") as string | null;
  const category = formData.get("category") as string | null;
  const file = formData.get("image") as File | null;

  if (!title || !description || !category || !file) {
    return NextResponse.json(
      { error: "title, description, category, and image are required" },
      { status: 400 }
    );
  }

  const id = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  const ext = path.extname(file.name) || ".png";
  const filename = `${id}${ext}`;
  const imagePath = path.join(process.cwd(), "public", "paintings", filename);

  const buffer = Buffer.from(await file.arrayBuffer());
  fs.writeFileSync(imagePath, buffer);

  const painting = {
    id,
    title,
    description,
    category: category.toLowerCase(),
    image: `/paintings/${filename}`,
    likes: 0,
  };

  addPainting(painting);

  return NextResponse.json(painting, { status: 201 });
}
