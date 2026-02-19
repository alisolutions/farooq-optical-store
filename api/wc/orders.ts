import { wcFetch } from "../_lib/wc";

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const data = await wcFetch("/orders", {
      method: "POST",
      body: JSON.stringify(req.body),
    });
    res.json(data);
  } catch (err: any) {
    const status = err.status || 500;
    res.status(status).json({ error: err.message || "Failed to create order" });
  }
}
