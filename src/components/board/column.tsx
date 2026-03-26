"use client";

import { useState } from "react";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { MoreHorizontal, Pencil, Trash2, GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { CardItem } from "./card-item";
import { AddCardForm } from "./add-card-form";
import { useBoardStore } from "@/store/board-store";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuTrigger, DropdownMenuSeparator,
} from "@/components/ui/dropdown";
import toast from "react-hot-toast";
import type { ColumnWithCards } from "@/types";
import { useAppSettings } from "@/lib/i18n/context";

interface ColumnProps {
  column: ColumnWithCards;
  boardId: string;
  isDragOverlay?: boolean;
}

export function Column({ column, boardId, isDragOverlay }: ColumnProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(column.title);
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const { updateColumn, deleteColumn } = useBoardStore();
  const { t } = useAppSettings();

  const { setNodeRef: setDropRef, isOver } = useDroppable({ id: column.id });

  const {
    attributes, listeners, setNodeRef: setSortRef,
    transform, transition, isDragging,
  } = useSortable({
    id: column.id,
    data: { type: "column", column },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const cardIds = column.cards.map((c) => c.id);

  async function handleRename() {
    if (!title.trim() || title === column.title) {
      setTitle(column.title);
      setIsEditing(false);
      return;
    }
    try {
      await fetch(`/api/boards/${boardId}/columns/${column.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim() }),
      });
      updateColumn(column.id, { title: title.trim() });
    } catch {
      toast.error("Failed to rename column");
      setTitle(column.title);
    }
    setIsEditing(false);
  }

  async function handleDelete() {
    try {
      await fetch(`/api/boards/${boardId}/columns/${column.id}`, { method: "DELETE" });
      deleteColumn(column.id);
    } catch {
      toast.error("Failed to delete column");
    }
  }

  return (
    <div
      ref={setSortRef}
      style={style}
      className={cn(
        "w-72 shrink-0 flex flex-col rounded-xl bg-slate-100 max-h-full",
        isDragging && "opacity-40",
        isDragOverlay && "rotate-1 shadow-modal opacity-95",
      )}
    >
      <div className="flex items-center gap-2 px-3 pt-3 pb-2">
        <button
          {...attributes}
          {...listeners}
          className="text-slate-400 hover:text-slate-600 cursor-grab active:cursor-grabbing touch-none"
        >
          <GripVertical className="h-4 w-4" />
        </button>

        {isEditing ? (
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleRename}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleRename();
              if (e.key === "Escape") { setTitle(column.title); setIsEditing(false); }
            }}
            className="flex-1 text-sm font-semibold bg-white border border-primary-300 rounded-md px-2 py-0.5 focus:outline-none focus:ring-2 focus:ring-primary-500"
            autoFocus
          />
        ) : (
          <button
            className="flex-1 text-left text-sm font-semibold text-slate-800 hover:text-slate-900 truncate"
            onDoubleClick={() => setIsEditing(true)}
          >
            {column.title}
          </button>
        )}

        <span className="text-xs font-medium text-slate-400 bg-slate-200 rounded-full px-2 py-0.5 shrink-0">
          {column.cards.length}
        </span>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon-sm" className="shrink-0 text-slate-400">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setIsEditing(true)} className="gap-2">
              <Pencil className="h-3.5 w-3.5" /> {t("rename")}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem destructive onClick={handleDelete} className="gap-2">
              <Trash2 className="h-3.5 w-3.5" /> {t("deleteColumn")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div
        ref={setDropRef}
        className={cn(
          "flex-1 overflow-y-auto px-3 pb-2 space-y-2 min-h-[4px]",
          isOver && "bg-primary-50/50"
        )}
      >
        <SortableContext items={cardIds} strategy={verticalListSortingStrategy}>
          {column.cards.map((card) => (
            <CardItem key={card.id} card={card} />
          ))}
        </SortableContext>
        {column.cards.length === 0 && !isOver && (
          <div className="flex items-center justify-center h-16 border-2 border-dashed border-slate-200 rounded-xl text-xs text-slate-400">
            {t("dropCardsHere")}
          </div>
        )}
      </div>

      <div className="px-3 pb-3">
        <AddCardForm columnId={column.id} boardId={boardId} />
      </div>
    </div>
  );
}
