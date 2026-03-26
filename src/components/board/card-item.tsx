"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Calendar, MessageSquare, Paperclip, CheckSquare, AlertCircle } from "lucide-react";
import { cn, formatDate, isOverdue } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { useUIStore } from "@/store/ui-store";
import type { CardWithRelations } from "@/types";

interface CardItemProps {
  card: CardWithRelations;
  isDragOverlay?: boolean;
}

const priorityDotColors: Record<string, string> = {
  NONE: "bg-slate-300",
  LOW: "bg-sky-400",
  MEDIUM: "bg-amber-400",
  HIGH: "bg-orange-500",
  URGENT: "bg-red-500",
};

export function CardItem({ card, isDragOverlay }: CardItemProps) {
  const { openCardModal } = useUIStore();
  const {
    attributes, listeners, setNodeRef, transform, transition, isDragging,
  } = useSortable({
    id: card.id,
    data: { type: "card", card, columnId: card.columnId },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const overdue = isOverdue(card.dueDate);
  const totalChecklist = card.checklists.reduce((acc, cl) => acc + cl.items.length, 0);
  const completedChecklist = card.checklists.reduce(
    (acc, cl) => acc + cl.items.filter((i) => i.isCompleted).length, 0
  );
  const commentCount = card.comments?.length ?? (card as any)._count?.comments ?? 0;
  const attachmentCount = card.attachments?.length ?? (card as any)._count?.attachments ?? 0;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={cn(
        "group bg-white rounded-xl border border-slate-200 shadow-card p-3 cursor-grab active:cursor-grabbing",
        "hover:shadow-md hover:-translate-y-0.5 transition-all duration-150",
        isDragging && "opacity-30",
        isDragOverlay && "rotate-1 scale-105 shadow-modal opacity-95 cursor-grabbing"
      )}
      onClick={(e) => {
        if (isDragOverlay) return;
        e.stopPropagation();
        openCardModal(card.id);
      }}
    >
      {card.labels.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {card.labels.map((label) => (
            <span
              key={label.id}
              className="h-1.5 w-8 rounded-full"
              style={{ backgroundColor: label.color }}
              title={label.name}
            />
          ))}
        </div>
      )}

      <div className="flex items-start gap-2">
        {card.priority !== "NONE" && (
          <span
            className={cn(
              "mt-1 h-2 w-2 rounded-full shrink-0",
              priorityDotColors[card.priority] ?? "bg-slate-300"
            )}
          />
        )}
        <p className="text-sm font-medium text-slate-800 leading-snug flex-1">{card.title}</p>
      </div>

      {card.dueDate && (
        <div
          className={cn(
            "mt-2 inline-flex items-center gap-1 text-xs rounded-md px-1.5 py-0.5 font-medium",
            overdue
              ? "bg-red-50 text-red-600"
              : "bg-slate-50 text-slate-500"
          )}
        >
          {overdue && <AlertCircle className="h-3 w-3" />}
          <Calendar className="h-3 w-3" />
          {formatDate(card.dueDate)}
        </div>
      )}

      <div className="flex items-center justify-between mt-2.5">
        <div className="flex items-center gap-2.5 text-slate-400">
          {commentCount > 0 && (
            <span className="flex items-center gap-1 text-xs">
              <MessageSquare className="h-3.5 w-3.5" />
              {commentCount}
            </span>
          )}
          {attachmentCount > 0 && (
            <span className="flex items-center gap-1 text-xs">
              <Paperclip className="h-3.5 w-3.5" />
              {attachmentCount}
            </span>
          )}
          {totalChecklist > 0 && (
            <span className={cn(
              "flex items-center gap-1 text-xs",
              completedChecklist === totalChecklist && "text-emerald-500"
            )}>
              <CheckSquare className="h-3.5 w-3.5" />
              {completedChecklist}/{totalChecklist}
            </span>
          )}
        </div>

        {card.assignees.length > 0 && (
          <div className="flex -space-x-1.5">
            {card.assignees.slice(0, 3).map((user) => (
              <Avatar key={user.id} src={user.image} name={user.name} size="xs" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
