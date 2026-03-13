import Link from "next/link";

const footerLinks = {
  "Quick Links": [
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Refund Policy", href: "/terms" },
  ],
  Resources: [
    { label: "Blogs", href: "/resources" },
    { label: "Articles", href: "/resources" },
    { label: "Case Studies", href: "/resources" },
    { label: "Gallery", href: "/resources" },
    { label: "Success Stories", href: "/resources" },
  ],
  Learning: [
    { label: "Video Lessons", href: "/learning" },
    { label: "Myths & Facts", href: "/learning" },
    { label: "Right & Wrong", href: "/learning" },
    { label: "Online/Offline Courses", href: "/learning" },
    { label: "Online Books", href: "/learning" },
    { label: "Remedies", href: "/learning" },
  ],
  "Connect With Us": [
    { label: "Facebook", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "YouTube", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t bg-[#5D4037] text-white">
      <div className="mx-auto max-w-6xl px-4 py-8 md:py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <Link href="/" className="font-heading text-lg font-bold text-white">
              Vastu Platform
            </Link>
            <p className="mt-2 text-xs text-white/80">
              Balance your space, harmonize your life with expert Vastu guidance.
            </p>
          </div>
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-sm font-semibold text-white">{heading}</h3>
              <ul className="mt-3 space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-xs text-white/80 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/20 pt-6 sm:flex-row">
          <select className="rounded-md border border-white/30 bg-transparent px-3 py-2 text-xs text-white">
            <option>English</option>
            <option>Hindi</option>
            <option>Tamil</option>
            <option>Telugu</option>
            <option>Gujarati</option>
            <option>Marathi</option>
            <option>Bengali</option>
          </select>
          <p className="text-center text-xs text-white/80">
            © {new Date().getFullYear()} Vastu Platform. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
