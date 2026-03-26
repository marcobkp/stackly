"use client";

import { useState } from "react";
import { UserPlus, X, Loader2 } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useBoardStore } from "@/store/board-store";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";

interface InviteModalProps {
  open: boolean;
  onClose: () => void;
}

export function InviteModal({ open, onClose }: InviteModalProps) {
  const { board, addMember, removeMember } = useBoardStore();
  const { data: session } = useSession();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [removingId, setRemovingId] = useState<string | null>(null);

  if (!board) return null;

  const currentUserId = (session?.user as any)?.id;
  const isOwner = board.ownerId === currentUserId;

  async function handleInvite(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/boards/${board!.id}/members`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error ?? "Failed to invite");
      } else {
        addMember(data);
        setEmail("");
        toast.success("Member added");
      }
    } catch {
      toast.error("Failed to invite");
    } finally {
      setLoading(false);
    }
  }

  async function handleRemove(memberId: string) {
    setRemovingId(memberId);
    try {
      const res = await fetch(`/api/boards/${board!.id}/members/${memberId}`, { method: "DELETE" });
      if (res.ok) {
        removeMember(memberId);
        toast.success("Member removed");
      } else {
        toast.error("Failed to remove member");
      }
    } catch {
      toast.error("Failed to remove member");
    } finally {
      setRemovingId(null);
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Members" size="sm">
      <div className="px-6 pb-6 pt-4 space-y-4">
        {isOwner && (
          <form onSubmit={handleInvite} className="flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="input flex-1"
              disabled={loading}
            />
            <Button type="submit" variant="primary" size="sm" disabled={loading || !email.trim()}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4" />}
              Invite
            </Button>
          </form>
        )}

        <div className="space-y-2">
          <div className="flex items-center gap-3 py-1">
            <Avatar src={board.owner.image} name={board.owner.name} size="sm" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-800 truncate">{board.owner.name}</p>
              <p className="text-xs text-slate-400 truncate">{board.owner.email}</p>
            </div>
            <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">Owner</span>
          </div>

          {board.members.filter((m) => m.userId !== board.ownerId).map((m) => (
            <div key={m.id} className="flex items-center gap-3 py-1">
              <Avatar src={m.user.image} name={m.user.name} size="sm" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-800 truncate">{m.user.name}</p>
                <p className="text-xs text-slate-400 truncate">{m.user.email}</p>
              </div>
              <span className="text-xs text-slate-500 capitalize mr-2">{m.role.toLowerCase()}</span>
              {isOwner && (
                <button
                  onClick={() => handleRemove(m.id)}
                  disabled={removingId === m.id}
                  className="text-slate-400 hover:text-red-500 transition-colors disabled:opacity-50"
                >
                  {removingId === m.id
                    ? <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    : <X className="h-3.5 w-3.5" />
                  }
                </button>
              )}
            </div>
          ))}

          {board.members.filter((m) => m.userId !== board.ownerId).length === 0 && (
            <p className="text-sm text-slate-400 text-center py-2">No members yet. Invite someone!</p>
          )}
        </div>
      </div>
    </Modal>
  );
}
