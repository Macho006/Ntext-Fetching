"use client";

import { useFormStatus } from "react-dom";

function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center justify-center rounded-xl bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "..." : children}
    </button>
  );
}

export function AddForm({ action }: { action: (fd: FormData) => void }) {
  return (
    <form action={action} className="grid gap-3 sm:grid-cols-3">
      <input
        name="name"
        placeholder="Name (e.g. SSD)"
        className="h-10 rounded-xl border border-zinc-200 text-zinc-700 bg-white px-3 text-sm outline-none focus:border-zinc-400"
      />
      <input
        name="price"
        placeholder="Price (e.g. 99)"
        inputMode="decimal"
        className="h-10 rounded-xl border border-zinc-200 text-zinc-700 bg-white px-3 text-sm outline-none focus:border-zinc-400"
      />
      <SubmitButton>Add</SubmitButton>
    </form>
  );
}

export function UpdatePriceForm({ action }: { action: (fd: FormData) => void }) {
  return (
    <form action={action} className="grid gap-3 sm:grid-cols-3">
      <input
        name="id"
        placeholder="Product ID (e.g. 1)"
        inputMode="numeric"
        className="h-10 rounded-xl border border-zinc-200 text-zinc-700 bg-white px-3 text-sm outline-none focus:border-zinc-400"
      />
      <input
        name="price"
        placeholder="New price"
        inputMode="decimal"
        className="h-10 rounded-xl border border-zinc-200 text-zinc-700 bg-white px-3 text-sm outline-none focus:border-zinc-400"
      />
      <SubmitButton>Update</SubmitButton>
    </form>
  );
}