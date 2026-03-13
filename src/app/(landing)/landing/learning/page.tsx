import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

export default function LandingLearningPage() {
  const items = [
    {
      title: "Video lessons (coming soon)",
      description: "Short explainers on Vastu basics, directions, elements, and common dos and don&apos;ts.",
    },
    {
      title: "Myths & facts",
      description: "We separate fear‑based myths from text‑backed guidance so you can make calmer decisions.",
    },
    {
      title: "Right vs wrong practices",
      description: "Simple language guidance on what to avoid and what actually helps in day‑to‑day life.",
    },
    {
      title: "Remedies with reasoning",
      description: "Understand the &quot;why&quot; behind common remedies instead of blindly following steps.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-10">
      <section className="space-y-3 text-center">
        <h1 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
          Learn Vastu at Your Pace
        </h1>
        <p className="text-sm text-muted-foreground md:text-base">
          This public learning area gives you a flavour of our deeper courses and content without needing an account.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {items.map((i) => (
          <Card key={i.title} className="flex h-full flex-col">
            <CardContent className="flex flex-1 flex-col justify-between p-4">
              <div className="space-y-2">
                <h2 className="text-sm font-semibold md:text-base">{i.title}</h2>
                <p className="text-xs text-muted-foreground md:text-sm">{i.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="rounded-lg border bg-muted/20 p-6 text-center">
        <p className="text-sm text-muted-foreground">
          To access structured courses, saved progress, and personalised suggestions, you can create a free account later.
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          For now, everything on this page is open and doesn&apos;t require login.
        </p>
      </section>
    </div>
  );
}

