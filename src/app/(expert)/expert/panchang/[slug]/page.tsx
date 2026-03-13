"use client";

import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { panchangStatic } from "@/data/staticPages";

const SLUGS = ["muhurt", "grah-rashi", "panchang", "calendar", "vrat-upvas"];

export default function PanchangPage() {
  const params = useParams();
  const slug = params.slug as string;
  const data = slug && SLUGS.includes(slug) ? panchangStatic[slug] : null;

  if (!data) {
    return (
      <div className="space-y-4">
        <h1 className="font-heading text-xl font-semibold">Page not found</h1>
        <p className="text-muted-foreground">The requested panchang page does not exist.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-xl font-semibold">{data.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{data.subtitle}</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>{data.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="space-y-3">
            {data.rows.map((row, i) => (
              <div key={i} className="flex justify-between gap-4 border-b pb-3 last:border-0 last:pb-0">
                <dt className="text-muted-foreground">{row.label}</dt>
                <dd className="font-medium">{row.value}</dd>
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}
