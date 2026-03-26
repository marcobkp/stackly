"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { MessageSquare, Send } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import type { CommentWithUser } from "@/types";
import toast from "react-hot-toast";
import { useAppSettings } from "@/lib/i18n/context";

interface CardCommentsProps {
  comments: CommentWithUser[];
  cardId: string;
  onUpdate: (comments: CommentWithUser[]) => void;
}

export function CardComments({ comments, cardId, onUpdate }: CardCommentsProps) {
  const { data: session } = useSession();
  const { t } = useAppSettings();
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!body.trim() || loading) return;

    setLoading(true);
    try {
      const res = await fetch(`/api/cards/${cardId}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ body: body.trim() }),
      });
      if (!res.ok) throw new Error();
      const newComment = await res.json();
      onUpdate([...comments, newComment]);
      setBody("");
    } catch {
      toast.error("Failed to post comment");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <MessageSquare className="h-4 w-4 text-slate-500" />
        <span className="text-sm font-semibold text-slate-700">
          {t("comments")} {comments.length > 0 && <span className="text-slate-400 font-normal">({comments.length})</span>}
        </span>
      </div>

      {comments.length > 0 && (
        <div className="space-y-3">
          {comments.map((comment) => (
            <div key={comment.id} className="flex gap-3">
              <Avatar src={comment.user.image} name={comment.user.name} size="sm" className="shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-sm font-medium text-slate-800">{comment.user.name}</span>
                  <span className="text-xs text-slate-400">{formatDate(comment.createdAt)}</span>
                </div>
                <p className="text-sm text-slate-700 bg-slate-50 rounded-xl px-3 py-2 leading-relaxed">
                  {comment.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex gap-3">
        <Avatar src={session?.user?.image} name={session?.user?.name} size="sm" className="shrink-0 mt-1" />
        <div className="flex-1 space-y-2">
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSubmit(e as any); }
            }}
            placeholder={t("writeComment")}
            rows={2}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none transition-all"
          />
          {body.trim() && (
            <Button type="submit" variant="primary" size="sm" disabled={loading}>
              <Send className="h-3.5 w-3.5" />
              {loading ? t("posting") : t("comment")}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
