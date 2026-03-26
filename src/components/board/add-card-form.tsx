"use client";

import { useState, useRef, useEffect } from "react";
import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import { useBoardStore } from "@/store/board-store";
import { useAppSettings } from "@/lib/i18n/context";

interface AddCardFormProps {
  columnId: string;
  boardId: string;
}

export function AddCardForm({ columnId, boardId }: AddCardFormProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { addCard } = useBoardStore();
  const { t } = useAppSettings();

  useEffect(() => {
    if (open) textareaRef.current?.focus();
  }, [open]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || loading) return;
    setLoading(true);
    try {
      const res = await fetch("/api/cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim(), columnId }),
      });
      if (!res.ok) throw new Error();
      const newCard = await res.json();
      addCard(newCard);
      setTitle("");
      setOpen(false);
    } catch {
      toast.error(t("error"));
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSubmit(e as any); }
    if (e.key === "Escape") setOpen(false);
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 w-full rounded-lg px-2 py-1.5 text-sm text-slate-500 hover:bg-slate-200/60 hover:text-slate-700 transition-colors"
      >
        <Plus className="h-4 w-4" />
        {t("addCard")}
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <textarea
        ref={textareaRef}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={t("cardTitle")}
        rows={2}
        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none shadow-card"
      />
      <div className="flex items-center gap-2">
        <Button type="submit" variant="primary" size="sm" disabled={!title.trim() || loading}>
          {t("addCard")}
        </Button>
        <Button type="button" variant="ghost" size="icon-sm" onClick={() => { setOpen(false); setTitle(""); }}>
          <X className="h-4 w-4" />
        </Button>
      </div>
    </form>
  );
}
