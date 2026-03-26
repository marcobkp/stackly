import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign in to Stackly",
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-primary-500 mb-4 shadow-lg">
            <svg viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-9 w-9">
              <rect x="4" y="26" width="30" height="8" rx="3" fill="#818CF8" />
              <rect x="4" y="21" width="30" height="8" rx="3" fill="#2DD4BF" />
              <rect x="4" y="16" width="30" height="8" rx="3" fill="#4ADE80" />
              <rect x="4" y="11" width="30" height="8" rx="3" fill="#A3E635" />
              <rect x="4" y="4" width="30" height="13" rx="3" fill="white" fillOpacity="0.9" />
              <path d="M12 11 L17 16 L26 8" stroke="#3B82F6" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Stackly</h1>
          <p className="text-sm text-slate-500 mt-1">Apilar tareas de forma inteligente</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-modal p-8">
          {children}
        </div>
      </div>
    </div>
  );
}
