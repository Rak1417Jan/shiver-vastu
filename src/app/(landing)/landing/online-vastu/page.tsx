import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function LandingOnlineVastuPage() {
  const options = [
    {
      title: "Book a Vastu call",
      description: "Talk to a Vastu expert over voice or video for focused questions about your home or office.",
    },
    {
      title: "Share plans & photos",
      description: "Upload simple sketches or photos so experts can give more contextual suggestions.",
    },
    {
      title: "Get a written summary",
      description: "Receive a clear list of do&apos;s and don&apos;ts after your session so you don&apos;t miss anything.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-10">
      <section className="space-y-3 text-center">
        <h1 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
          Online Vastu, Simplified
        </h1>
        <p className="text-sm text-muted-foreground md:text-base">
          See how an online session typically works before you even sign up.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {options.map((o) => (
          <Card key={o.title} className="flex h-full flex-col">
            <CardContent className="flex flex-1 flex-col justify-between p-4">
              <div className="space-y-2">
                <h2 className="text-sm font-semibold md:text-base">{o.title}</h2>
                <p className="text-xs text-muted-foreground md:text-sm">{o.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="rounded-lg border bg-muted/20 p-6 text-center">
        <p className="text-sm text-muted-foreground">
          When you&apos;re ready, you can browse experts, choose a service, and book a slot — all from your account.
        </p>
        <Button asChild className="mt-3">
          <Link href="/login">Login to book</Link>
        </Button>
        <Button asChild variant="ghost" className="mt-2">
          <Link href="/register">Create a free account</Link>
        </Button>
      </section>
    </div>
  );
}

