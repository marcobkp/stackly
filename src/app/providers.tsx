"use client";

import { SessionProvider } from "next-auth/react";
import { AppSettingsProvider } from "@/lib/i18n/context";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <AppSettingsProvider>{children}</AppSettingsProvider>
    </SessionProvider>
  );
}
