"use client";

import { WifiOff } from "lucide-react";
import { Button } from "@/components/ui/button";

export function OfflineFallback() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 p-4 text-center">
      <div className="rounded-full bg-muted p-6">
        <WifiOff className="h-12 w-12 text-muted-foreground" />
      </div>
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">
          Sin conexión a internet
        </h1>
        <p className="text-muted-foreground max-w-md">
          Esta página no está disponible sin conexión. Verifica tu conexión a
          internet e intenta de nuevo.
        </p>
      </div>
      <Button onClick={() => window.location.reload()} variant="outline">
        Reintentar
      </Button>
    </div>
  );
}
