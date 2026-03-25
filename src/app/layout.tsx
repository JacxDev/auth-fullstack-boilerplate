import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/store/Providers";
import { OfflineGate } from "@/components/offline/OfflineGate";

export const metadata: Metadata = {
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <OfflineGate>{children}</OfflineGate>
        </Providers>
      </body>
    </html>
  );
}
