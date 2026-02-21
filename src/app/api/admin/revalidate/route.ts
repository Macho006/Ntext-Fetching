import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";

export async function POST(req: Request) {
  const { secret, tag } = await req.json().catch(() => ({}));

  if (secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const t = typeof tag === "string" && tag.length ? tag : "products";
  revalidateTag(t);

  return NextResponse.json({ ok: true, revalidated: t, at: new Date().toISOString() });
}