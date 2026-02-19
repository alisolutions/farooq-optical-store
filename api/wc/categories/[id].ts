import { wcFetch } from "../../_lib/wc";

export default async function handler(req: any, res: any) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { id } = req.query;
    const data = await wcFetch(`/products/categories/${id}`);
    res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate");
    res.json(data);
  } catch (err: any) {
    const status = err.status || 500;
    res.status(status).json({ error: err.message || "Failed to fetch category" });
  }
}
