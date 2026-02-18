const API_BASE = "/api/wc";

async function fetchAPI<T>(endpoint: string, params?: Record<string, string>): Promise<T> {
  const url = new URL(`${window.location.origin}${API_BASE}${endpoint}`);
  if (params) {
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  }
  const res = await fetch(url.toString());
  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }
  return res.json();
}

export async function getProducts(params?: Record<string, string>) {
  return fetchAPI<any[]>("/products", params);
}

export async function getProduct(idOrSlug: string) {
  if (/^\d+$/.test(idOrSlug)) {
    return fetchAPI<any>(`/products/${idOrSlug}`);
  }
  const products = await fetchAPI<any[]>("/products", { slug: idOrSlug });
  if (products.length === 0) throw new Error("Product not found");
  return products[0];
}

export async function getCategories(params?: Record<string, string>) {
  return fetchAPI<any[]>("/categories", { per_page: "100", ...params });
}

export async function getCategory(idOrSlug: string) {
  if (/^\d+$/.test(idOrSlug)) {
    return fetchAPI<any>(`/categories/${idOrSlug}`);
  }
  const categories = await fetchAPI<any[]>("/categories", { slug: idOrSlug });
  if (categories.length === 0) throw new Error("Category not found");
  return categories[0];
}

export async function searchProducts(query: string, params?: Record<string, string>) {
  return fetchAPI<any[]>("/products", { search: query, ...params });
}

export async function createOrder(orderData: any) {
  const res = await fetch(`${API_BASE}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(orderData),
  });
  if (!res.ok) throw new Error("Failed to create order");
  return res.json();
}
