import { NextResponse } from "next/server";
import { put, list } from "@vercel/blob";
import fs from "fs";
import path from "path";

const BLOB_KEY = "menu.json";
const LOCAL_PATH = path.join(process.cwd(), "data", "menu.json");

export async function GET() {
  try {
    const { blobs } = await list({ prefix: BLOB_KEY });
    const match = blobs.find((b) => b.pathname === BLOB_KEY);
    if (match) {
      const res = await fetch(match.url, { cache: "no-store" });
      if (!res.ok) throw new Error(`Blob fetch failed: ${res.status}`);
      const data = await res.json();
      return NextResponse.json(data);
    }
  } catch (err) {
    console.error("[menu GET] Blob read failed, falling back to local:", err);
  }

  const raw = fs.readFileSync(LOCAL_PATH, "utf-8");
  return NextResponse.json(JSON.parse(raw));
}

export async function POST(req: Request) {
  const password = req.headers.get("x-admin-password");
  const expected = process.env.ADMIN_PASSWORD || "preama2026";
  if (password !== expected) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await req.json();
    const blob = await put(BLOB_KEY, JSON.stringify(data, null, 2), {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
    });
    return NextResponse.json({ ok: true, url: blob.url });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[menu POST] Save failed:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
