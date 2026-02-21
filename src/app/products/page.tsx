import { unstable_cache } from "next/cache";
import { listProducts } from "@/lib/products-store";
import { addProductAction, updatePriceAction } from "./actions";
import { AddForm, UpdatePriceForm } from "./Forms";

const getProducts = unstable_cache(
  async () => {
    return { items: listProducts(), serverTime: new Date().toISOString() };
  },
  ["products-list"],
  { tags: ["products"] }
);

export default async function ProductsPage() {
  const data = await getProducts();

  return (
    <main className="mx-auto max-w-5xl px-6 py-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight">Products — Server Actions + Cache</h1>
        <p className="text-sm text-zinc-600">
          <span className="font-medium text-zinc-900">serverTime:</span>{" "}
          <span className="font-mono">{data.serverTime}</span>
        </p>
      </header>

      <section className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-zinc-700">Add product</h2>
            <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-700">Server Action</span>
          </div>
          <AddForm action={addProductAction} />
          <p className="mt-3 text-xs text-zinc-500">
            Submit bo‘lgach <span className="font-mono">revalidateTag("products")</span> + redirect qiladi.
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-zinc-700">Update price</h2>
            <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-700">Server Action</span>
          </div>
          <UpdatePriceForm action={updatePriceAction} />
          <p className="mt-3 text-xs text-zinc-500">
            ID topilmasa action error tashlaydi (bu normal — keyin UI error ko‘rsatishni ham qo‘shamiz).
          </p>
        </div>
      </section>

      <section className="mt-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold">Products list</h2>
          <span className="text-xs text-zinc-500">Tag: products</span>
        </div>

        <div className="mt-3 overflow-hidden rounded-2xl border border-zinc-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 text-xs text-zinc-600">
              <tr>
                <th className="px-4 py-3 font-medium">ID</th>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Price</th>
                <th className="px-4 py-3 font-medium">Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {data.items.map((p) => (
                <tr key={p.id} className="hover:bg-zinc-50/60">
                  <td className="px-4 py-3 font-mono text-zinc-700">{p.id}</td>
                  <td className="px-4 py-3 font-medium text-zinc-700">{p.name}</td>
                  <td className="px-4 py-3 text-zinc-700">${p.price}</td>
                  <td className="px-4 py-3 font-mono text-xs text-zinc-600">{p.updatedAt}</td>
                </tr>
              ))}
              {data.items.length === 0 && (
                <tr>
                  <td className="px-4 py-6 text-zinc-500" colSpan={4}>
                    Hozircha product yo‘q.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}