"use client";

import React from "react";
import Link from "next/link";

/**
 * Special not-found page used during static export fallback.
 * This complements app/not-found.tsx for environments that attempt to resolve '/_not-found'.
 */
export default function ExportNotFound() {
  return (
    <main className="min-h-[60vh] mx-auto max-w-3xl w-full px-4 sm:px-6 lg:px-8 py-12">
      <section className="card p-8 text-center" role="alert" aria-live="assertive">
        <h1 className="text-2xl font-semibold mb-2">Page Not Found</h1>
        <p className="text-gray-600">
          We couldn’t find what you were looking for.
        </p>
        <div className="mt-4">
          <Link
            href="/"
            className="inline-flex items-center rounded-md px-3 py-1.5 text-sm font-medium text-white bg-[var(--color-primary)] hover:brightness-110 transition"
          >
            Go home
          </Link>
        </div>
      </section>
    </main>
  );
}
