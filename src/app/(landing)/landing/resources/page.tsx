import { Card, CardContent } from "@/components/ui/card";

export default function LandingResourcesPage() {
  const sections = [
    {
      title: "Blogs",
      description: "Short, story‑driven pieces that explain why Vastu matters in everyday decisions.",
    },
    {
      title: "Articles",
      description: "Deeper dives into concepts like directions, elements, and practical remedies.",
    },
    {
      title: "Case studies",
      description: "Anonymous examples of how simple changes helped homes and offices feel more balanced.",
    },
    {
      title: "Gallery",
      description: "Before/after layouts, on‑site visits, and educational visuals from our experts.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-10">
      <section className="space-y-3 text-center">
        <h1 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
          Vastu Learning Resources
        </h1>
        <p className="text-sm text-muted-foreground md:text-base">
          A high‑level index of the content types we publish on Vastu Platform. These examples are public and don&apos;t
          require any login.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {sections.map((s) => (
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
    </div>
  );
}

