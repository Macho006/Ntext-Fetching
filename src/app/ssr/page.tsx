export const dynamic = "force-dynamic";

async function getProductsSSR() {
  const res = await fetch("http://localhost:3000/api/products", {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json() as Promise<{ items: any[]; serverTime: string }>;
}

export default async function SSRPage() {
  const data = await getProductsSSR();

  return (
    <main style={{ padding: 24 }}>
      <h1>SSR (no-store) — har requestda yangilanadi</h1>
      <p><b>serverTime:</b> {data.serverTime}</p>
      <ul>
        {data.items.map((p: any) => (
          <li key={p.id}>
            #{p.id} {p.name} — ${p.price} (updatedAt: {p.updatedAt})
          </li>
        ))}
      </ul>
    </main>
  );
}