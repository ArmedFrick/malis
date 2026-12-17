import { Suspense } from "react";

export default function QRLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center bg-ivory">
        <p className="text-sm text-muted-foreground">Loading menu...</p>
      </div>
    }>
      {children}
    </Suspense>
  );
}
