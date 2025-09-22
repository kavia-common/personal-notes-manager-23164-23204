"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Note } from "@/lib/types";
import { createNote, getAllNotes, subscribe } from "@/lib/storage";
import ToolbarButton from "./ui/ToolbarButton";

type Props = {
  selectedId?: string;
  onSelect: (id: string) => void;
};

function formatTime(ts: number) {
  try {
    const d = new Date(ts);
    return d.toLocaleString();
  } catch {
    return "";
  }
}

/**
 * NotesList: Left panel list with search and create note.
 */
export default function NotesList({ selectedId, onSelect }: Props) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setNotes(getAllNotes());
    const unsub = subscribe(() => setNotes(getAllNotes()));
    return unsub;
  }, []);

  const filtered = useMemo(() => {
    if (!query.trim()) return notes;
    const q = query.toLowerCase();
    return notes.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q)
    );
  }, [notes, query]);

  const onCreate = () => {
    const note = createNote();
    onSelect(note.id);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="ocean-gradient px-3 py-3 border-b border-black/5">
        <div className="flex items-center gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes..."
            aria-label="Search notes"
            className="w-full rounded-md border border-black/10 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
          />
          <ToolbarButton onClick={onCreate} aria-label="Create note">
            + New
          </ToolbarButton>
        </div>
      </div>

      <ul className="flex-1 overflow-auto divide-y divide-black/5">
        {filtered.length === 0 && (
          <li className="text-sm text-gray-500 p-4">No notes yet. Create one to get started.</li>
        )}
        {filtered.map((n) => {
          const active = n.id === selectedId;
          return (
            <li key={n.id}>
              <button
                onClick={() => onSelect(n.id)}
                className={`w-full text-left px-3 py-3 transition ${
                  active
                    ? "bg-[var(--color-primary)]/10"
                    : "hover:bg-black/5"
                }`}
                aria-current={active ? "true" : "false"}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className={`truncate font-medium ${active ? "text-[var(--color-primary)]" : ""}`}>
                      {n.title || "Untitled"}
                    </p>
                    <p className="truncate text-xs text-gray-500">{n.content || "No content"}</p>
                  </div>
                  <span className="text-[10px] text-gray-400 whitespace-nowrap">
                    {formatTime(n.updatedAt)}
                  </span>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
