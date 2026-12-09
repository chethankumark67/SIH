"use client";

import { useState } from "react";
import { AuthScreen } from "@/components/AuthScreen";

export function AuthGate({ children }: { children: React.ReactNode }) {
  const [entered, setEntered] = useState(false);

  if (!entered) {
    return <AuthScreen onContinue={() => setEntered(true)} />;
  }

  return <>{children}</>;
}
