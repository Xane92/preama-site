import { NextResponse } from "next/server";
import { put, list } from "@vercel/blob";
import { DEFAULT_IMAGES } from "@/data/siteImages";

const BLOB_PATH = "site-images.json";

export async function GET() {
  try {
    const { blobs } = await list({ prefix: BLOB_PATH });
    if (blobs.length > 0) {
      const res = await fetch(blobs[0].url);
      const overrides = await res.json();
      return NextResponse.json({ ...DEFAULT_IMAGES, ...overrides });
    }
  } catch {
    // Blob not configured or not found, fall through to defaults
  }
  return NextResponse.json(DEFAULT_IMAGES);
}

export async function POST(req: Request) {
  const password = req.headers.get("x-admin-password");
  const expected = process.env.ADMIN_PASSWORD || "preama2026";
  if (password !== expected) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const data = await req.json();
  await put(BLOB_PATH, JSON.stringify(data), {
    access: "public",
    addRandomSuffix: false,
  });
  return NextResponse.json({ ok: true });
}
