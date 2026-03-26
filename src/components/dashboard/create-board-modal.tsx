"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createBoardSchema, type CreateBoardInput } from "@/lib/validations/board";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";
import type { BoardSummary } from "@/types";

interface CreateBoardModalProps {
  open: boolean;
  onClose: () => void;
  onCreated: (board: BoardSummary) => void;
}

const COLORS = [
  "#3B82F6", "#8b5cf6", "#ec4899", "#ef4444",
  "#f59e0b", "#10b981", "#06b6d4", "#6366f1",
  "#84cc16", "#f97316", "#64748b", "#0f172a",
];

export function CreateBoardModal({ open, onClose, onCreated }: CreateBoardModalProps) {
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<CreateBoardInput>({
    resolver: zodResolver(createBoardSchema),
    defaultValues: { background: COLORS[0] },
  });

  async function onSubmit(data: CreateBoardInput) {
    setLoading(true);
    try {
      const res = await fetch("/api/boards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, background: selectedColor }),
      });
      if (!res.ok) throw new Error("Failed to create board");
      const board = await res.json();
      onCreated(board);
      toast.success("Board created!");
      reset();
      onClose();
    } catch {
      toast.error("Failed to create board");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Create new board" size="sm">
      <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
        <div
          className="h-24 rounded-xl flex items-end p-3 transition-all duration-150"
          style={{ background: `linear-gradient(135deg, ${selectedColor}dd, ${selectedColor}66)` }}
        >
          <span className="text-sm font-bold text-white/90">Board preview</span>
        </div>

        <div>
          <p className="text-xs font-medium text-slate-600 mb-2">Board color</p>
          <div className="flex flex-wrap gap-2">
            {COLORS.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => setSelectedColor(color)}
                className={cn(
                  "h-7 w-7 rounded-lg transition-all duration-150",
                  selectedColor === color && "ring-2 ring-offset-2 ring-slate-400 scale-110"
                )}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>

        <Input
          label="Board title"
          placeholder="e.g. Product Roadmap"
          error={errors.title?.message}
          {...register("title")}
          autoFocus
        />

        <Input
          label="Description (optional)"
          placeholder="What's this board for?"
          {...register("description")}
        />

        <div className="flex gap-3 pt-2">
          <Button type="button" variant="secondary" className="flex-1" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" className="flex-1" disabled={loading}>
            {loading ? "Creating..." : "Create board"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
