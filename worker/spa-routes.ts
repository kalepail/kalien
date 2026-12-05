/**
 * Paths the client router in src/App.tsx renders. Anything else that is not a
 * static asset or an /api route gets a real 404 instead of the SPA shell, so
 * crawlers do not index typo or probe URLs as copies of the home page.
 *
 * Keep in step with the route table in src/App.tsx.
 */
const EXACT_ROUTES = new Set(["/", "/proofs", "/leaderboard", "/wallet"]);
const PREFIX_ROUTES = ["/proofs/", "/leaderboard/", "/replay/"];

export function isSpaRoute(pathname: string): boolean {
  const path = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  if (EXACT_ROUTES.has(path)) return true;
  return PREFIX_ROUTES.some((prefix) => path.startsWith(prefix) && path.length > prefix.length);
}
