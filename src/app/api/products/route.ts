import { NextResponse } from "next/server";

type Product = { id: number; name: string; price: number; updatedAt: string };

let PRODUCTS: Product[] = [
  { id: 1, name: "Keyboard", price: 25, updatedAt: new Date().toISOString() },
  { id: 2, name: "Mouse", price: 15, updatedAt: new Date().toISOString() },
  { id: 3, name: "Monitor", price: 120, updatedAt: new Date().toISOString() },
];

export async function GET() {
  return NextResponse.json({
    items: PRODUCTS,
    serverTime: new Date().toISOString(),
  });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null) as null | { id: number; price?: number; name?: string };
  if (!body?.id) return NextResponse.json({ error: "id required" }, { status: 400 });

  PRODUCTS = PRODUCTS.map(p =>
    p.id === body.id
      ? { ...p, ...body, updatedAt: new Date().toISOString() }
      : p
  );

  return NextResponse.json({ ok: true, items: PRODUCTS });
}