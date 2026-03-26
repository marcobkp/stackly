"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sidebar } from "@/components/layout/sidebar";
import { CreateBoardModal } from "@/components/dashboard/create-board-modal";
import type { BoardSummary } from "@/types";

interface DashboardShellProps {
  boards: BoardSummary[];
  children: React.ReactNode;
}

export function DashboardShell({ boards: initialBoards, children }: DashboardShellProps) {
  const router = useRouter();
  const [boards, setBoards] = useState(initialBoards);
  const [createOpen, setCreateOpen] = useState(false);

  return (
    <div className="flex flex-1 min-h-0">
      <Sidebar
        boards={boards}
        onCreateBoard={() => setCreateOpen(true)}
      />
      <main className="flex-1 overflow-auto">
        {children}
      </main>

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
