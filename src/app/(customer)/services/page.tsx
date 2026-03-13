import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BreadcrumbNav } from "@/components/shared/BreadcrumbNav";

export const metadata: Metadata = {
  title: "Services | Vastu Platform",
  description: "Home and commercial Vastu services — site visits, plan review, and practical remedies with verified Vastu experts.",
};

const services = [
  {
    slug: "home-vastu",
    title: "Home / Flat Vastu",
    description:
      "Vastu review for your existing home or flat with simple, non‑demolition corrections wherever possible.",
    ctaHref: "/astrologers?category=vastu&service=home-vastu",
    ctaLabel: "Book home Vastu review",
  },
  {
    slug: "site-visit",
    title: "Site Visit & Audit",
    description:
      "On‑site Vastu visit for plots, independent houses, shops, or offices within and around your city.",
    ctaHref: "/astrologers?category=vastu&service=site-visit",
    ctaLabel: "Request a site visit",
  },
  {
    slug: "plan-review",
    title: "Plan / Drawing Review",
    description:
      "Upload your architectural plan and get Vastu‑aligned suggestions before you start construction or renovation.",
    ctaHref: "/astrologers?category=vastu&service=plan-review",
    ctaLabel: "Upload plan for review",
  },
];

export default function ServicesPage() {
  const breadcrumbs = [{ label: "Services", href: "/services" }];

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-6">
      <BreadcrumbNav items={breadcrumbs} />

      <section className="space-y-3">
        <h1 className="font-heading text-2xl font-bold tracking-tight md:text-3xl">
          Services
        </h1>
        <p className="text-sm text-muted-foreground md:text-base">
          Explore our core Vastu services – from quick home checks to detailed site visits
          and plan reviews – all powered by verified Vastu experts on Vastu Platform.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {services.map((service) => (
          <Card key={service.slug} className="flex h-full flex-col">
            <CardContent className="flex flex-1 flex-col justify-between p-4">
              <div className="space-y-2">
                <h2 className="text-sm font-semibold md:text-base">
                  {service.title}
                </h2>
                <p className="text-xs text-muted-foreground md:text-sm">
                  {service.description}
                </p>
              </div>
              <div className="mt-4">
                <Button asChild size="sm" className="w-full">
                  <Link href={service.ctaHref}>{service.ctaLabel}</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}

