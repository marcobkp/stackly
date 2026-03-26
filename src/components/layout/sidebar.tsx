"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard, Plus, ChevronLeft, ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppSettings } from "@/lib/i18n/context";
import type { BoardSummary } from "@/types";

interface SidebarProps {
  boards: BoardSummary[];
  onCreateBoard: () => void;
}

export function Sidebar({ boards, onCreateBoard }: SidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const { t } = useAppSettings();

  return (
    <aside
      className={cn(
        "relative flex flex-col bg-white border-r border-slate-200 transition-all duration-200 shrink-0",
        collapsed ? "w-16" : "w-60"
      )}
    >
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-6 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-white border border-slate-200 text-slate-400 hover:text-slate-600 shadow-sm transition-colors"
      >
        {collapsed ? <ChevronRight className="h-3 w-3" /> : <ChevronLeft className="h-3 w-3" />}
      </button>

      <div className="flex flex-col flex-1 overflow-hidden p-3 gap-1">
        <NavItem href="/dashboard" icon={<LayoutDashboard className="h-4 w-4" />} label={t("dashboard")} collapsed={collapsed} active={pathname === "/dashboard"} />

        {!collapsed && (
          <div className="mt-4 mb-1 px-2">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{t("boards")}</p>
          </div>
        )}

        {collapsed && <div className="my-2 h-px bg-slate-100" />}

        <div className="flex-1 overflow-y-auto space-y-0.5">
          {boards.map((board) => (
            <BoardNavItem
              key={board.id}
              board={board}
              collapsed={collapsed}
              active={pathname === `/board/${board.id}`}
            />
          ))}
        </div>

        <div className="mt-auto pt-3 border-t border-slate-100">
          <button
            onClick={onCreateBoard}
            className={cn(
              "flex items-center gap-2 w-full rounded-lg px-2 py-2 text-sm text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors",
              collapsed && "justify-center"
            )}
          >
            <Plus className="h-4 w-4 shrink-0" />
            {!collapsed && <span>{t("newBoard")}</span>}
          </button>
        </div>
      </div>
    </aside>
  );
}

function NavItem({
  href, icon, label, collapsed, active,
}: {
  href: string; icon: React.ReactNode; label: string; collapsed: boolean; active: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm font-medium transition-colors",
        active
          ? "bg-primary-50 text-primary-700"
          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
        collapsed && "justify-center"
      )}
    >
      <span className="shrink-0">{icon}</span>
      {!collapsed && <span>{label}</span>}
    </Link>
  );
}

function BoardNavItem({
  board, collapsed, active,
}: {
  board: BoardSummary; collapsed: boolean; active: boolean;
}) {
  const initial = board.title.charAt(0).toUpperCase();
  const bg = board.background;

  return (
    <Link
      href={`/board/${board.id}`}
      className={cn(
        "flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm transition-colors group",
        active
          ? "bg-slate-100 text-slate-900 font-medium"
          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
        collapsed && "justify-center"
      )}
    >
      <span
        className="h-5 w-5 shrink-0 rounded flex items-center justify-center text-white text-xs font-bold"
        style={{ backgroundColor: bg }}
      >
        {initial}
      </span>
      {!collapsed && (
        <span className="truncate">{board.title}</span>
      )}
    </Link>
  );
}
