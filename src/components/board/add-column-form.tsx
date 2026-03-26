"use client";

import { useState, useRef, useEffect } from "react";
import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBoardStore } from "@/store/board-store";
import { useAppSettings } from "@/lib/i18n/context";
import toast from "react-hot-toast";

interface AddColumnFormProps {
  boardId: string;
}

export function AddColumnForm({ boardId }: AddColumnFormProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { addColumn, board } = useBoardStore();
  const { t } = useAppSettings();

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || loading) return;
    setLoading(true);
    try {
      const maxOrder = board?.columns.length
        ? Math.max(...board.columns.map((c) => c.order)) + 1
        : 1;
      const res = await fetch(`/api/boards/${boardId}/columns`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim(), order: maxOrder }),
      });
      if (!res.ok) throw new Error();
      const newColumn = await res.json();
      addColumn({ ...newColumn, cards: [] });
      setTitle("");
      setOpen(false);
    } catch {
      toast.error(t("error"));
    } finally {
      setLoading(false);
    }
  }

  if (!open) {
    return (
      <div className="w-72 shrink-0">
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 w-full rounded-xl px-4 py-3 text-sm font-medium text-slate-700 bg-black/10 hover:bg-black/15 backdrop-blur-sm transition-colors border border-black/10"
        >
          <Plus className="h-4 w-4" />
          {t("addAnotherList")}
        </button>
      </div>
    );
  }

  return (
    <div className="w-72 shrink-0 bg-slate-100 rounded-xl p-3 space-y-2">
      <form onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
          placeholder={t("listName")}
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent shadow-sm"
        />
        <div className="flex items-center gap-2 mt-2">
          <Button type="submit" variant="primary" size="sm" disabled={!title.trim() || loading}>
            {t("addList")}
          </Button>
          <Button type="button" variant="ghost" size="icon-sm" onClick={() => { setOpen(false); setTitle(""); }}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </form>
    </div>
  );
}
