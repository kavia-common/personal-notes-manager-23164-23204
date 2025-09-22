"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Note } from "@/lib/types";
import { deleteNote, getNoteById, subscribe, updateNote } from "@/lib/storage";
import ToolbarButton from "./ui/ToolbarButton";

type Props = {
  noteId?: string;
  onDeleted: () => void;
};

function useNote(id?: string) {
  const [note, setNote] = useState<Note | undefined>(() => (id ? getNoteById(id) : undefined));

  useEffect(() => {
    setNote(id ? getNoteById(id) : undefined);
  }, [id]);

  useEffect(() => {
    const unsub = subscribe(() => {
      if (id) setNote(getNoteById(id));
    });
    return unsub;
  }, [id]);

  return [note, setNote] as const;
}

/**
 * NoteEditor handles editing title and content with debounced updates.
 */
export default function NoteEditor({ noteId, onDeleted }: Props) {
  const [note] = useNote(noteId);
  const [title, setTitle] = useState(note?.title ?? "");
  const [content, setContent] = useState(note?.content ?? "");

  useEffect(() => {
    setTitle(note?.title ?? "");
    setContent(note?.content ?? "");
    // including title/content from the current note ensures the effect updates when note data changes
  }, [note?.id, note?.title, note?.content]); // reset fields when switching or when incoming content changes

  // Debounced saving: depends on current editable fields and note id
  useEffect(() => {
    if (!note?.id) return;
    const handle = setTimeout(() => {
      updateNote(note.id, { title, content });
    }, 300);
    return () => clearTimeout(handle);
  }, [note?.id, title, content]);

  const isEmpty = useMemo(() => !note?.id, [note?.id]);

  const onDelete = () => {
    if (!note?.id) return;
    deleteNote(note.id);
    onDeleted();
  };

  if (isEmpty) {
    return (
      <div className="h-full flex items-center justify-center p-12">
        <div className="text-center max-w-md">
          <h2 className="text-xl font-semibold mb-1">No note selected</h2>
          <p className="text-sm text-gray-500">
            Choose a note from the left, or create a new one to start writing.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="ocean-gradient px-4 py-3 border-b border-black/5 flex items-center gap-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note title"
          aria-label="Note title"
          className="w-full rounded-md border border-black/10 bg-white px-3 py-2 text-base font-medium focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
        />
        <ToolbarButton variant="danger" onClick={onDelete} aria-label="Delete note">
          Delete
        </ToolbarButton>
      </div>
      <div className="flex-1 overflow-auto">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Start typing your note..."
          aria-label="Note content"
          className="w-full h-full min-h-[400px] p-4 text-sm resize-none focus:outline-none"
        />
      </div>
    </div>
  );
}
