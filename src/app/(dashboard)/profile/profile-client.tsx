"use client";

import { useState } from "react";
import { User, Mail, Calendar, Save, Loader2 } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import toast from "react-hot-toast";
import { useAppSettings } from "@/lib/i18n/context";

interface ProfileClientProps {
  user: { id: string; name: string | null; email: string; image: string | null; createdAt: Date };
}

export function ProfileClient({ user }: ProfileClientProps) {
  const { t } = useAppSettings();
  const [name, setName] = useState(user.name ?? "");
  const [loading, setLoading] = useState(false);

  async function handleSave() {
    setLoading(true);
    try {
      const res = await fetch("/api/users/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      if (!res.ok) throw new Error();
      toast.success(t("success"));
    } catch {
      toast.error(t("error"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{t("profileTitle")}</h1>
        <p className="text-slate-500 text-sm mt-1">{t("profileSubtitle")}</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 space-y-6">
        <div className="flex items-center gap-4">
          <Avatar src={user.image} name={user.name} size="lg" className="h-16 w-16 text-lg" />
          <div>
            <p className="font-semibold text-slate-900">{user.name ?? "—"}</p>
            <p className="text-sm text-slate-500">{user.email}</p>
          </div>
        </div>

        <div className="h-px bg-slate-100" />

        <div className="space-y-4">
          <Input
            label={t("fullName")}
            value={name}
            onChange={(e) => setName(e.target.value)}
            leftIcon={<User className="h-4 w-4" />}
          />
          <Input
            label={t("email")}
            value={user.email}
            disabled
            leftIcon={<Mail className="h-4 w-4" />}
          />
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">{t("memberSince")}</label>
            <div className="flex items-center gap-2 text-sm text-slate-500 px-3 py-2 bg-slate-50 rounded-lg border border-slate-200">
              <Calendar className="h-4 w-4" />
              {formatDate(user.createdAt)}
            </div>
          </div>
        </div>

        <Button variant="primary" onClick={handleSave} disabled={loading || !name.trim()}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {loading ? t("saving") : t("saveChanges")}
        </Button>
      </div>
    </div>
  );
}
