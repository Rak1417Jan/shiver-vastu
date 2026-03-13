"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Home,
  Briefcase,
  Calendar,
  Video,
  GraduationCap,
  FolderOpen,
  ShoppingCart,
  Info,
  MessageCircle,
  Search,
  Bell,
  User,
  Wallet,
  CalendarCheck,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AUTH_STORAGE_KEY, USER_TYPE_KEY } from "@/lib/constants";

const customerNavItems: { href: string; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { href: "/home", label: "Home", icon: Home },
  { href: "/astrologers", label: "Vastu Experts", icon: Search },
  { href: "/services", label: "Services", icon: Briefcase },
  { href: "/panchang", label: "Panchang", icon: Calendar },
  { href: "/online-astro", label: "Online Vastu", icon: Video },
  { href: "/learning", label: "Learning", icon: GraduationCap },
  { href: "/resources", label: "Resources", icon: FolderOpen },
  { href: "/buy", label: "Buy Now", icon: ShoppingCart },
  { href: "/bookings", label: "Bookings", icon: CalendarCheck },
  { href: "/wallet", label: "Wallet", icon: Wallet },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/profile", label: "Profile", icon: User },
  { href: "/about", label: "About Us", icon: Info },
  { href: "/contact", label: "Contact Us", icon: MessageCircle },
];

export function CustomerSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    localStorage.removeItem(USER_TYPE_KEY);
    router.push("/");
  };

  return (
    <aside className="hidden w-64 shrink-0 border-r bg-card md:block">
      <div className="flex h-14 items-center border-b px-4">
        <Link href="/home" className="font-heading text-base font-bold text-primary">
          Vastu Platform
        </Link>
      </div>
      <nav
        className="flex flex-col gap-0.5 overflow-y-auto p-3"
        style={{ maxHeight: "calc(100dvh - 3.5rem)" }}
      >
        {customerNavItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2 rounded-md px-3 py-2.5 text-base font-medium transition-colors",
                active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              {label}
            </Link>
          );
        })}
        <button
          type="button"
          onClick={handleLogout}
          className={cn(
            "mt-2 flex w-full items-center gap-2 rounded-md px-3 py-2.5 text-left text-base font-medium transition-colors",
            "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
        >
          <LogOut className="h-5 w-5" />
          Logout
        </button>
      </nav>
    </aside>
  );
}
