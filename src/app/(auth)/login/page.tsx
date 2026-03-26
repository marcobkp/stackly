import Link from "next/link";
import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900">Welcome back</h2>
        <p className="text-sm text-slate-500 mt-1">Sign in to your account to continue</p>
      </div>

      <LoginForm />

      <p className="text-center text-sm text-slate-500 mt-6">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="text-primary-600 font-medium hover:underline">
          Sign up free
        </Link>
      </p>

      <div className="mt-4 p-3 bg-slate-50 rounded-xl border border-slate-100">
        <p className="text-xs text-slate-500 text-center">
          <span className="font-medium">Demo:</span> alice@stackly.dev / password123
        </p>
      </div>
    </>
  );
}
