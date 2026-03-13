"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockCrmContacts } from "@/data/staticPages";

export default function CrmPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-heading text-xl font-semibold">CRM</h1>
      <Card>
        <CardHeader>
          <CardTitle>Contacts</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {mockCrmContacts.map((c) => (
              <li key={c.id}>
                <Link href={`/clients/${c.id}`}>
                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border p-3 transition hover:bg-muted/50">
                    <div>
                      <p className="font-medium">{c.name}</p>
                      <p className="text-sm text-muted-foreground">Last contact: {c.lastContact} · {c.bookings} bookings</p>
                    </div>
                    <Badge variant="secondary">{c.segment}</Badge>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
