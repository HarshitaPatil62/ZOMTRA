"use client";

import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
      <span className="text-6xl">😬</span>
      <h1 className="mt-3 font-display text-3xl font-black md:text-4xl">
        Something went sideways.
      </h1>
      <p className="mt-2 max-w-md text-muted">
        We hit an unexpected error. Try again, or head back to the home page.
      </p>
      {error?.digest ? (
        <p className="mt-2 text-xs text-muted">Reference: {error.digest}</p>
      ) : null}
      <div className="mt-6 flex gap-3">
        <button onClick={() => reset()} className="btn-primary">
          Try again
        </button>
        <Link href="/" className="btn-ghost">Go home</Link>
      </div>
    </section>
  );
}
