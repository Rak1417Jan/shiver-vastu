"use client";

import { useMemo, useState } from "react";
import { AstrologerCard } from "@/components/shared/AstrologerCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { mockAstrologers } from "@/data/mock";
import { Search } from "lucide-react";

export default function AstrologersPage() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"rating" | "price" | "experience">("rating");

  const filtered = useMemo(() => {
    let list = [...mockAstrologers];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.specializations.some((s) => s.toLowerCase().includes(q)) ||
          a.languages.some((l) => l.toLowerCase().includes(q))
      );
    }
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    if (sort === "price") list.sort((a, b) => a.priceFrom - b.priceFrom);
    if (sort === "experience") list.sort((a, b) => b.experience - a.experience);
    return list;
  }, [search, sort]);

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6">
      <h1 className="font-heading text-2xl font-bold tracking-tight">Browse Astrologers</h1>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name, specialization, language..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className="rounded-md border border-input bg-background px-3 py-2 text-sm"
          value={sort}
          onChange={(e) => setSort(e.target.value as "rating" | "price" | "experience")}
        >
          <option value="rating">Rating</option>
          <option value="price">Price: Low to High</option>
          <option value="experience">Experience</option>
        </select>
      </div>
      <p className="text-sm text-muted-foreground">Found {filtered.length} astrologers</p>
      {filtered.length === 0 ? (
        <div className="rounded-xl border bg-card p-8 text-center">
          <p className="text-muted-foreground">No astrologers found. Try clearing filters.</p>
          <Button variant="outline" className="mt-3" onClick={() => { setSearch(""); }}>
            Clear filters
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((a) => (
            <AstrologerCard key={a.id} astrologer={a} />
          ))}
        </div>
      )}
    </div>
  );
}
