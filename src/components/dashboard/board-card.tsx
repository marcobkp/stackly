"use client";

import Link from "next/link";
import { Users, Columns3, MoreHorizontal, Trash2, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { AvatarGroup } from "@/components/ui/avatar";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuTrigger, DropdownMenuSeparator,
} from "@/components/ui/dropdown";
import { Button } from "@/components/ui/button";
import type { BoardSummary } from "@/types";
import toast from "react-hot-toast";

interface BoardCardProps {
  board: BoardSummary;
  onDelete: (id: string) => void;
}

export function BoardCard({ board, onDelete }: BoardCardProps) {
  async function handleDelete(e: React.MouseEvent) {
    e.preventDefault();
    if (!confirm(`Delete board "${board.title}"? This cannot be undone.`)) return;
    try {
      await fetch(`/api/boards/${board.id}`, { method: "DELETE" });
      onDelete(board.id);
      toast.success("Board deleted");
    } catch {
      toast.error("Failed to delete board");
    }
  }

  return (
    <div className="group relative bg-white rounded-2xl border border-slate-200 shadow-card hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 overflow-hidden">
      <Link href={`/board/${board.id}`}>
        <div
          className="h-20 flex items-end p-3"
          style={{
            background: `linear-gradient(135deg, ${board.background}dd, ${board.background}88)`,
          }}
        >
          <span className="text-base font-bold text-white drop-shadow-sm line-clamp-2 leading-tight">
            {board.title}
          </span>
        </div>
      </Link>

      <div className="p-4">
        {board.description && (
          <p className="text-xs text-slate-500 mb-3 line-clamp-2">{board.description}</p>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <Columns3 className="h-3.5 w-3.5" />
              {board._count.columns}
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5" />
              {board._count.members}
            </span>
          </div>

          <AvatarGroup
            users={board.members.slice(0, 3).map((m) => m.user)}
            max={3}
            size="xs"
          />
        </div>
      </div>

      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon-sm" className="bg-white/80 backdrop-blur-sm hover:bg-white">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link href={`/board/${board.id}/settings`} className="gap-2 cursor-pointer">
                <Settings className="h-3.5 w-3.5" /> Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem destructive className="gap-2 cursor-pointer" onClick={handleDelete}>
              <Trash2 className="h-3.5 w-3.5" /> Delete board
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
