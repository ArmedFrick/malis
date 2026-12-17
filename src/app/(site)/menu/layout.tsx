import { Suspense } from "react";

export default function MenuLayout({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<div className="min-h-[60vh] bg-ivory" />}>{children}</Suspense>;
}
