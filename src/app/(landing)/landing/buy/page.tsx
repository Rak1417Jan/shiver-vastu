import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function LandingBuyPage() {
  const products = [
    {
      title: "Sample Vastu checklist",
      description: "A simple, printable checklist to quickly scan your home or office for common Vastu red flags.",
    },
    {
      title: "Introductory Vastu review",
      description: "A light-weight, budget‑friendly way to get a directional sense check before a full consultation.",
    },
    {
      title: "Full Vastu consultation",
      description: "End‑to‑end guidance covering layout, elements, and practical remedies (available after login).",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-10">
      <section className="space-y-3 text-center">
        <h1 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
          Explore Vastu Offerings
        </h1>
        <p className="text-sm text-muted-foreground md:text-base">
          This overview shows the types of reports and consultations you can later purchase from your account.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {products.map((p) => (
          <Card key={p.title} className="flex h-full flex-col">
            <CardContent className="flex flex-1 flex-col justify-between p-4">
              <div className="space-y-2">
                <h2 className="text-sm font-semibold md:text-base">{p.title}</h2>
                <p className="text-xs text-muted-foreground md:text-sm">{p.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="rounded-lg border bg-muted/20 p-6 text-center">
        <p className="text-sm text-muted-foreground">
          Actual pricing, payment, and booking flows live inside the logged‑in experience. Browsing here is 100% open.
        </p>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          <Button asChild size="sm">
            <Link href="/register">Create account to see plans</Link>
          </Button>
          <Button asChild size="sm" variant="outline">
            <Link href="/login">Login</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

