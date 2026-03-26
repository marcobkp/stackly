"use client";

import { useEffect, useState } from "react";
import { useBoardStore } from "@/store/board-store";
import { BoardCanvas } from "@/components/board/board-canvas";
import { BoardHeader } from "@/components/board/board-header";
import { InviteModal } from "@/components/board/invite-modal";
import type { BoardWithRelations } from "@/types";

interface BoardViewProps {
  board: BoardWithRelations;
}

export function BoardView({ board }: BoardViewProps) {
  const { setBoard } = useBoardStore();
  const [inviteOpen, setInviteOpen] = useState(false);

  useEffect(() => {
    setBoard(board);
  }, [board, setBoard]);

  return (
    <div
      className="flex flex-col h-full"
      style={{
        background: `linear-gradient(160deg, ${board.background}18 0%, transparent 60%)`,
      }}
    >
      <BoardHeader boardId={board.id} onInvite={() => setInviteOpen(true)} />
      <div className="flex-1 overflow-hidden">
        <BoardCanvas boardId={board.id} />
      </div>
      <InviteModal open={inviteOpen} onClose={() => setInviteOpen(false)} />
    </div>
  );
}
