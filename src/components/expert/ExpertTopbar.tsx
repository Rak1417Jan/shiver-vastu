"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, LogOut, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AUTH_STORAGE_KEY, USER_TYPE_KEY } from "@/lib/constants";

const TITLES: Record<string, string> = {
  "/expert/dashboard": "Dashboard",
  "/expert/bookings": "Bookings",
  "/expert/schedule": "Schedule",
  "/expert/schedule/availability": "Availability",
  "/expert/schedule/blocked": "Blocked dates",
  "/expert/clients": "Clients",
  "/expert/earnings": "Earnings",
  "/expert/earnings/payout": "Request payout",
  "/expert/profile": "Profile",
  "/expert/profile/services": "Services",
  "/expert/portfolio": "Portfolio",
  "/expert/settings": "Settings",
  "/expert/notifications": "Notifications",
  "/expert/help": "Help",
  "/expert/services": "Services",
  "/expert/panchang": "Panchang",
  "/expert/learning": "Learning",
  "/expert/resources": "Resources",
  "/expert/online-services": "Online Services",
  "/expert/manage-products": "Manage Products",
  "/expert/invoices": "Invoices",
  "/expert/advertising": "Advertising",
  "/expert/purchases": "Purchases",
  "/expert/website-updates": "Website Updates",
  "/expert/libraries": "Libraries",
  "/expert/reviews": "Reviews",
  "/expert/queries-requests": "Queries & Requests",
  "/expert/dynamic-forms": "Dynamic Forms",
  "/expert/referral": "Referral Business",
  "/expert/crm": "CRM",
  "/expert/leads": "Lead Management",
  "/expert/location-tracking": "Location",
  "/expert/reports": "Reports",
  "/expert/events": "Events & Activities",
  "/expert/communications": "Communications",
  "/expert/automailer": "Auto-Mailer",
  "/expert/mailing-list": "Mailing List",
  "/expert/contacts": "Contact Management",
  "/expert/files": "Files & Folder",
  "/expert/analytics": "Analytics & Reports",
  "/expert/service-requests": "Service Request",
};

function getPageTitle(pathname: string): string {
  if (pathname.startsWith("/expert/bookings/") && pathname !== "/expert/bookings") return "Booking detail";
  if (pathname.startsWith("/expert/clients/") && pathname !== "/expert/clients") return "Client profile";
  const sorted = Object.entries(TITLES).sort(([a], [b]) => b.length - a.length);
  for (const [path, title] of sorted) {
    if (pathname === path || pathname.startsWith(path + "/")) return title;
  }
  return "Vastu Consultant";
}

export function ExpertTopbar() {
  const pathname = usePathname();
  const title = getPageTitle(pathname);

  const handleLogout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    localStorage.removeItem(USER_TYPE_KEY);
    window.location.href = "/";
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center border-b bg-background px-4">
      <div className="flex w-full items-center justify-between">
        <h1 className="font-heading text-xl font-semibold">{title}</h1>
        <div className="flex items-center gap-2">
          <Link href="/expert/notifications">
            <Button variant="ghost" size="icon" aria-label="Notifications">
              <Bell className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/expert/settings">
            <Button variant="ghost" size="sm">
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </Button>
          </Link>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
}
