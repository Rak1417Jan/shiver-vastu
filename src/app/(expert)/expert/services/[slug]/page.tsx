"use client";

import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { servicesStatic } from "@/data/staticPages";

const SLUGS = [
  "birth-kundali",
  "match-making",
  "prashna-kundali",
  "daily-personal-worship",
  "major-pujas-homams",
  "domestic-social-ceremonies",
  "life-cycle-rituals",
  "death-post-death-rituals",
];

export default function ServicePage() {
  const params = useParams();
  const slug = params.slug as string;
  const data = slug && SLUGS.includes(slug) ? servicesStatic[slug] : null;

  if (!data) {
    return (
      <div className="space-y-4">
        <h1 className="font-heading text-xl font-semibold">Service not found</h1>
        <p className="text-muted-foreground">The requested service page does not exist.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-xl font-semibold">{data.title}</h1>
        <p className="mt-1 text-muted-foreground">{data.description}</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Offerings</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {data.items.map((item, i) => (
              <li key={i} className="flex items-center justify-between rounded-lg border p-3">
                <div>
                  <p className="font-medium">{item.name}</p>
                  {item.duration && <p className="text-sm text-muted-foreground">{item.duration}</p>}
                </div>
                <span className="font-semibold text-primary">{item.price}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
