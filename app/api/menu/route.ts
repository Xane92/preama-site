import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const MENU_PATH = path.join(process.cwd(), "data", "menu.json");

export async function GET() {
  const raw = fs.readFileSync(MENU_PATH, "utf-8");
  return NextResponse.json(JSON.parse(raw));
}

export async function POST(req: Request) {
  const password = req.headers.get("x-admin-password");
  const expected = process.env.ADMIN_PASSWORD || "preama2026";
  if (password !== expected) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const data = await req.json();
  fs.writeFileSync(MENU_PATH, JSON.stringify(data, null, 2), "utf-8");
  return NextResponse.json({ ok: true });
}
