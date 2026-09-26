/* Full-page shell for the website experience. */
import type { ReactNode } from "react";

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen w-full bg-ink-50 flex flex-col relative">
      {children}
    </div>
  );
}
