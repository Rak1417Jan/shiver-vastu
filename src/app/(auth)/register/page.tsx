"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AUTH_STORAGE_KEY, USER_TYPE_KEY, type UserType } from "@/lib/constants";

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<UserType>("customer");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (typeof window !== "undefined") {
      localStorage.setItem(AUTH_STORAGE_KEY, "true");
      localStorage.setItem(USER_TYPE_KEY, role);
      router.push(role === "customer" ? "/home" : "/expert/dashboard");
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading text-xl">Create account</CardTitle>
        <CardDescription>Sign up as a customer or Vastu expert</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>I am a</Label>
            <div className="flex gap-4">
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  name="role"
                  checked={role === "customer"}
                  onChange={() => setRole("customer")}
                  className="rounded-full border-input"
                />
                <span className="text-sm">Customer</span>
              </label>
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  name="role"
                  checked={role === "expert"}
                  onChange={() => setRole("expert")}
                  className="rounded-full border-input"
                />
                <span className="text-sm">Vastu Expert</span>
              </label>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="name">Full name</Label>
            <Input id="name" type="text" placeholder="Your name" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="register-email">Mobile / Email</Label>
            <Input
              id="register-email"
              type="text"
              placeholder="+91 98765 43210 or email@example.com"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="register-password">Password</Label>
            <Input
              id="register-password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              required
            />
            <button
              type="button"
              className="text-xs text-primary hover:underline"
              onClick={() => setShowPassword((p) => !p)}
            >
              {showPassword ? "Hide" : "Show"} password
            </button>
          </div>
          <Button type="submit" className="w-full">
            Sign up
          </Button>
        </form>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-primary hover:underline">
            Login
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
