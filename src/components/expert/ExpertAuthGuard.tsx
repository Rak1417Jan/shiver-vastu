"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { AUTH_STORAGE_KEY, USER_TYPE_KEY } from "@/lib/constants";

export function ExpertAuthGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const auth = localStorage.getItem(AUTH_STORAGE_KEY);
    const userType = localStorage.getItem(USER_TYPE_KEY);
    if (!auth || userType !== "expert") {
      if (userType === "customer") {
        window.location.href = "/home";
        return;
      }
      window.location.href = "/login";
    }
  }, [pathname]);

  return <>{children}</>;
}
