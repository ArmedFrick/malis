import { Suspense } from "react";

export default function ConfirmationLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-ivory"><p className="text-sm text-muted-foreground">Loading...</p></div>}>
      {children}
    </Suspense>
  );
}
