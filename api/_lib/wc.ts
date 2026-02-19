const WC_BASE = process.env.WC_API_URL || "https://farooqopticalservice.com/wp-json/wc/v3";
const WC_KEY = process.env.WC_CONSUMER_KEY || "";
const WC_SECRET = process.env.WC_CONSUMER_SECRET || "";

function getAuthHeader() {
  const credentials = Buffer.from(`${WC_KEY}:${WC_SECRET}`).toString("base64");
  return `Basic ${credentials}`;
}

export async function wcFetch(endpoint: string, options?: RequestInit) {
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
    let errorMessage = "WooCommerce API error";
    try {
      const body = await res.json();
      errorMessage = body.message || errorMessage;
    } catch {}
    throw { status: res.status, message: errorMessage };
  }

  return res.json();
}
