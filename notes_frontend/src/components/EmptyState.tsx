"use client";

import React from "react";
import ToolbarButton from "./ui/ToolbarButton";

export default function EmptyState({ onCreate }: { onCreate: () => void }) {
  return (
    <div className="h-full flex items-center justify-center p-12">
      <div className="max-w-md text-center">
        <div className="mx-auto h-14 w-14 rounded-lg bg-[var(--color-primary)]/10 flex items-center justify-center mb-4">
          <div className="h-7 w-7 rounded bg-[var(--color-primary)] shadow ring-1 ring-black/10" />
        </div>
        <h2 className="text-xl font-semibold mb-1">Welcome to Ocean Notes</h2>
        <p className="text-sm text-gray-600">
          Create, edit, and manage your personal notes. Your notes are stored
          locally in your browser.
        </p>
        <div className="mt-4">
          <ToolbarButton onClick={onCreate}>Create your first note</ToolbarButton>
        </div>
      </div>
    </div>
  );
}
