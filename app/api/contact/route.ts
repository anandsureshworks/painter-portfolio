import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, email, message, painting } = body;

  if (!name || !email || !message) {
    return NextResponse.json({ error: "name, email, and message are required" }, { status: 400 });
  }

  const entry = {
    timestamp: new Date().toISOString(),
    name,
    email,
    painting: painting || "",
    message,
  };

  const logPath = path.join(process.cwd(), "data", "contact-submissions.json");
  let submissions = [];
  try {
    const existing = fs.readFileSync(logPath, "utf-8");
    submissions = JSON.parse(existing);
  } catch {
    // file doesn't exist yet
  }

  submissions.push(entry);
  fs.writeFileSync(logPath, JSON.stringify(submissions, null, 2));

  return NextResponse.json({ success: true });
}
