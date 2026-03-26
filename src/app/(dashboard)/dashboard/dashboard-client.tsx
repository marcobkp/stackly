"use client";

import { useState } from "react";
import { Plus, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BoardCard } from "@/components/dashboard/board-card";
import { CreateBoardModal } from "@/components/dashboard/create-board-modal";
import type { BoardSummary } from "@/types";
import { useRouter } from "next/navigation";
import { useAppSettings } from "@/lib/i18n/context";

interface DashboardClientProps {
  initialBoards: BoardSummary[];
  userName?: string | null;
}

export function DashboardClient({ initialBoards, userName }: DashboardClientProps) {
  const router = useRouter();
  const { t } = useAppSettings();
  const [boards, setBoards] = useState(initialBoards);
  const [createOpen, setCreateOpen] = useState(false);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? t("goodMorning") : hour < 18 ? t("goodAfternoon") : t("goodEvening");

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {greeting}{userName ? `, ${userName.split(" ")[0]}` : ""}!
          </h1>
          <p className="text-slate-500 mt-1 text-sm">
            {boards.length === 0
              ? t("noBoardsDesc")
              : `${t("boardCount_other").replace("{{count}}", String(boards.length))}`}
          </p>
        </div>
        <Button variant="primary" onClick={() => setCreateOpen(true)}>
          <Plus className="h-4 w-4" />
          {t("newBoard")}
        </Button>
      </div>

      {boards.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="h-16 w-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
            <LayoutDashboard className="h-8 w-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-700 mb-2">{t("noBoardsYet")}</h3>
          <p className="text-slate-500 text-sm mb-6 max-w-xs">{t("noBoardsDesc")}</p>
          <Button variant="primary" onClick={() => setCreateOpen(true)}>
            <Plus className="h-4 w-4" />
            {t("createFirstBoard")}
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {boards.map((board) => (
            <BoardCard
              key={board.id}
              board={board}
              onDelete={(id) => setBoards((prev) => prev.filter((b) => b.id !== id))}
            />
          ))}
          <button
            onClick={() => setCreateOpen(true)}
            className="bg-white rounded-2xl border-2 border-dashed border-slate-200 hover:border-primary-300 hover:bg-primary-50/50 transition-all duration-150 flex flex-col items-center justify-center gap-2 p-8 text-slate-400 hover:text-primary-500 min-h-[160px]"
          >
            <Plus className="h-6 w-6" />
            <span className="text-sm font-medium">{t("newBoard")}</span>
          </button>
        </div>
      )}

      <CreateBoardModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreated={(board) => {
          setBoards((prev) => [board as any, ...prev]);
          router.push(`/board/${board.id}`);
        }}
      />
    </div>
  );
}
