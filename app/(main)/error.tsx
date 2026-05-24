"use client";

import { useEffect } from "react";

export default function MainError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center gap-6 text-center">
      <h2 className="text-[2.6rem] font-bold text-white">
        Something went wrong
      </h2>
      <p className="max-w-md text-on-surface-variant">
        We could not load movies right now. Check your API key in{" "}
        <code className="text-on-background">.env.local</code> and try again.
      </p>
      <button
        type="button"
        onClick={reset}
        className="rounded-lg bg-primary px-6 py-3 text-[1.5rem] font-bold text-white hover:bg-primary-variant"
      >
        Try again
      </button>
    </div>
  );
}
