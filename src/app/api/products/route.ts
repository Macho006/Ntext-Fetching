import { NextResponse } from "next/server";
import { addProduct, listProducts, updateProduct } from "@/lib/products-store";

export async function GET() {
  return NextResponse.json({
    items: listProducts(),
    serverTime: new Date().toISOString(),
  });
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as null | { name?: string; price?: number };
  if (!body?.name || typeof body.price !== "number") {
    return NextResponse.json({ error: "name & price required" }, { status: 400 });
  }
  const item = addProduct(body.name, body.price);
  return NextResponse.json({ ok: true, item });
}

export async function PUT(req: Request) {
  const body = (await req.json().catch(() => null)) as null | { id?: number; name?: string; price?: number };
  if (typeof body?.id !== "number") return NextResponse.json({ error: "id required" }, { status: 400 });

  const updated = updateProduct(body.id, { name: body.name, price: body.price });
  if (!updated) return NextResponse.json({ error: "not found" }, { status: 404 });

  return NextResponse.json({ ok: true, item: updated });
}