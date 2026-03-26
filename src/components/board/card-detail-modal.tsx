"use client";

import { useState, useEffect } from "react";
import {
  X, AlignLeft, Calendar, Tag, Users, CheckSquare,
  MessageSquare, Paperclip, Archive, Trash2, Clock,
  AlertCircle, Flag,
} from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { cn, formatDate, isOverdue } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { Badge, PriorityBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CardChecklist } from "./card-checklist";
import { CardComments } from "./card-comments";
import { useUIStore } from "@/store/ui-store";
import { useBoardStore } from "@/store/board-store";
import toast from "react-hot-toast";
import type { CardWithRelations } from "@/types";
import { useAppSettings } from "@/lib/i18n/context";

export function CardDetailModal() {
  const { isCardModalOpen, activeCardId, closeCardModal } = useUIStore();
  const { board, updateCard, deleteCard } = useBoardStore();
  const { t } = useAppSettings();
  const [card, setCard] = useState<CardWithRelations | null>(null);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [isEditingDesc, setIsEditingDesc] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!activeCardId || !board) return;
    const found = board.columns.flatMap((c) => c.cards).find((c) => c.id === activeCardId);
    if (found) {
      setCard(found);
      setTitle(found.title);
      setDescription(found.description ?? "");
    }
  }, [activeCardId, board]);

  async function saveTitle() {
    if (!card || !title.trim() || title === card.title) { setIsEditingTitle(false); return; }
    try {
      await fetch(`/api/cards/${card.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim() }),
      });
      updateCard(card.id, { title: title.trim() });
      setCard((prev) => prev ? { ...prev, title: title.trim() } : prev);
    } catch { toast.error("Failed to update title"); }
    setIsEditingTitle(false);
  }

  async function saveDescription() {
    if (!card) return;
    try {
      await fetch(`/api/cards/${card.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description }),
      });
      updateCard(card.id, { description });
      setCard((prev) => prev ? { ...prev, description } : prev);
    } catch { toast.error("Failed to update description"); }
    setIsEditingDesc(false);
  }

  async function handleDelete() {
    if (!card) return;
    if (!confirm(`Delete "${card.title}"? This cannot be undone.`)) return;
    try {
      await fetch(`/api/cards/${card.id}`, { method: "DELETE" });
      deleteCard(card.id);
      closeCardModal();
    } catch { toast.error("Failed to delete card"); }
  }

  if (!card) return null;

  const overdue = isOverdue(card.dueDate);
  const column = board?.columns.find((c) => c.id === card.columnId);

  return (
    <Dialog.Root open={isCardModalOpen} onOpenChange={(o) => !o && closeCardModal()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[90vh] bg-white rounded-2xl shadow-modal border border-slate-100 flex flex-col focus:outline-none">
          <Dialog.Title className="sr-only">{card.title}</Dialog.Title>
          <Dialog.Description className="sr-only">{card.description ?? "Card details"}</Dialog.Description>
          <div className="flex items-start gap-3 px-6 pt-6 pb-0">
            <div className="flex-1 min-w-0">
              {isEditingTitle ? (
                <textarea
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  onBlur={saveTitle}
                  onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); saveTitle(); } if (e.key === "Escape") { setTitle(card.title); setIsEditingTitle(false); } }}
                  className="w-full text-lg font-bold text-slate-900 resize-none border-0 p-0 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded"
                  rows={2}
                  autoFocus
                />
              ) : (
                <button
                  onClick={() => setIsEditingTitle(true)}
                  className="text-left text-lg font-bold text-slate-900 hover:text-primary-600 transition-colors"
                >
                  {card.title}
                </button>
              )}
              {column && (
                <p className="text-xs text-slate-400 mt-1">{t("inList")} <span className="font-medium text-slate-600">{column.title}</span></p>
              )}
            </div>
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon-sm" className="shrink-0 mt-1">
                <X className="h-4 w-4" />
              </Button>
            </Dialog.Close>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="flex gap-6 px-6 py-5">
              <div className="flex-1 min-w-0 space-y-6">
                {card.labels.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {card.labels.map((label) => (
                      <span
                        key={label.id}
                        className="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium text-white"
                        style={{ backgroundColor: label.color }}
                      >
                        {label.name}
                      </span>
                    ))}
                  </div>
                )}

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <AlignLeft className="h-4 w-4 text-slate-500" />
                    <span className="text-sm font-semibold text-slate-700">{t("description")}</span>
                  </div>
                  {isEditingDesc ? (
                    <div className="space-y-2">
                      <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder={t("addDescription")}
                        rows={5}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                        autoFocus
                      />
                      <div className="flex gap-2">
                        <Button variant="primary" size="sm" onClick={saveDescription}>{t("save")}</Button>
                        <Button variant="ghost" size="sm" onClick={() => { setDescription(card.description ?? ""); setIsEditingDesc(false); }}>{t("cancel")}</Button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => setIsEditingDesc(true)}
                      className="w-full text-left px-3 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors min-h-[80px]"
                    >
                      {description ? (
                        <p className="text-sm text-slate-700 whitespace-pre-wrap">{description}</p>
                      ) : (
                        <p className="text-sm text-slate-400">{t("addDescription")}</p>
                      )}
                    </button>
                  )}
                </div>

                {card.checklists.length > 0 && (
                  <CardChecklist
                    checklists={card.checklists}
                    cardId={card.id}
                    onUpdate={(checklists) => setCard((prev) => prev ? { ...prev, checklists } : prev)}
                  />
                )}

                <CardComments
                  comments={card.comments ?? []}
                  cardId={card.id}
                  onUpdate={(comments) => setCard((prev) => prev ? { ...prev, comments } : prev)}
                />
              </div>

              <div className="w-44 shrink-0 space-y-2">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">{t("description")}</p>

                <div>
                  <p className="text-xs text-slate-500 mb-1">{t("priority")}</p>
                  <PriorityBadge priority={card.priority} />
                </div>

                {card.dueDate && (
                  <div>
                    <p className="text-xs text-slate-500 mb-1">{t("dueDate")}</p>
                    <div className={cn("flex items-center gap-1 text-xs font-medium", overdue ? "text-red-600" : "text-slate-700")}>
                      {overdue && <AlertCircle className="h-3 w-3" />}
                      {formatDate(card.dueDate)}
                    </div>
                  </div>
                )}

                {card.assignees.length > 0 && (
                  <div>
                    <p className="text-xs text-slate-500 mb-1.5">{t("assignees")}</p>
                    <div className="flex flex-col gap-1.5">
                      {card.assignees.map((user) => (
                        <div key={user.id} className="flex items-center gap-1.5">
                          <Avatar src={user.image} name={user.name} size="xs" />
                          <span className="text-xs text-slate-700 truncate">{user.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-2 space-y-1 border-t border-slate-100">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-red-500 hover:bg-red-50 hover:text-red-600"
                    onClick={handleDelete}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    {t("deleteCard")}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
