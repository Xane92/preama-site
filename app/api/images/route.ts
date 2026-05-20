import { NextResponse } from "next/server";
import { put, list } from "@vercel/blob";

export async function GET() {
  try {
    const { blobs } = await list({ prefix: "images/" });
    const files = blobs.map((b) => ({
      pathname: b.pathname,
      url: b.url,
      uploadedAt: b.uploadedAt,
    }));
    return NextResponse.json(files);
  } catch {
    return NextResponse.json([]);
  }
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

  const blob = await put(`images/${filename}`, file, {
    access: "public",
    addRandomSuffix: false,
  });

  return NextResponse.json({ ok: true, url: blob.url, filename });
}
