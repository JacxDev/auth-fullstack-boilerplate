import {
  type PrecacheEntry,
  type SerwistGlobalConfig,
  Serwist,
  NetworkFirst,
} from "serwist";
import { defaultCache } from "@serwist/next/worker";
import { offlineCapablePaths } from "@/config/offline";

declare global {
  interface WorkerGlobalScope extends SerwistGlobalConfig {
    __SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
  }
}

declare const self: ServiceWorkerGlobalScope & typeof globalThis;

const serwist = new Serwist({
  precacheEntries: self.__SW_MANIFEST,
  skipWaiting: true,
  clientsClaim: true,
  navigationPreload: true,
  runtimeCaching: [
    {
      matcher: ({ request, url }) => {
        if (request.mode !== "navigate") return false;
        return offlineCapablePaths.some(
          (p) => url.pathname === p || url.pathname.startsWith(p + "/")
        );
      },
      handler: new NetworkFirst({
        cacheName: "offline-pages",
        networkTimeoutSeconds: 3,
      }),
    },
    ...defaultCache,
  ],
  fallbacks: {
    entries: [
      {
        url: "/offline.html",
        matcher: ({ request }) => request.destination === "document",
      },
    ],
  },
});

serwist.addEventListeners();
