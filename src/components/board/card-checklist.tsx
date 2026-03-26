"use client";

import { useState } from "react";
import { CheckSquare, Plus, X, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { ChecklistWithItems } from "@/types";
import toast from "react-hot-toast";

interface ChecklistProps {
  checklists: ChecklistWithItems[];
  cardId: string;
  onUpdate: (checklists: ChecklistWithItems[]) => void;
}

export function CardChecklist({ checklists, cardId, onUpdate }: ChecklistProps) {
  const [addingItem, setAddingItem] = useState<string | null>(null);
  const [newItemText, setNewItemText] = useState("");

  const totalItems = checklists.reduce((acc, cl) => acc + cl.items.length, 0);
  const completedItems = checklists.reduce(
    (acc, cl) => acc + cl.items.filter((i) => i.isCompleted).length, 0
  );
  const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

  async function toggleItem(checklistId: string, itemId: string, isCompleted: boolean) {
    try {
      await fetch(`/api/checklists/${checklistId}/items/${itemId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isCompleted: !isCompleted }),
      });
      const updated = checklists.map((cl) =>
        cl.id === checklistId
          ? { ...cl, items: cl.items.map((item) => item.id === itemId ? { ...item, isCompleted: !isCompleted } : item) }
          : cl
      );
      onUpdate(updated);
    } catch {
      toast.error("Failed to update item");
    }
  }

  async function addItem(checklistId: string) {
    if (!newItemText.trim()) return;
    try {
      const res = await fetch(`/api/checklists/${checklistId}/items`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: newItemText.trim() }),
      });
      const newItem = await res.json();
      const updated = checklists.map((cl) =>
        cl.id === checklistId ? { ...cl, items: [...cl.items, newItem] } : cl
      );
      onUpdate(updated);
      setNewItemText("");
      setAddingItem(null);
    } catch {
      toast.error("Failed to add item");
    }
  }

  if (checklists.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-3">
        <CheckSquare className="h-4 w-4 text-slate-500" />
        <span className="text-sm font-semibold text-slate-700">Checklist</span>
        <span className="ml-auto text-xs text-slate-500">{completedItems}/{totalItems}</span>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-500 w-8 text-right">{progress}%</span>
        <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className={cn(
              "h-full rounded-full transition-all duration-300",
              progress === 100 ? "bg-emerald-500" : "bg-primary-500"
            )}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {checklists.map((checklist) => (
        <div key={checklist.id} className="space-y-1.5">
          {checklist.items.map((item) => (
            <label key={item.id} className="flex items-start gap-2.5 cursor-pointer group/item">
              <button
                onClick={() => toggleItem(checklist.id, item.id, item.isCompleted)}
                className={cn(
                  "mt-0.5 h-4 w-4 rounded border-2 flex items-center justify-center shrink-0 transition-colors",
                  item.isCompleted
                    ? "bg-emerald-500 border-emerald-500"
                    : "border-slate-300 group-hover/item:border-slate-400"
                )}
              >
                {item.isCompleted && <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />}
              </button>
              <span
                className={cn(
                  "text-sm text-slate-700 leading-snug",
                  item.isCompleted && "line-through text-slate-400"
                )}
              >
                {item.text}
              </span>
            </label>
          ))}

          {addingItem === checklist.id ? (
            <div className="flex gap-2 mt-2">
              <input
                value={newItemText}
                onChange={(e) => setNewItemText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") addItem(checklist.id);
                  if (e.key === "Escape") setAddingItem(null);
                }}
                placeholder="Add an item..."
                className="flex-1 text-sm border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary-500"
                autoFocus
              />
              <Button variant="primary" size="sm" onClick={() => addItem(checklist.id)}>Add</Button>
              <Button variant="ghost" size="icon-sm" onClick={() => setAddingItem(null)}><X className="h-3.5 w-3.5" /></Button>
            </div>
          ) : (
            <button
              onClick={() => setAddingItem(checklist.id)}
              className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-700 mt-1 transition-colors"
            >
              <Plus className="h-3.5 w-3.5" /> Add item
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
