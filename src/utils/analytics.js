import { track } from "@vercel/analytics";

// Vite preview serves the production build without Vercel's insights endpoint.
export const analyticsEnabled =
  import.meta.env.PROD &&
  typeof window !== "undefined" &&
  !["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);

export function trackEvent(name, data = {}) {
  if (!analyticsEnabled) return;
  track(name, data);
}
