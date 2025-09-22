"use client";

import React from "react";

/**
 * AppShell provides the 2-column layout with a left sidebar list and right detail panel.
 */
export default function AppShell({ left, right }: { left: React.ReactNode; right: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-6">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <aside className="md:col-span-4 lg:col-span-3 card overflow-hidden">
          {left}
        </aside>
        <section className="md:col-span-8 lg:col-span-9 card overflow-hidden">
          {right}
        </section>
      </div>
    </div>
  );
}
