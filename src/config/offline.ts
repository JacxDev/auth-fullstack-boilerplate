export interface OfflineRouteConfig {
  /** The pathname pattern (exact match or starts-with) */
  path: string;
  /** Whether this page should be available offline */
  offlineCapable: boolean;
}

/**
 * Central registry of offline behavior per route.
 * Set offlineCapable to true to cache the page for offline use.
 */
export const offlineRoutes: OfflineRouteConfig[] = [
  { path: "/", offlineCapable: true },
  { path: "/login", offlineCapable: false },
  { path: "/register", offlineCapable: false },
  { path: "/dashboard", offlineCapable: true },
  { path: "/admin", offlineCapable: false },
];

export function isRouteOfflineCapable(pathname: string): boolean {
  const match = offlineRoutes.find(
    (r) => pathname === r.path || pathname.startsWith(r.path + "/")
  );
  return match?.offlineCapable ?? false;
}

export const offlineCapablePaths = offlineRoutes
  .filter((r) => r.offlineCapable)
  .map((r) => r.path);
