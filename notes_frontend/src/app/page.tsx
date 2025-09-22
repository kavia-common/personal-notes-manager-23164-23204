"use client";

import React, { useEffect, useState } from "react";
import AppShell from "@/components/AppShell";
import NotesList from "@/components/NotesList";
import NoteEditor from "@/components/NoteEditor";
import EmptyState from "@/components/EmptyState";
import { createNote, getAllNotes } from "@/lib/storage";

export default function Home() {
  const [selectedId, setSelectedId] = useState<string | undefined>(undefined);
  const [hasNotes, setHasNotes] = useState(false);

  useEffect(() => {
    const existing = getAllNotes();
    setHasNotes(existing.length > 0);
    if (existing.length > 0) {
      setSelectedId(existing[0].id);
    }
  }, []);

  const handleCreate = () => {
    const n = createNote();
    setHasNotes(true);
    setSelectedId(n.id);
  };

  const left = (
    <NotesList
      selectedId={selectedId}
      onSelect={(id) => setSelectedId(id)}
    />
  );

  const right =
    hasNotes || selectedId ? (
      <NoteEditor
        noteId={selectedId}
        onDeleted={() => {
          const list = getAllNotes();
          setHasNotes(list.length > 0);
          setSelectedId(list[0]?.id);
        }}
      />
    ) : (
      <EmptyState onCreate={handleCreate} />
    );

  return <AppShell left={left} right={right} />;
}
