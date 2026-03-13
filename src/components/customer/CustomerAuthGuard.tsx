"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { AUTH_STORAGE_KEY, USER_TYPE_KEY } from "@/lib/constants";

// Routes that should always be accessible from the public/landing experience
// without forcing login, even though they use the customer layout underneath.
const PUBLIC_CUSTOMER_PATHS = [
  "/services",
  "/panchang",
  "/online-astro",
  "/learning",
  "/buy",
  "/resources",
  "/help",
];

function isPublicCustomerPath(pathname: string): boolean {
  return PUBLIC_CUSTOMER_PATHS.some((base) => pathname === base || pathname.startsWith(base + "/"));
}

export function CustomerAuthGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Allow public marketing-style pages without auth
    if (isPublicCustomerPath(pathname)) return;

    const auth = localStorage.getItem(AUTH_STORAGE_KEY);
    const userType = localStorage.getItem(USER_TYPE_KEY);
    if (!auth || userType !== "customer") {
      if (userType === "expert") {
        window.location.href = "/expert/dashboard";
        return;
      }
      window.location.href = "/login";
    }
  }, [pathname]);

  return <>{children}</>;
}
