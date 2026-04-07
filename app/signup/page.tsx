"use client";

import { AuthCard } from "@/components/auth/AuthCard";

export default function SignupPage() {
  return (
    <div className="container flex min-h-[calc(100dvh-64px)] items-center justify-center py-10">
      <AuthCard mode="signup" />
    </div>
  );
}

