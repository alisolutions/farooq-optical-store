import type { Express } from "express";
import { createServer, type Server } from "http";

const WC_BASE = "https://farooqopticalservice.com/wp-json/wc/v3";
const WC_KEY = process.env.WC_CONSUMER_KEY || "";
const WC_SECRET = process.env.WC_CONSUMER_SECRET || "";

const cache = new Map<string, { data: any; expiry: number }>();
const CACHE_TTL = 5 * 60 * 1000;

function getCached(key: string) {
  const entry = cache.get(key);
  if (entry && entry.expiry > Date.now()) return entry.data;
  if (entry) cache.delete(key);
  return null;
}

function setCache(key: string, data: any) {
  cache.set(key, { data, expiry: Date.now() + CACHE_TTL });
}

function getAuthHeader() {
  const credentials = Buffer.from(`${WC_KEY}:${WC_SECRET}`).toString("base64");
  return `Basic ${credentials}`;
}

async function wcFetch(endpoint: string, options?: RequestInit) {
  if (!WC_KEY || !WC_SECRET) {
    throw { status: 503, message: "WooCommerce API credentials are not configured" };
  }

  const url = `${WC_BASE}${endpoint}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      Authorization: getAuthHeader(),
      "Content-Type": "application/json",
      ...(options?.headers || {}),
    },
  });

  if (!res.ok) {
    let errorMessage = `WooCommerce API error`;
    try {
      const body = await res.json();
      errorMessage = body.message || errorMessage;
    } catch {}
    throw { status: res.status, message: errorMessage };
  }

  return res.json();
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get("/api/wc/products", async (req, res) => {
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

      const cacheKey = `products:${params.toString()}`;
      const cached = getCached(cacheKey);
      if (cached) return res.json(cached);

      const data = await wcFetch(`/products?${params.toString()}`);
      setCache(cacheKey, data);
      res.json(data);
    } catch (err: any) {
      const status = err.status || 500;
      res.status(status).json({ error: err.message || "Failed to fetch products" });
    }
  });

  app.get("/api/wc/products/:id", async (req, res) => {
    try {
      const cacheKey = `product:${req.params.id}`;
      const cached = getCached(cacheKey);
      if (cached) return res.json(cached);

      const data = await wcFetch(`/products/${req.params.id}`);
      setCache(cacheKey, data);
      res.json(data);
    } catch (err: any) {
      const status = err.status || 500;
      res.status(status).json({ error: err.message || "Failed to fetch product" });
    }
  });

  app.get("/api/wc/categories", async (req, res) => {
    try {
      const params = new URLSearchParams();
      const allowedParams = ["per_page", "page", "slug", "parent", "orderby", "order", "hide_empty"];
      for (const key of allowedParams) {
        if (req.query[key]) params.set(key, String(req.query[key]));
      }
      if (!params.has("per_page")) params.set("per_page", "100");

      const cacheKey = `categories:${params.toString()}`;
      const cached = getCached(cacheKey);
      if (cached) return res.json(cached);

      const data = await wcFetch(`/products/categories?${params.toString()}`);
      setCache(cacheKey, data);
      res.json(data);
    } catch (err: any) {
      const status = err.status || 500;
      res.status(status).json({ error: err.message || "Failed to fetch categories" });
    }
  });

  app.get("/api/wc/categories/:id", async (req, res) => {
    try {
      const cacheKey = `category:${req.params.id}`;
      const cached = getCached(cacheKey);
      if (cached) return res.json(cached);

      const data = await wcFetch(`/products/categories/${req.params.id}`);
      setCache(cacheKey, data);
      res.json(data);
    } catch (err: any) {
      const status = err.status || 500;
      res.status(status).json({ error: err.message || "Failed to fetch category" });
    }
  });

  app.post("/api/wc/orders", async (req, res) => {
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
  });

  return httpServer;
}
