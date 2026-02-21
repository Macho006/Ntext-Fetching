"use server";

import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { addProduct, updateProduct } from "@/lib/products-store";

function mustNumber(v: FormDataEntryValue | null, field: string) {
  const n = Number(String(v ?? "").trim());
  if (!Number.isFinite(n)) throw new Error(`${field} noto‘g‘ri`);
  return n;
}

export async function addProductAction(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const price = mustNumber(formData.get("price"), "Price");

  if (!name) throw new Error("Name bo‘sh");
  if (price < 0) throw new Error("Price manfiy bo‘lishi mumkin emas");

  addProduct(name, price);


  revalidateTag("products");

  redirect("/products");
}

export async function updatePriceAction(formData: FormData) {
  const id = mustNumber(formData.get("id"), "ID");
  const price = mustNumber(formData.get("price"), "Price");

  if (id <= 0) throw new Error("ID musbat bo‘lishi kerak");
  if (price < 0) throw new Error("Price manfiy bo‘lishi mumkin emas");

  const updated = updateProduct(id, { price });
  if (!updated) throw new Error("Bunday ID topilmadi");

  revalidateTag("products");
  redirect("/products");
}