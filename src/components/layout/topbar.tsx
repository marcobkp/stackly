"use client";

import Link from "next/link";
import { Bell, Search } from "lucide-react";
import { UserMenu } from "./user-menu";
import { Button } from "@/components/ui/button";
import { useAppSettings } from "@/lib/i18n/context";

interface TopbarProps {
  title?: string;
  boardId?: string;
  showSearch?: boolean;
  onSearch?: (q: string) => void;
}

function StacklyLogo() {
  return (
    <svg viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-8 w-8">
      <rect x="4" y="26" width="30" height="8" rx="3" fill="#818CF8" />
      <rect x="4" y="21" width="30" height="8" rx="3" fill="#2DD4BF" />
      <rect x="4" y="16" width="30" height="8" rx="3" fill="#4ADE80" />
      <rect x="4" y="11" width="30" height="8" rx="3" fill="#A3E635" />
      <rect x="4" y="4" width="30" height="13" rx="3" fill="#3B82F6" />
      <path d="M12 11 L17 16 L26 8" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Topbar({ title, boardId, showSearch, onSearch }: TopbarProps) {
  const { t } = useAppSettings();
  return (
    <header className="h-14 border-b border-slate-200 bg-white flex items-center px-4 gap-3 shrink-0">
      <Link href="/dashboard" className="flex items-center gap-2 mr-2">
        <StacklyLogo />
        <span className="text-lg font-bold text-[#0f2d6b] hidden sm:block tracking-tight">
          Stackly
        </span>
      </Link>

      {title && (
        <>
          <div className="h-5 w-px bg-slate-200 hidden sm:block" />
          <span className="text-sm font-semibold text-slate-800 hidden sm:block truncate max-w-[200px]">
            {title}
          </span>
        </>
      )}

      {showSearch && (
        <div className="flex-1 max-w-xs hidden md:flex items-center relative ml-2">
          <Search className="absolute left-3 h-4 w-4 text-slate-400" />
          <input
            type="search"
            placeholder={t("search")}
            className="w-full pl-9 pr-3 py-1.5 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
            onChange={(e) => onSearch?.(e.target.value)}
          />
        </div>
      )}

      <div className="ml-auto flex items-center gap-1">
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-red-500" />
        </Button>

        <UserMenu />
      </div>
    </header>
  );
}
