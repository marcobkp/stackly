"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, UserPlus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { registerSchema, type RegisterInput } from "@/lib/validations/auth";
import toast from "react-hot-toast";

export function RegisterForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  });

  async function onSubmit(data: RegisterInput) {
    setLoading(true);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const { error } = await res.json();
        toast.error(error ?? "Registration failed");
        return;
      }

      await signIn("credentials", {
        email: data.email,
        password: data.password,
        redirect: false,
      });

      router.push("/dashboard");
      router.refresh();
    } catch {
      toast.error("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Full name"
        placeholder="Jane Doe"
        error={errors.name?.message}
        {...register("name")}
        autoFocus
        autoComplete="name"
      />
      <Input
        label="Email"
        type="email"
        placeholder="you@company.com"
        error={errors.email?.message}
        {...register("email")}
        autoComplete="email"
      />
      <Input
        label="Password"
        type={showPassword ? "text" : "password"}
        placeholder="Min. 6 characters"
        error={errors.password?.message}
        rightIcon={
          <button type="button" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        }
        {...register("password")}
        autoComplete="new-password"
      />
      <Input
        label="Confirm password"
        type={showPassword ? "text" : "password"}
        placeholder="Repeat password"
        error={errors.confirmPassword?.message}
        {...register("confirmPassword")}
        autoComplete="new-password"
      />
      <Button type="submit" variant="primary" className="w-full" size="lg" disabled={loading}>
        {loading ? "Creating account..." : (
          <>
            <UserPlus className="h-4 w-4" />
            Create account
          </>
        )}
      </Button>
    </form>
  );
}
