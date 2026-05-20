import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const IMAGES_DIR = path.join(process.cwd(), "public", "images");

export async function GET() {
  const files = fs.readdirSync(IMAGES_DIR).filter((f) => {
    const ext = path.extname(f).toLowerCase();
    return [".jpg", ".jpeg", ".png", ".webp", ".gif"].includes(ext);
  });
  return NextResponse.json(files);
}

export async function POST(req: Request) {
  const password = req.headers.get("x-admin-password");
  const expected = process.env.ADMIN_PASSWORD || "preama2026";
  if (password !== expected) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await req.formData();
  const file = formData.get("file") as File | null;
  const filename = formData.get("filename") as string | null;

  if (!file || !filename) {
    return NextResponse.json({ error: "Missing file or filename" }, { status: 400 });
  }

  const safeName = path.basename(filename);
  const buffer = Buffer.from(await file.arrayBuffer());
  fs.writeFileSync(path.join(IMAGES_DIR, safeName), buffer);

  return NextResponse.json({ ok: true, filename: safeName });
}
