async function getProductsISR() {
  const res = await fetch("http://localhost:3000/api/products", {
    next: { revalidate: 20, tags: ["products"] },
  });
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json() as Promise<{ items: any[]; serverTime: string }>;
}

export default async function ISRPage() {
  const data = await getProductsISR();

  return (
    <main style={{ padding: 24 }}>
      <h1>ISR (revalidate: 20s) — 20 soniyada yangilanadi</h1>
      <p><b>serverTime:</b> {data.serverTime}</p>
      <p>Tag: <code>products</code></p>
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