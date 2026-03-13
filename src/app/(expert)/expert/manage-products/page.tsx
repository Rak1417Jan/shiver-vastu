"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockProducts } from "@/data/staticPages";

export default function ManageProductsPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-heading text-xl font-semibold">Manage Products</h1>
      <Card>
        <CardHeader>
          <CardTitle>Your products & services</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {mockProducts.map((p) => (
              <li key={p.id} className="flex flex-wrap items-center justify-between gap-4 rounded-lg border p-3">
                <div>
                  <p className="font-medium">{p.name}</p>
                  <p className="text-sm text-muted-foreground">{p.type}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold">₹{p.price}</span>
                  <Badge variant={p.active ? "default" : "secondary"}>{p.active ? "Active" : "Inactive"}</Badge>
                </div>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
