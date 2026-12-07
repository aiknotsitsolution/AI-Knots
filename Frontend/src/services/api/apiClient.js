import { APP_CONFIG } from "../../constants/appConfig";

/**
 * Lightweight fetch wrapper for non-RTK-Query imperative diagnostics or custom requests.
 */
export async function apiRequest(path, options = {}) {
  const url = `${APP_CONFIG.apiBaseUrl}${path.startsWith("/") ? path : `/${path}`}`;
  const response = await fetch(url, {
    headers: {
      ...(options.body instanceof FormData
        ? {}
        : { "Content-Type": "application/json" }),
      ...options.headers,
    },
    ...options,
  });

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.message || `Request failed with status ${response.status}`);
  }
  return data;
}
