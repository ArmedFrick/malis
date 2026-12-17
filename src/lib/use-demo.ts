"use client";

import { useEffect, useState } from "react";

// Reads browser-only demo data after hydration, so server and client first render agree.
export function useDemo<T>(read: () => T, deps: unknown[] = []): { value: T | undefined; ready: boolean } {
  const [state, setState] = useState<{ value: T | undefined; ready: boolean }>({ value: undefined, ready: false });
  useEffect(() => {
    setState({ value: read(), ready: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return state;
}
