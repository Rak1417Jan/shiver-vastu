"use client";

import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { communicationsStatic } from "@/data/staticPages";

const SLUGS = ["manual", "scheduled", "whatsapp", "templates"];

export default function CommunicationsPage() {
  const params = useParams();
  const slug = params.slug as string;
  const data = slug && SLUGS.includes(slug) ? communicationsStatic[slug] : null;

  if (!data) {
    return (
      <div className="space-y-4">
        <h1 className="font-heading text-xl font-semibold">Page not found</h1>
        <p className="text-muted-foreground">The requested page does not exist.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="font-heading text-xl font-semibold">{data.title}</h1>
      <ul className="space-y-3">
        {data.items.map((item, i) => (
          <Card key={i}>
            <CardContent className="p-4">
              <p className="font-medium">{item.to}</p>
              <p className="text-sm text-muted-foreground">{item.preview}</p>
              {item.date !== "—" && <p className="mt-1 text-xs text-muted-foreground">{item.date}</p>}
            </CardContent>
          </Card>
        ))}
      </ul>
    </div>
  );
}
