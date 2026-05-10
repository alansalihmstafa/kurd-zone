// Tiny fetch wrapper for the Kurd Zone API.
const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";

type Opts = RequestInit & { token?: string | null; query?: Record<string, any> };

export async function api<T = any>(path: string, opts: Opts = {}): Promise<T> {
  const { token, query, headers, ...rest } = opts;
  const qs = query ? "?" + new URLSearchParams(
    Object.entries(query).filter(([, v]) => v !== undefined && v !== "" && v !== null).map(([k, v]) => [k, String(v)])
  ).toString() : "";
  const res = await fetch(`${BASE}${path}${qs}`, {
    ...rest,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    cache: rest.cache ?? "no-store",
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`API ${res.status}: ${text || res.statusText}`);
  }
  return res.json();
}

export const formatIQD = (n: number | string) => {
  const v = typeof n === "string" ? Number(n) : n;
  return new Intl.NumberFormat("en-US").format(Math.round(v)) + " IQD";
};
