import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function LandingServicesPage() {
  const services = [
    {
      title: "Home / Flat Vastu",
      description:
        "Get a high-level Vastu review of your existing home or flat with simple, non‑demolition suggestions.",
    },
    {
      title: "Office & Commercial Vastu",
      description:
        "Understand how layout and directions impact productivity and growth for your office or shop.",
    },
    {
      title: "Site Visit & Plot Selection",
      description:
        "Shortlist or validate plots, homes, or offices before you invest — with direction and energy checks.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-10">
      <section className="space-y-3 text-center">
        <h1 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
          Vastu Services at a Glance
        </h1>
        <p className="text-sm text-muted-foreground md:text-base">
          Explore how Vastu Platform can help you with homes, offices, and land — all with practical, non‑fear based guidance.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {services.map((s) => (
          <Card key={s.title} className="flex h-full flex-col">
            <CardContent className="flex flex-1 flex-col justify-between p-4">
              <div className="space-y-2">
                <h2 className="text-sm font-semibold md:text-base">{s.title}</h2>
                <p className="text-xs text-muted-foreground md:text-sm">{s.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="rounded-lg bg-primary/10 p-6 text-center">
        <h2 className="font-heading text-xl font-semibold">Ready to go deeper?</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          When you&apos;re ready to book, you can browse verified Vastu experts, view pricing, and schedule a consultation.
        </p>
        <Button asChild className="mt-4">
          <Link href="/astrologers">View Vastu experts</Link>
        </Button>
      </section>
    </div>
  );
}

