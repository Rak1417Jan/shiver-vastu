"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { mockClients } from "@/data/mock";

export default function ClientsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "VIP" | "New" | "Regular">("all");

  const filtered = mockClients.filter((c) => {
    const matchSearch = !search.trim() || c.name.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || c.segment === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Input
          placeholder="Search clients..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs"
        />
        <select
          className="rounded-md border border-input bg-background px-3 py-2 text-sm"
          value={filter}
          onChange={(e) => setFilter(e.target.value as "all" | "VIP" | "New" | "Regular")}
        >
          <option value="all">All</option>
          <option value="VIP">VIP</option>
          <option value="New">New</option>
          <option value="Regular">Regular</option>
        </select>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((c) => (
          <Link key={c.id} href={`/clients/${c.id}`}>
            <Card className="transition hover:shadow-md">
              <CardContent className="p-4">
                <p className="font-medium">{c.name}</p>
                <p className="text-sm text-muted-foreground">Last visit: {c.lastVisit}</p>
                <p className="text-sm text-muted-foreground">{c.totalBookings} bookings</p>
                {c.segment && (
                  <span className="mt-2 inline-block rounded bg-primary/10 px-2 py-0.5 text-xs text-primary">
                    {c.segment}
                  </span>
                )}
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
