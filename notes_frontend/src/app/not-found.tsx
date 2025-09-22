import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[60vh] mx-auto max-w-3xl w-full px-4 sm:px-6 lg:px-8 py-12">
      <section className="card p-8 text-center" role="alert" aria-live="assertive">
        <h1 className="text-2xl font-semibold mb-2">404 – Page Not Found</h1>
        <p className="text-gray-600">
          The page you’re looking for doesn’t exist.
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
