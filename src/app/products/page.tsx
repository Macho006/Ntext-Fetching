async function getProductsCached() {
  const res = await fetch("http://localhost:3000/api/products", {
    cache: "force-cache",
    next: { tags: ["products"] }, 
  });
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json() as Promise<{ items: any[]; serverTime: string }>;
}

export default async function ProductsCachedPage() {
  const data = await getProductsCached();

  return (
    <main style={{ padding: 24 }}>
      <h1>Force-cache — o‘zi yangilanmaydi, faqat invalidation bilan</h1>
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