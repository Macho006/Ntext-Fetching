export default function HomePage() {
  return (
    <main style={{ padding: 24, fontFamily: "system-ui, sans-serif" }}>
      <h1>Next Fetching + Caching</h1>

      <ul style={{ lineHeight: 1.8 }}>
        <li>
          <a href="/ssr">/ssr</a> — SSR (cache: no-store) har refreshda yangilanadi
        </li>
        <li>
          <a href="/isr">/isr</a> — ISR (revalidate: 20s) 20 soniyada yangilanadi
        </li>
        <li>
          <a href="/products">/products</a> — force-cache (faqat invalidation bilan yangilanadi)
        </li>
      </ul>
    </main>
  );
}