"use client";
import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";

function Sync({ onChange }: { onChange: (params: URLSearchParams) => void }) {
  const query = useSearchParams().toString();
  useEffect(() => {
    onChange(new URLSearchParams(query));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- re-run only when the URL changes
  }, [query]);
  return null;
}

/**
 * Pushes URL query params into a client-side filter state, on load and on every
 * in-app navigation. Isolated in its own Suspense boundary so the page around it
 * stays statically prerendered (only this null-rendering node is client-only).
 */
export function UrlFilterSync({ onChange }: { onChange: (params: URLSearchParams) => void }) {
  return (
    <Suspense fallback={null}>
      <Sync onChange={onChange} />
    </Suspense>
  );
}
