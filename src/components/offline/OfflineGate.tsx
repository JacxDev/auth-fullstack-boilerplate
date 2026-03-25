"use client";

import { useOnlineStatus } from "@/hooks/useOnlineStatus";
import { usePathname } from "next/navigation";
import { isRouteOfflineCapable } from "@/config/offline";
import { OfflineFallback } from "./OfflineFallback";

interface OfflineGateProps {
  children: React.ReactNode;
  /** Override the config lookup for this specific usage */
  offlineCapable?: boolean;
}

export function OfflineGate({ children, offlineCapable }: OfflineGateProps) {
  const isOnline = useOnlineStatus();
  const pathname = usePathname();

  const capable = offlineCapable ?? isRouteOfflineCapable(pathname);

  if (!isOnline && !capable) {
    return <OfflineFallback />;
  }

  return <>{children}</>;
}
