"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockScheduleSlots } from "@/data/mock";

export default function SchedulePage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Week view</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">Schedule for Mar 1, 2026 (mock)</p>
          <ul className="space-y-2">
            {mockScheduleSlots.map((slot, i) => (
              <li key={i} className="flex items-center justify-between rounded-lg border p-3">
                <span>{slot.time}</span>
                <span className="text-muted-foreground">
                  {slot.customerName || "Free slot"} · {slot.service || "—"}
                </span>
                <span className="text-xs text-muted-foreground">{slot.status}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
