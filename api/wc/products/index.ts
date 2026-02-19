import { wcFetch } from "../../_lib/wc";

export default async function handler(req: any, res: any) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const params = new URLSearchParams();
    const allowedParams = [
      "per_page", "page", "search", "category", "tag", "orderby",
      "order", "on_sale", "featured", "include", "slug", "status"
    ];
    for (const key of allowedParams) {
      if (req.query[key]) params.set(key, String(req.query[key]));
    }
    if (!params.has("status")) params.set("status", "publish");

    const data = await wcFetch(`/products?${params.toString()}`);
    res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate");
    res.json(data);
  } catch (err: any) {
    const status = err.status || 500;
    res.status(status).json({ error: err.message || "Failed to fetch products" });
  }
}
