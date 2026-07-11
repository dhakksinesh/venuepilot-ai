"use client";
import { SessionProvider, useSession, signOut } from "next-auth/react";
import { useEffect } from "react";

import { ThemeProvider } from "next-themes";
import { EventProvider } from "./context/EventContext";

function AuthGuard({ children }) {
  const { data: session } = useSession();

  useEffect(() => {
    if (session?.error === "RefreshAccessTokenError") {
      // Token refresh failed — auto sign out so user can re-login fresh
      signOut({ callbackUrl: "/" });
    }
  }, [session]);

  return children;
}

export default function Providers({ children }) {
  return (
    <SessionProvider>
      <ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem>
        <EventProvider>
          <AuthGuard>{children}</AuthGuard>
        </EventProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}
