import Link from "next/link";

type CardProps = {
  title: string;
  href: string;
  badge: string;
  description: string;
  bullets: string[];
};

function Card({ title, href, badge, description, bullets }: CardProps) {
  return (
    <div className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="m-0 text-lg font-semibold tracking-tight text-taupe-950">{title}</h2>
        <span className="whitespace-nowrap rounded-full border border-black/10 bg-black/5 px-2 py-0.5 text-xs text-black/80">
          {badge}
        </span>
      </div>

      <p className="mt-2.5 text-sm leading-relaxed text-black/70">{description}</p>

      <ul className="mt-2.5 list-disc pl-5 text-sm leading-relaxed text-black/75">
        {bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>

      <Link
        href={href}
        className="mt-3 inline-flex items-center gap-2 rounded-xl border border-black/10 px-3 py-2 text-sm font-medium text-black/90 hover:bg-black/5"
      >
        Open {href} <span aria-hidden>→</span>
      </Link>
    </div>
  );
}

export default function HomePage() {
  const cards: CardProps[] = [
    {
      title: "SSR Fetch (Fresh every request)",
      href: "/ssr",
      badge: "cache: no-store",
      description: "Har refreshda serverdan yangidan olib keladi. Eng sodda “always fresh” rejim.",
      bullets: ["Refresh qilsang serverTime doim o‘zgaradi", "Cache yo‘q — har requestda fetch bo‘ladi"],
    },
    {
      title: "ISR Fetch (Time-based caching)",
      href: "/isr",
      badge: "revalidate: 20s",
      description: "Cache bor, lekin belgilangan vaqtda avtomatik yangilanadi. Balans: tezlik + yangilik.",
      bullets: ["20 soniya ichida refresh qilsang o‘zgarmasligi mumkin", "20s o‘tgach yangilanadi"],
    },
    {
      title: "Server Actions + Invalidation",
      href: "/products",
      badge: "revalidateTag('products')",
      description: "Form submit serverda ishlaydi, so‘ng tag bilan cache tozalanadi — list darhol yangilanadi.",
      bullets: ["Add/Update form bilan data o‘zgartirasan", "revalidateTag sabab eski cache yo‘qoladi"],
    },
  ];

  return (
    <main className="mx-auto max-w-5xl px-6 py-6 font-sans">
      <header className="mb-5">
        <h1 className="m-0 text-3xl font-bold tracking-tight">Next.js Fetching + Caching Lab</h1>
        <p className="mt-2 text-sm leading-relaxed ">
          Bu mini-lab 3 narsani isbotlab beradi: <b>SSR</b>, <b>ISR</b>, va <b>Server Actions + cache invalidation</b>.
          Pastdagi sahifalarga kirib test qil.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <Card key={c.href} {...c} />
        ))}
      </section>
    </main>
  );
}