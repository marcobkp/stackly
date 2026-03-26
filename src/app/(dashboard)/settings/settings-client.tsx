"use client";

import { useState, useEffect } from "react";
import {
  Bell, Shield, Palette, Globe, Trash2, LogOut,
  Eye, EyeOff, Save, Loader2, Key, Check,
} from "lucide-react";
import { signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";
import { useAppSettings } from "@/lib/i18n/context";

const LANGUAGES = [
  { code: "af", label: "Afrikaans" },
  { code: "sq", label: "Albanian — Shqip" },
  { code: "am", label: "Amharic — አማርኛ" },
  { code: "ar", label: "Arabic — العربية" },
  { code: "hy", label: "Armenian — Հայերեն" },
  { code: "az", label: "Azerbaijani — Azərbaycanca" },
  { code: "eu", label: "Basque — Euskara" },
  { code: "be", label: "Belarusian — Беларуская" },
  { code: "bn", label: "Bengali — বাংলা" },
  { code: "bs", label: "Bosnian — Bosanski" },
  { code: "bg", label: "Bulgarian — Български" },
  { code: "my", label: "Burmese — မြန်မာ" },
  { code: "ca", label: "Catalan — Català" },
  { code: "zh-CN", label: "Chinese Simplified — 简体中文" },
  { code: "zh-TW", label: "Chinese Traditional — 繁體中文" },
  { code: "hr", label: "Croatian — Hrvatski" },
  { code: "cs", label: "Czech — Čeština" },
  { code: "da", label: "Danish — Dansk" },
  { code: "nl", label: "Dutch — Nederlands" },
  { code: "en-US", label: "English (United States)" },
  { code: "en-GB", label: "English (United Kingdom)" },
  { code: "en-AU", label: "English (Australia)" },
  { code: "eo", label: "Esperanto" },
  { code: "et", label: "Estonian — Eesti" },
  { code: "tl", label: "Filipino — Filipino" },
  { code: "fi", label: "Finnish — Suomi" },
  { code: "fr", label: "French — Français" },
  { code: "fr-CA", label: "French (Canada) — Français (Canada)" },
  { code: "gl", label: "Galician — Galego" },
  { code: "ka", label: "Georgian — ქართული" },
  { code: "de", label: "German — Deutsch" },
  { code: "de-AT", label: "German (Austria) — Deutsch (Österreich)" },
  { code: "el", label: "Greek — Ελληνικά" },
  { code: "gu", label: "Gujarati — ગુજરાતી" },
  { code: "ht", label: "Haitian Creole — Kreyòl ayisyen" },
  { code: "ha", label: "Hausa — Hausa" },
  { code: "he", label: "Hebrew — עברית" },
  { code: "hi", label: "Hindi — हिन्दी" },
  { code: "hu", label: "Hungarian — Magyar" },
  { code: "is", label: "Icelandic — Íslenska" },
  { code: "id", label: "Indonesian — Bahasa Indonesia" },
  { code: "ga", label: "Irish — Gaeilge" },
  { code: "it", label: "Italian — Italiano" },
  { code: "ja", label: "Japanese — 日本語" },
  { code: "jv", label: "Javanese — Basa Jawa" },
  { code: "kn", label: "Kannada — ಕನ್ನಡ" },
  { code: "kk", label: "Kazakh — Қазақша" },
  { code: "km", label: "Khmer — ខ្មែរ" },
  { code: "ko", label: "Korean — 한국어" },
  { code: "ku", label: "Kurdish — Kurdî" },
  { code: "lo", label: "Lao — ລາວ" },
  { code: "lv", label: "Latvian — Latviešu" },
  { code: "lt", label: "Lithuanian — Lietuvių" },
  { code: "lb", label: "Luxembourgish — Lëtzebuergesch" },
  { code: "mk", label: "Macedonian — Македонски" },
  { code: "ms", label: "Malay — Bahasa Melayu" },
  { code: "ml", label: "Malayalam — മലയാളം" },
  { code: "mt", label: "Maltese — Malti" },
  { code: "mr", label: "Marathi — मराठी" },
  { code: "mn", label: "Mongolian — Монгол" },
  { code: "ne", label: "Nepali — नेपाली" },
  { code: "no", label: "Norwegian — Norsk" },
  { code: "fa", label: "Persian — فارسی" },
  { code: "pl", label: "Polish — Polski" },
  { code: "pt-BR", label: "Portuguese (Brazil) — Português (Brasil)" },
  { code: "pt-PT", label: "Portuguese (Portugal) — Português (Portugal)" },
  { code: "pa", label: "Punjabi — ਪੰਜਾਬੀ" },
  { code: "ro", label: "Romanian — Română" },
  { code: "ru", label: "Russian — Русский" },
  { code: "sr", label: "Serbian — Српски" },
  { code: "sk", label: "Slovak — Slovenčina" },
  { code: "sl", label: "Slovenian — Slovenščina" },
  { code: "so", label: "Somali — Soomaali" },
  { code: "es", label: "Spanish — Español" },
  { code: "es-MX", label: "Spanish (Mexico) — Español (México)" },
  { code: "es-AR", label: "Spanish (Argentina) — Español (Argentina)" },
  { code: "sw", label: "Swahili — Kiswahili" },
  { code: "sv", label: "Swedish — Svenska" },
  { code: "ta", label: "Tamil — தமிழ்" },
  { code: "te", label: "Telugu — తెలుగు" },
  { code: "th", label: "Thai — ภาษาไทย" },
  { code: "tr", label: "Turkish — Türkçe" },
  { code: "uk", label: "Ukrainian — Українська" },
  { code: "ur", label: "Urdu — اردو" },
  { code: "uz", label: "Uzbek — O'zbek" },
  { code: "vi", label: "Vietnamese — Tiếng Việt" },
  { code: "cy", label: "Welsh — Cymraeg" },
  { code: "yi", label: "Yiddish — ייִדיש" },
  { code: "yo", label: "Yoruba — Yorùbá" },
  { code: "zu", label: "Zulu — isiZulu" },
];

const DATE_FORMATS = [
  { value: "MM/DD/YYYY", example: "03/26/2026" },
  { value: "DD/MM/YYYY", example: "26/03/2026" },
  { value: "YYYY-MM-DD", example: "2026-03-26" },
  { value: "DD MMM YYYY", example: "26 Mar 2026" },
  { value: "MMM DD, YYYY", example: "Mar 26, 2026" },
];

export function SettingsClient() {
  const { t } = useAppSettings();
  const [activeSection, setActiveSection] = useState("notifications");
  const [notifSettings, setNotifSettings] = useState<any>(null);
  const [loadingSettings, setLoadingSettings] = useState(true);

  const NAV = [
    { id: "notifications", label: t("notificationsSection"), icon: Bell },
    { id: "security", label: t("securitySection"), icon: Shield },
    { id: "appearance", label: t("appearanceSection"), icon: Palette },
    { id: "language", label: t("languageSection"), icon: Globe },
  ];

  useEffect(() => {
    fetch("/api/users/settings")
      .then((r) => r.json())
      .then((s) => setNotifSettings(s))
      .finally(() => setLoadingSettings(false));
  }, []);

  async function saveSetting(patch: Record<string, any>) {
    const res = await fetch("/api/users/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (!res.ok) throw new Error("Failed to save");
    const updated = await res.json();
    setNotifSettings(updated);
    return updated;
  }

  if (loadingSettings) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-6 w-6 animate-spin text-slate-400" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{t("settingsTitle")}</h1>
        <p className="text-slate-500 text-sm mt-1">{t("settingsSubtitle")}</p>
      </div>

      <div className="flex gap-6">
        <nav className="w-52 shrink-0 space-y-1">
          {NAV.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={cn(
                  "flex items-center gap-2.5 w-full rounded-lg px-3 py-2 text-sm font-medium transition-colors text-left",
                  activeSection === item.id
                    ? "bg-primary-50 text-primary-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-card p-6">
          {activeSection === "notifications" && (
            <NotificationsSection settings={notifSettings} onSave={saveSetting} />
          )}
          {activeSection === "security" && <SecuritySection />}
          {activeSection === "appearance" && <AppearanceSection />}
          {activeSection === "language" && <LanguageSection />}
        </div>
      </div>
    </div>
  );
}

function NotificationsSection({ settings, onSave }: any) {
  const { t } = useAppSettings();
  const [saving, setSaving] = useState(false);
  const [local, setLocal] = useState({
    emailNotifications: settings?.emailNotifications ?? true,
    mentionAlerts: settings?.mentionAlerts ?? true,
    dueDateReminders: settings?.dueDateReminders ?? true,
  });

  async function handleSave() {
    setSaving(true);
    try {
      await onSave(local);
      toast.success(t("success"));
    } catch {
      toast.error(t("error"));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <SectionHeader title={t("notificationsSection")} description={t("notificationsDesc")} />
      <div className="space-y-1">
        <ToggleRow
          label={t("emailNotifications")}
          description={t("emailNotificationsDesc")}
          checked={local.emailNotifications}
          onChange={(v) => setLocal((p) => ({ ...p, emailNotifications: v }))}
        />
        <ToggleRow
          label={t("mentionAlerts")}
          description={t("mentionAlertsDesc")}
          checked={local.mentionAlerts}
          onChange={(v) => setLocal((p) => ({ ...p, mentionAlerts: v }))}
        />
        <ToggleRow
          label={t("dueDateReminders")}
          description={t("dueDateRemindersDesc")}
          checked={local.dueDateReminders}
          onChange={(v) => setLocal((p) => ({ ...p, dueDateReminders: v }))}
        />
      </div>
      <Button variant="primary" size="sm" onClick={handleSave} disabled={saving}>
        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
        {saving ? t("saving") : t("savePreferences")}
      </Button>
    </div>
  );
}

function SecuritySection() {
  const { t } = useAppSettings();
  const [currentPwd, setCurrentPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteInput, setDeleteInput] = useState("");

  async function handleChangePassword() {
    if (!currentPwd || !newPwd || !confirmPwd) { toast.error("Please fill all fields"); return; }
    if (newPwd !== confirmPwd) { toast.error("New passwords don't match"); return; }
    if (newPwd.length < 6) { toast.error("New password must be at least 6 characters"); return; }
    setSaving(true);
    try {
      const res = await fetch("/api/users/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword: currentPwd, newPassword: newPwd }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed");
      toast.success("Password updated successfully");
      setCurrentPwd(""); setNewPwd(""); setConfirmPwd("");
    } catch (e: any) {
      toast.error(e.message ?? "Failed to change password");
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteAccount() {
    if (deleteInput !== "DELETE") { toast.error('Type "DELETE" to confirm'); return; }
    setDeleting(true);
    try {
      await fetch("/api/users/me", { method: "DELETE" });
      toast.success("Account deleted");
      signOut({ callbackUrl: "/" });
    } catch {
      toast.error("Failed to delete account");
      setDeleting(false);
    }
  }

  const eyeIcon = (
    <button type="button" onClick={() => setShowPwd(!showPwd)} className="text-slate-400 hover:text-slate-600">
      {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
    </button>
  );

  return (
    <div className="space-y-8">
      <SectionHeader title={t("securitySection")} description={t("securityDesc")} />

      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <Key className="h-4 w-4 text-slate-500" />
          <h3 className="text-sm font-semibold text-slate-800">{t("changePassword")}</h3>
        </div>
        <Input label={t("currentPassword")} type={showPwd ? "text" : "password"} value={currentPwd}
          onChange={(e) => setCurrentPwd(e.target.value)} placeholder="Enter current password"
          rightIcon={eyeIcon} autoComplete="current-password" />
        <Input label={t("newPassword")} type={showPwd ? "text" : "password"} value={newPwd}
          onChange={(e) => setNewPwd(e.target.value)} placeholder={t("newPasswordPlaceholder")}
          rightIcon={eyeIcon} autoComplete="new-password" />
        <Input label={t("confirmNewPassword")} type={showPwd ? "text" : "password"} value={confirmPwd}
          onChange={(e) => setConfirmPwd(e.target.value)} placeholder="Repeat new password"
          rightIcon={eyeIcon} autoComplete="new-password" />
        <Button variant="primary" size="sm" onClick={handleChangePassword} disabled={saving}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Key className="h-4 w-4" />}
          {saving ? t("updating") : t("updatePassword")}
        </Button>
      </div>

      <div className="pt-4 border-t border-slate-100 space-y-3">
        <h3 className="text-sm font-semibold text-slate-800">{t("activeSessions")}</h3>
        <p className="text-xs text-slate-500">{t("activeSessionsDesc")}</p>
        <Button variant="secondary" size="sm" onClick={() => signOut({ callbackUrl: "/login" })}>
          <LogOut className="h-4 w-4" /> {t("signOutAllDevices")}
        </Button>
      </div>

      <div className="pt-4 border-t border-slate-100">
        <h3 className="text-sm font-semibold text-red-600 mb-3">{t("dangerZone")}</h3>
        <div className="rounded-xl border border-red-100 bg-red-50 p-4 space-y-3">
          <div>
            <p className="text-sm font-medium text-slate-900">{t("deleteAccount")}</p>
            <p className="text-xs text-slate-500 mt-0.5">{t("deleteAccountDesc")}</p>
          </div>
          {!showDeleteConfirm ? (
            <Button variant="danger" size="sm" onClick={() => setShowDeleteConfirm(true)}>
              <Trash2 className="h-4 w-4" /> {t("deleteAccountBtn")}
            </Button>
          ) : (
            <div className="space-y-2">
              <p className="text-xs font-medium text-red-700">
                {t("typeDeleteConfirm")}
              </p>
              <input
                value={deleteInput}
                onChange={(e) => setDeleteInput(e.target.value)}
                placeholder="DELETE"
                className="w-full rounded-lg border border-red-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
              />
              <div className="flex gap-2">
                <Button variant="danger" size="sm" onClick={handleDeleteAccount} disabled={deleting}>
                  {deleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                  {deleting ? t("deleting") : t("confirmDelete")}
                </Button>
                <Button variant="ghost" size="sm" onClick={() => { setShowDeleteConfirm(false); setDeleteInput(""); }}>
                  {t("cancel")}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const PRESET_COLORS = [
  "#3B82F6", "#8B5CF6", "#EC4899", "#EF4444",
  "#F97316", "#EAB308", "#22C55E", "#14B8A6",
  "#06B6D4", "#6366F1", "#F43F5E", "#84CC16",
];

function AppearanceSection() {
  const { t, theme, setTheme, customPrimary, customBackground, setCustomColors } = useAppSettings();
  const [localTheme, setLocalTheme] = useState(theme);
  const [primary, setPrimary] = useState(customPrimary);
  const [bgColor, setBgColor] = useState(customBackground);
  const [saving, setSaving] = useState(false);

  useEffect(() => { setLocalTheme(theme); }, [theme]);
  useEffect(() => { setPrimary(customPrimary); }, [customPrimary]);
  useEffect(() => { setBgColor(customBackground); }, [customBackground]);

  useEffect(() => {
    if (localTheme !== "custom" || typeof window === "undefined") return;
    document.documentElement.style.setProperty("--custom-primary", primary);
    document.documentElement.style.setProperty("--custom-bg", bgColor);
  }, [primary, bgColor, localTheme]);

  const themes = [
    {
      id: "light", label: t("themeLight"),
      preview: <div className="h-10 w-full rounded-lg bg-white border border-slate-200 flex gap-1 p-1.5">
        <div className="w-3 rounded bg-slate-200" />
        <div className="flex-1 rounded bg-slate-100" />
      </div>,
    },
    {
      id: "dark", label: t("themeDark"),
      preview: <div className="h-10 w-full rounded-lg bg-slate-900 border border-slate-700 flex gap-1 p-1.5">
        <div className="w-3 rounded bg-slate-700" />
        <div className="flex-1 rounded bg-slate-800" />
      </div>,
    },
    {
      id: "system", label: t("themeSystem"),
      preview: <div className="h-10 w-full rounded-lg border border-slate-300 flex overflow-hidden">
        <div className="w-1/2 bg-white" />
        <div className="w-1/2 bg-slate-900" />
      </div>,
    },
    {
      id: "custom", label: t("themeCustom"),
      preview: <div className="h-10 w-full rounded-lg border border-slate-200 flex gap-1 p-1.5"
        style={{ backgroundColor: bgColor }}>
        <div className="w-3 rounded" style={{ backgroundColor: primary }} />
        <div className="flex-1 rounded bg-white/50" />
      </div>,
    },
  ];

  async function handleThemeClick(id: string) {
    setLocalTheme(id);
    await setTheme(id);
  }

  async function handleSave() {
    setSaving(true);
    try {
      await setTheme(localTheme);
      if (localTheme === "custom") {
        await setCustomColors(primary, bgColor);
      }
      toast.success(t("success"));
    } catch {
      toast.error(t("error"));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <SectionHeader title={t("appearanceSection")} description={t("appearanceDesc")} />

      <div>
        <p className="text-sm font-medium text-slate-700 mb-3">{t("themeLabel")}</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {themes.map((th) => (
            <button
              key={th.id}
              onClick={() => handleThemeClick(th.id)}
              className={cn(
                "flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all",
                localTheme === th.id
                  ? "border-primary-500 bg-primary-50"
                  : "border-slate-200 hover:border-slate-300 bg-white"
              )}
            >
              {th.preview}
              <span className={cn(
                "text-xs font-medium",
                localTheme === th.id ? "text-primary-700" : "text-slate-600"
              )}>
                {th.label}
              </span>
              {localTheme === th.id && (
                <span className="absolute -top-1 -right-1 hidden" />
              )}
            </button>
          ))}
        </div>
      </div>

      {localTheme === "custom" && (
        <div className="space-y-5 p-4 rounded-xl border border-slate-200 bg-slate-50">
          <div>
            <p className="text-sm font-medium text-slate-700 mb-2">{t("primaryColor")}</p>
            <div className="flex flex-wrap gap-2 mb-3">
              {PRESET_COLORS.map((color) => (
                <button
                  key={color}
                  onClick={() => setPrimary(color)}
                  title={color}
                  className={cn(
                    "h-7 w-7 rounded-full border-2 transition-transform hover:scale-110",
                    primary === color ? "border-slate-900 scale-110" : "border-transparent"
                  )}
                  style={{ backgroundColor: color }}
                >
                  {primary === color && (
                    <Check className="h-3 w-3 text-white mx-auto" />
                  )}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={primary}
                onChange={(e) => setPrimary(e.target.value)}
                className="h-8 w-14 rounded cursor-pointer border border-slate-200"
              />
              <input
                type="text"
                value={primary}
                onChange={(e) => {
                  if (/^#[0-9A-Fa-f]{0,6}$/.test(e.target.value)) setPrimary(e.target.value);
                }}
                className="w-28 input text-xs"
                placeholder="#3B82F6"
              />
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-slate-700 mb-2">{t("backgroundColor")}</p>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="h-8 w-14 rounded cursor-pointer border border-slate-200"
              />
              <input
                type="text"
                value={bgColor}
                onChange={(e) => {
                  if (/^#[0-9A-Fa-f]{0,6}$/.test(e.target.value)) setBgColor(e.target.value);
                }}
                className="w-28 input text-xs"
                placeholder="#F8FAFC"
              />
              <div
                className="h-8 flex-1 rounded-lg border border-slate-200 flex items-center px-3 gap-2"
                style={{ backgroundColor: bgColor }}
              >
                <div className="h-3 w-3 rounded" style={{ backgroundColor: primary }} />
                <span className="text-xs text-slate-600">Preview</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <Button variant="primary" size="sm" onClick={handleSave} disabled={saving}>
        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
        {saving ? t("saving") : t("saveAppearance")}
      </Button>
    </div>
  );
}

function LanguageSection() {
  const { t, language, setLanguage, dateFormat, setDateFormat } = useAppSettings();
  const [localLang, setLocalLang] = useState(language);
  const [localFmt, setLocalFmt] = useState(dateFormat);
  const [search, setSearch] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => { setLocalLang(language); }, [language]);
  useEffect(() => { setLocalFmt(dateFormat); }, [dateFormat]);

  const filtered = LANGUAGES.filter((l) =>
    l.label.toLowerCase().includes(search.toLowerCase())
  );

  async function handleLangClick(code: string) {
    setLocalLang(code);
    await setLanguage(code);
  }

  async function handleSave() {
    setSaving(true);
    try {
      await setLanguage(localLang);
      await setDateFormat(localFmt);
      toast.success(t("success"));
    } catch {
      toast.error(t("error"));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <SectionHeader title={t("languageSection")} description={t("languageDesc")} />

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          {t("languageLabel")}{" "}
          <span className="text-slate-400 font-normal">({LANGUAGES.length} available)</span>
        </label>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t("searchLanguage")}
          className="input mb-2"
        />
        <div className="border border-slate-200 rounded-xl overflow-hidden">
          <div className="max-h-52 overflow-y-auto">
            {filtered.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleLangClick(lang.code)}
                className={cn(
                  "flex items-center justify-between w-full px-3 py-2 text-sm text-left transition-colors border-b border-slate-100 last:border-0",
                  localLang === lang.code
                    ? "bg-primary-50 text-primary-700 font-medium"
                    : "text-slate-700 hover:bg-slate-50"
                )}
              >
                <span>{lang.label}</span>
                {localLang === lang.code && (
                  <span className="h-2 w-2 rounded-full bg-primary-500 shrink-0" />
                )}
              </button>
            ))}
            {filtered.length === 0 && (
              <p className="text-sm text-slate-400 text-center py-6">No languages found</p>
            )}
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">{t("dateFormatLabel")}</label>
        <div className="space-y-2">
          {DATE_FORMATS.map((fmt) => (
            <button
              key={fmt.value}
              onClick={() => setLocalFmt(fmt.value)}
              className={cn(
                "flex items-center justify-between w-full px-3 py-2.5 rounded-xl border text-sm transition-colors text-left",
                localFmt === fmt.value
                  ? "border-primary-300 bg-primary-50 text-primary-700"
                  : "border-slate-200 text-slate-700 hover:border-slate-300"
              )}
            >
              <span className="font-medium">{fmt.value}</span>
              <span className="text-xs text-slate-400">{fmt.example}</span>
            </button>
          ))}
        </div>
      </div>

      <Button variant="primary" size="sm" onClick={handleSave} disabled={saving}>
        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
        {saving ? t("saving") : t("savePreferences")}
      </Button>
    </div>
  );
}

function SectionHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="pb-4 border-b border-slate-100">
      <h2 className="text-base font-semibold text-slate-900">{title}</h2>
      <p className="text-xs text-slate-500 mt-0.5">{description}</p>
    </div>
  );
}

function ToggleRow({
  label, description, checked, onChange,
}: {
  label: string; description: string; checked: boolean; onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-3 border-b border-slate-100 last:border-0">
      <div>
        <p className="text-sm font-medium text-slate-900">{label}</p>
        <p className="text-xs text-slate-500 mt-0.5">{description}</p>
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={cn(
          "relative h-5 w-9 rounded-full transition-colors shrink-0 mt-0.5 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1",
          checked ? "bg-primary-500" : "bg-slate-200"
        )}
        role="switch"
        aria-checked={checked}
      >
        <span
          className={cn(
            "absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform duration-150",
            checked && "translate-x-4"
          )}
        />
      </button>
    </div>
  );
}
