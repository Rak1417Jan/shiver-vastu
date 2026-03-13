"use client";

import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { eventsStatic } from "@/data/staticPages";

const SLUGS = ["job-fair", "webinars", "registration", "live-sessions"];

export default function EventsPage() {
  const params = useParams();
  const slug = params.slug as string;
  const data = slug && SLUGS.includes(slug) ? eventsStatic[slug] : null;

  if (!data) {
    return (
      <div className="space-y-4">
        <h1 className="font-heading text-xl font-semibold">Page not found</h1>
        <p className="text-muted-foreground">The requested events page does not exist.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="font-heading text-xl font-semibold">{data.title}</h1>
      <ul className="space-y-3">
        {data.items.map((item, i) => (
          <Card key={i}>
            <CardContent className="flex flex-wrap items-center justify-between gap-4 p-4">
              <div>
                <p className="font-medium">{item.title}</p>
                <p className="text-sm text-muted-foreground">{item.date}</p>
              </div>
              <Badge variant="secondary">{item.status}</Badge>
            </CardContent>
          </Card>
        ))}
      </ul>
    </div>
  );
}
