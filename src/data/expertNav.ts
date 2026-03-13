/**
 * Subscriber sidebar navigation config — aligned with UI design Excel.
 * All routes point to real pages with static data.
 */

export type NavItemChild = { label: string; href: string };

export type NavItem =
  | { label: string; href: string; icon: string; children?: never }
  | { label: string; href?: string; icon: string; children: NavItemChild[] };

export const subscriberNavItems: NavItem[] = [
  { label: "Dashboard", href: "/expert/dashboard", icon: "LayoutDashboard" },
  { label: "Profile", href: "/expert/profile", icon: "User" },
  {
    label: "Services",
    href: "/expert/profile/services",
    icon: "Briefcase",
    children: [
      { label: "Home / Flat Vastu", href: "/expert/services/home-vastu" },
      { label: "Site Visit & Audit", href: "/expert/services/site-visit" },
      { label: "Plan / Drawing Review", href: "/expert/services/plan-review" },
      { label: "New Construction Vastu", href: "/expert/services/new-construction" },
      { label: "Commercial / Office Vastu", href: "/expert/services/commercial-vastu" },
      { label: "Vastu Remedies", href: "/expert/services/remedies" },
    ],
  },
  {
    label: "Panchang",
    icon: "CalendarDays",
    children: [
      { label: "Muhurt", href: "/expert/panchang/muhurt" },
      { label: "Grah / Rashi (Info)", href: "/expert/panchang/grah-rashi" },
      { label: "Panchang", href: "/expert/panchang/panchang" },
      { label: "Hindu Calendar", href: "/expert/panchang/calendar" },
      { label: "Vrat & Upvas", href: "/expert/panchang/vrat-upvas" },
    ],
  },
  {
    label: "Learning",
    icon: "BookOpen",
    children: [
      { label: "Video Lessons", href: "/expert/learning/video-lessons" },
      { label: "Myths & Facts", href: "/expert/learning/myths-facts" },
      { label: "Right & Wrong", href: "/expert/learning/right-wrong" },
      { label: "Online / Offline Courses", href: "/expert/learning/courses" },
      { label: "Online Books", href: "/expert/learning/online-books" },
      { label: "List of Various Practices & Why to do it", href: "/expert/learning/practices" },
      { label: "Remedies", href: "/expert/learning/remedies" },
      { label: "Online Shloka Chants", href: "/expert/learning/shloka-chants" },
    ],
  },
  {
    label: "Resources",
    icon: "FolderOpen",
    children: [
      { label: "Blogs", href: "/expert/resources/blogs" },
      { label: "Articles", href: "/expert/resources/articles" },
      { label: "Case Studies", href: "/expert/resources/case-studies" },
      { label: "Gallery", href: "/expert/resources/gallery" },
    ],
  },
  {
    label: "Online Services",
    icon: "Video",
    children: [
      { label: "Book Services / Visits", href: "/expert/bookings" },
      { label: "Voice / Video Consultation", href: "/expert/online-services/consultation" },
      { label: "Questions (Quara)", href: "/expert/online-services/questions" },
      { label: "Book Appointment", href: "/expert/bookings" },
    ],
  },
  { label: "Bookings", href: "/expert/bookings", icon: "Calendar" },
  {
    label: "Schedule",
    href: "/expert/schedule",
    icon: "CalendarClock",
    children: [
      { label: "Schedule", href: "/expert/schedule" },
      { label: "Availability", href: "/expert/schedule/availability" },
      { label: "Blocked dates", href: "/expert/schedule/blocked" },
    ],
  },
  { label: "Income", href: "/expert/earnings", icon: "Coins" },
  { label: "Manage Products", href: "/expert/manage-products", icon: "Package" },
  { label: "Invoices", href: "/expert/invoices", icon: "FileText" },
  { label: "Customer List", href: "/expert/clients", icon: "Users" },
  { label: "Advertising", href: "/expert/advertising", icon: "Megaphone" },
  {
    label: "Purchases",
    icon: "ShoppingCart",
    children: [
      { label: "Digital Wallet", href: "/expert/purchases/wallet" },
      { label: "Retail Purchase", href: "/expert/purchases/retail" },
      { label: "My Subscriptions", href: "/expert/purchases/subscriptions" },
    ],
  },
  {
    label: "Website Updates",
    icon: "RefreshCw",
    children: [
      { label: "Reels", href: "/expert/website-updates/reels" },
      { label: "Podcasts", href: "/expert/website-updates/podcasts" },
      { label: "Online Books", href: "/expert/website-updates/online-books" },
      { label: "Online / Offline Services", href: "/expert/website-updates/services" },
      { label: "Newsletter Subscription", href: "/expert/website-updates/newsletter" },
    ],
  },
  { label: "Portfolio", href: "/expert/portfolio", icon: "Image" },
  { label: "Libraries", href: "/expert/libraries", icon: "Library" },
  { label: "Star Rating, Review, Feedback", href: "/expert/reviews", icon: "Star" },
  { label: "Revert to Queries & Requests", href: "/expert/queries-requests", icon: "MessageSquare" },
  { label: "Dynamic Forms", href: "/expert/dynamic-forms", icon: "FileEdit" },
  { label: "Referral Business", href: "/expert/referral", icon: "GitBranch" },
  { label: "CRM", href: "/expert/crm", icon: "Contact" },
  { label: "Lead Management", href: "/expert/leads", icon: "Target" },
  { label: "Location Sharing / Tracking", href: "/expert/location-tracking", icon: "MapPin" },
  { label: "Generate Reports", href: "/expert/reports", icon: "BarChart3" },
  {
    label: "Events & Activities",
    icon: "CalendarCheck",
    children: [
      { label: "Job Fair", href: "/expert/events/job-fair" },
      { label: "Counseling webinars", href: "/expert/events/webinars" },
      { label: "Event registration & reminders", href: "/expert/events/registration" },
      { label: "Live Sessions", href: "/expert/events/live-sessions" },
    ],
  },
  {
    label: "Communications",
    icon: "MessageCircle",
    children: [
      { label: "Manual Message", href: "/expert/communications/manual" },
      { label: "Scheduled Message", href: "/expert/communications/scheduled" },
      { label: "Whatsapp chatbot", href: "/expert/communications/whatsapp" },
      { label: "Templates Based Updates", href: "/expert/communications/templates" },
    ],
  },
  { label: "Auto-Mailer System", href: "/expert/automailer", icon: "Mail" },
  { label: "Mailing List", href: "/expert/mailing-list", icon: "List" },
  { label: "Contact Management", href: "/expert/contacts", icon: "BookUser" },
  { label: "Notifications", href: "/expert/notifications", icon: "Bell" },
  { label: "Files & Folder", href: "/expert/files", icon: "Folder" },
  { label: "Analytics & Reports", href: "/expert/analytics", icon: "PieChart" },
  { label: "Service Request", href: "/expert/service-requests", icon: "FileQuestion" },
  { label: "Settings", href: "/expert/settings", icon: "Settings" },
  { label: "Help", href: "/expert/help", icon: "HelpCircle" },
  { label: "Logout", href: "/", icon: "LogOut" },
];
