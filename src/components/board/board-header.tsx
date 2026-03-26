"use client";

import { useState } from "react";
import { UserPlus, Search } from "lucide-react";
import { Avatar, AvatarGroup } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useBoardStore } from "@/store/board-store";
import { useAppSettings } from "@/lib/i18n/context";

interface BoardHeaderProps {
  boardId: string;
  onInvite?: () => void;
}

export function BoardHeader({ boardId, onInvite }: BoardHeaderProps) {
  const { board, setSearchQuery, searchQuery } = useBoardStore();
  const { t } = useAppSettings();
  const [showSearch, setShowSearch] = useState(false);

  if (!board) return null;

  return (
    <div
      className="flex items-center gap-3 px-6 py-3 border-b border-black/10"
      style={{ backgroundColor: board.background + "22" }}
    >
      <h1 className="text-base font-bold text-slate-900 truncate max-w-xs">{board.title}</h1>
      <div className="h-4 w-px bg-slate-300 hidden sm:block" />
      <AvatarGroup users={board.members.map((m) => m.user)} max={4} size="xs" />

      <div className="ml-auto flex items-center gap-2">
        {showSearch && (
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <input
              type="search"
              placeholder={t("search")}
              className="pl-8 pr-3 py-1.5 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent w-44"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              onBlur={() => { if (!searchQuery) setShowSearch(false); }}
            />
          </div>
        )}
        <Button variant="ghost" size="icon-sm" onClick={() => setShowSearch(!showSearch)}>
          <Search className="h-4 w-4" />
        </Button>
        <Button variant="secondary" size="sm" className="hidden sm:flex" onClick={onInvite}>
          <UserPlus className="h-4 w-4" />
          {t("invite")}
        </Button>
      </div>
    </div>
  );
}
