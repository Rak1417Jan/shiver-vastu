"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AUTH_STORAGE_KEY, USER_TYPE_KEY } from "@/lib/constants";
import { useState, useEffect } from "react";

// NOTE: Landing nav should always stay on public (non-auth) pages.
// We point to dedicated landing routes (all under /(landing) group) so that
// nothing here ever hits customer/expert dashboards or auth guards.
const landingNavLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/landing/services", label: "Services" },
  { href: "/landing/panchang", label: "Panchang" },
  { href: "/landing/online-vastu", label: "Online Vastu" },
  { href: "/landing/learning", label: "Learning" },
  { href: "/landing/buy", label: "Buy Now" },
  { href: "/landing/resources", label: "Resources" },
  { href: "/contact", label: "Contact Us" },
];

export function LandingNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setIsLoggedIn(!!localStorage.getItem(AUTH_STORAGE_KEY));
    setUserType(localStorage.getItem(USER_TYPE_KEY));
  }, []);

  const accountHref = userType === "expert" ? "/expert/dashboard" : "/home";

  const handleLogout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    localStorage.removeItem(USER_TYPE_KEY);
    setIsLoggedIn(false);
    setUserType(null);
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="font-heading text-lg font-bold text-primary">
          Vastu Platform
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {landingNavLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-sm font-medium ${pathname === href ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {isLoggedIn ? (
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link href={accountHref}>
                  {userType === "expert" ? "Dashboard" : "My account"}
                </Link>
              </Button>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/register">Sign up</Link>
              </Button>
              <Button size="sm" asChild>
                <Link href="/login">Login</Link>
              </Button>
            </>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Menu"
          >
            <Menu className="h-4 w-4" />
          </Button>
        </div>
      </div>
      {menuOpen && (
        <div className="border-t px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-2">
            {landingNavLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-sm font-medium text-foreground"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
            {!isLoggedIn && (
              <>
                <Link href="/register" className="text-sm font-medium text-primary" onClick={() => setMenuOpen(false)}>
                  Sign up
                </Link>
                <Link href="/login" className="text-sm font-medium text-primary" onClick={() => setMenuOpen(false)}>
                  Login
                </Link>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
