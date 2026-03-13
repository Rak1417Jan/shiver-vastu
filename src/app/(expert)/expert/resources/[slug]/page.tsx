"use client";

import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { resourcesStatic } from "@/data/staticPages";

const SLUGS = ["blogs", "articles", "case-studies", "gallery"];

export default function ResourcesPage() {
  const params = useParams();
  const slug = params.slug as string;
  const data = slug && SLUGS.includes(slug) ? resourcesStatic[slug] : null;

  if (!data) {
    return (
      <div className="space-y-4">
        <h1 className="font-heading text-xl font-semibold">Page not found</h1>
        <p className="text-muted-foreground">The requested resource page does not exist.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="font-heading text-xl font-semibold">{data.title}</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {data.items.map((item, i) => (
          <Card key={i}>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">{item.title}</CardTitle>
              {item.date !== "—" && <p className="text-sm text-muted-foreground">{item.date}</p>}
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{item.excerpt}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
