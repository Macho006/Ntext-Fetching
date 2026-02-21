export type Product = {
  id: number;
  name: string;
  price: number;
  updatedAt: string;
};

let PRODUCTS: Product[] = [
  { id: 1, name: "Keyboard", price: 25, updatedAt: new Date().toISOString() },
  { id: 2, name: "Mouse", price: 15, updatedAt: new Date().toISOString() },
  { id: 3, name: "Monitor", price: 120, updatedAt: new Date().toISOString() },
];

export function listProducts() {
  return PRODUCTS;
}

export function addProduct(name: string, price: number) {
  const id = Math.max(0, ...PRODUCTS.map((p) => p.id)) + 1;
  const item: Product = { id, name, price, updatedAt: new Date().toISOString() };
  PRODUCTS = [item, ...PRODUCTS];
  return item;
}

export function updateProduct(id: number, patch: { name?: string; price?: number }) {
  let updated: Product | null = null;

  PRODUCTS = PRODUCTS.map((p) => {
    if (p.id !== id) return p;
    updated = { ...p, ...patch, updatedAt: new Date().toISOString() };
    return updated!;
  });

  return updated;
}