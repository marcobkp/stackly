import Link from "next/link";
import { ArrowRight, CheckCircle, Zap, Users, BarChart3, Move, Shield } from "lucide-react";

const features = [
  {
    icon: Move,
    title: "Drag & Drop Boards",
    description: "Effortlessly move cards between lists with smooth, animated drag and drop interactions.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Invite teammates, assign tasks, and work together in real-time on shared boards.",
  },
  {
    icon: CheckCircle,
    title: "Checklists & Progress",
    description: "Break tasks down into smaller steps with checklists and track completion progress.",
  },
  {
    icon: Zap,
    title: "Fast & Responsive",
    description: "Optimistic UI updates mean the app feels instant — no waiting for server responses.",
  },
  {
    icon: BarChart3,
    title: "Labels & Priorities",
    description: "Organize with color-coded labels and priority levels to focus on what matters most.",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "Your data is protected with secure authentication and role-based board permissions.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-slate-100 px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary-500 flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-white" stroke="currentColor" strokeWidth={2.5}>
              <rect x="3" y="3" width="7" height="9" rx="1.5" />
              <rect x="14" y="3" width="7" height="5" rx="1.5" />
              <rect x="14" y="12" width="7" height="9" rx="1.5" />
              <rect x="3" y="16" width="7" height="5" rx="1.5" />
            </svg>
          </div>
          <span className="text-lg font-bold text-slate-900">Stackly</span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 bg-primary-500 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors shadow-sm"
          >
            Get started free
          </Link>
        </div>
      </nav>

      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 border border-primary-100">
          <Zap className="h-3.5 w-3.5" />
          Smart task management for modern teams
        </div>
        <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 leading-tight tracking-tight mb-6">
          Apilar tareas de{" "}
          <span className="text-primary-500">forma inteligente</span>
        </h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          A beautiful Kanban board that helps high-performing teams organize, prioritize, and ship work faster. Simple. Powerful. Delightful.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/register"
            className="inline-flex items-center justify-center gap-2 bg-primary-500 text-white font-semibold px-6 py-3 rounded-xl hover:bg-primary-600 transition-colors shadow-md text-base"
          >
            Start for free
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center justify-center gap-2 bg-white text-slate-700 font-semibold px-6 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors text-base shadow-sm"
          >
            View demo
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="bg-gradient-to-br from-slate-100 to-blue-50 rounded-3xl p-6 border border-slate-200 shadow-xl overflow-hidden">
          <div className="flex gap-3 overflow-x-auto pb-2">
            {[
              { title: "To Do", color: "#94a3b8", cards: ["Research competitors", "Set up CI/CD pipeline", "Design onboarding flow"] },
              { title: "In Progress", color: "#3B82F6", cards: ["Build Kanban board", "Dashboard analytics"] },
              { title: "In Review", color: "#f59e0b", cards: ["Mobile responsive layout"] },
              { title: "Done", color: "#10b981", cards: ["Dark mode support", "Landing page redesign"] },
            ].map((col) => (
              <div key={col.title} className="w-56 shrink-0 bg-white/80 backdrop-blur rounded-xl p-3 shadow-sm border border-white">
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-2 w-2 rounded-full" style={{ backgroundColor: col.color }} />
                  <span className="text-xs font-bold text-slate-700">{col.title}</span>
                  <span className="ml-auto text-xs text-slate-400 bg-slate-100 rounded-full px-1.5">{col.cards.length}</span>
                </div>
                <div className="space-y-2">
                  {col.cards.map((card) => (
                    <div key={card} className="bg-white rounded-lg border border-slate-100 p-2.5 shadow-sm">
                      <p className="text-xs font-medium text-slate-700 leading-snug">{card}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-3">Everything your team needs</h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            Stackly packs all the features you need to manage projects from idea to delivery.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="bg-white rounded-2xl border border-slate-100 p-6 shadow-card hover:shadow-md transition-shadow">
                <div className="h-10 w-10 rounded-xl bg-primary-50 flex items-center justify-center mb-4">
                  <Icon className="h-5 w-5 text-primary-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-16 text-center">
        <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-3xl p-12 shadow-modal">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to stack smarter?</h2>
          <p className="text-primary-100 mb-8 text-lg">Join teams already using Stackly to ship faster.</p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 bg-white text-primary-600 font-bold px-8 py-3 rounded-xl hover:bg-primary-50 transition-colors shadow-lg text-base"
          >
            Create free account
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      <footer className="border-t border-slate-100 py-8 text-center text-sm text-slate-400">
        <p>© {new Date().getFullYear()} Stackly. Built with Next.js, Tailwind CSS & Prisma.</p>
      </footer>
    </div>
  );
}
