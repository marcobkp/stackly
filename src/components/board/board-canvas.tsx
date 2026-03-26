"use client";

import { useCallback, useState } from "react";
import {
  DndContext, DragEndEvent, DragOverEvent, DragStartEvent,
  DragOverlay, PointerSensor, useSensor, useSensors,
  closestCorners, MouseSensor, TouchSensor,
} from "@dnd-kit/core";
import { SortableContext, horizontalListSortingStrategy, arrayMove } from "@dnd-kit/sortable";
import { createPortal } from "react-dom";
import { Column } from "./column";
import { CardItem } from "./card-item";
import { AddColumnForm } from "./add-column-form";
import { CardDetailModal } from "./card-detail-modal";
import { useBoardStore } from "@/store/board-store";
import type { CardWithRelations, ColumnWithCards } from "@/types";
import toast from "react-hot-toast";

interface BoardCanvasProps {
  boardId: string;
}

export function BoardCanvas({ boardId }: BoardCanvasProps) {
  const { board, moveCard, reorderColumns, takeSnapshot, rollback } = useBoardStore();
  const [activeCard, setActiveCard] = useState<CardWithRelations | null>(null);
  const [activeColumn, setActiveColumn] = useState<ColumnWithCards | null>(null);

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 150, tolerance: 5 } })
  );

  const handleDragStart = useCallback((event: DragStartEvent) => {
    takeSnapshot();
    const { data } = event.active;
    if (data.current?.type === "card") setActiveCard(data.current.card);
    if (data.current?.type === "column") setActiveColumn(data.current.column);
  }, [takeSnapshot]);

  const handleDragOver = useCallback((event: DragOverEvent) => {
    const { active, over } = event;
    if (!over || !board) return;

    const activeData = active.data.current;
    const overData = over.data.current;

    if (activeData?.type !== "card") return;

    const activeCardObj = activeData.card as CardWithRelations;
    const fromColumnId = activeCardObj.columnId;

    if (overData?.type === "card") {
      const toColumnId = overData.card.columnId;
      if (fromColumnId !== toColumnId) {
        moveCard(activeCardObj.id, toColumnId, overData.card.order - 0.5);
      }
      return;
    }

    if (overData?.type === "column") {
      const toColumnId = overData.column.id;
      if (fromColumnId !== toColumnId) {
        moveCard(activeCardObj.id, toColumnId, 999);
      }
      return;
    }

    const toColumn = board.columns.find((c) => c.id === over.id);
    if (toColumn && fromColumnId !== toColumn.id) {
      moveCard(activeCardObj.id, toColumn.id, 999);
    }
  }, [board, moveCard]);

  const handleDragEnd = useCallback(async (event: DragEndEvent) => {
    setActiveCard(null);
    setActiveColumn(null);

    const { active, over } = event;
    if (!over || !board) return;

    const activeData = active.data.current;
    const overData = over.data.current;

    if (activeData?.type === "column") {
      const fromIdx = board.columns.findIndex((c) => c.id === active.id);
      const toIdx = board.columns.findIndex((c) => c.id === over.id);
      if (fromIdx !== toIdx) {
        const reordered = arrayMove(board.columns, fromIdx, toIdx).map((col, i) => ({
          ...col, order: i + 1,
        }));
        reorderColumns(reordered);
        try {
          await fetch(`/api/boards/${boardId}/columns/reorder`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ columns: reordered.map((c) => ({ id: c.id, order: c.order })) }),
          });
        } catch {
          rollback();
          toast.error("Failed to reorder columns");
        }
      }
      return;
    }

    if (activeData?.type === "card") {
      const card = activeData.card as CardWithRelations;
      const currentCard = board.columns.flatMap((c) => c.cards).find((c) => c.id === card.id);
      if (!currentCard) return;

      try {
        await fetch(`/api/cards/${card.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ columnId: currentCard.columnId, order: currentCard.order }),
        });
      } catch {
        rollback();
        toast.error("Failed to move card");
      }
    }
  }, [board, boardId, reorderColumns, rollback]);

  if (!board) return null;

  const columnIds = board.columns.map((c) => c.id);

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-4 p-6 overflow-x-auto h-full items-start">
          <SortableContext items={columnIds} strategy={horizontalListSortingStrategy}>
            {board.columns.map((column) => (
              <Column key={column.id} column={column} boardId={boardId} />
            ))}
          </SortableContext>

          <AddColumnForm boardId={boardId} />
        </div>

        {typeof window !== "undefined" &&
          createPortal(
            <DragOverlay dropAnimation={{ duration: 200, easing: "ease" }}>
              {activeCard && <CardItem card={activeCard} isDragOverlay />}
              {activeColumn && <Column column={activeColumn} boardId={boardId} isDragOverlay />}
            </DragOverlay>,
            document.body
          )}
      </DndContext>

      <CardDetailModal />
    </>
  );
}
