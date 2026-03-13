"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockLeads } from "@/data/staticPages";

export default function LeadsPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-heading text-xl font-semibold">Lead Management</h1>
      <Card>
        <CardHeader>
          <CardTitle>Leads</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {mockLeads.map((l) => (
              <li key={l.id} className="flex flex-wrap items-center justify-between gap-4 rounded-lg border p-3">
                <div>
                  <p className="font-medium">{l.name}</p>
                  <p className="text-sm text-muted-foreground">{l.source} · {l.date}</p>
                </div>
                <Badge variant="secondary">{l.status}</Badge>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
