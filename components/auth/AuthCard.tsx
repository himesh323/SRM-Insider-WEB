"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function AuthCard({ mode }: { mode: "login" | "signup" }) {
  const isSignup = mode === "signup";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const validation = useMemo(() => {
    const emailOk = isValidEmail(email);
    const passOk = password.length >= 6;
    const nameOk = !isSignup || name.trim().length >= 2;
    return { emailOk, passOk, nameOk, ok: emailOk && passOk && nameOk };
  }, [email, password, name, isSignup]);

  return (
    <Card className="glass w-full max-w-md p-7">
      <h1 className="text-xl font-semibold tracking-tight">
        {isSignup ? "Create your account" : "Welcome back"}
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Frontend-only auth UI with clean validation and premium styling.
      </p>

      <div className="mt-6 grid gap-4">
        {isSignup && (
          <div className="grid gap-2">
            <Label htmlFor="name">Full name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
            />
            {!validation.nameOk && (
              <p className="text-xs text-muted-foreground">Name must be at least 2 characters.</p>
            )}
          </div>
        )}

        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            inputMode="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@srm.edu"
          />
          {!validation.emailOk && email.length > 0 && (
            <p className="text-xs text-muted-foreground">Enter a valid email address.</p>
          )}
        </div>

        <div className="grid gap-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimum 6 characters"
          />
          {!validation.passOk && password.length > 0 && (
            <p className="text-xs text-muted-foreground">Password must be 6+ characters.</p>
          )}
        </div>

        <Button disabled={!validation.ok} className="w-full">
          {isSignup ? "Sign up" : "Login"}
        </Button>

        <p className="text-sm text-muted-foreground">
          {isSignup ? (
            <>
              Already have an account?{" "}
              <Link className="text-foreground underline underline-offset-4" href="/login">
                Login
              </Link>
            </>
          ) : (
            <>
              New here?{" "}
              <Link className="text-foreground underline underline-offset-4" href="/signup">
                Create an account
              </Link>
            </>
          )}
        </p>
      </div>
    </Card>
  );
}

