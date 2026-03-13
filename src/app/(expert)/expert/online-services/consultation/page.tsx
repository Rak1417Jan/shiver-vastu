"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockConsultationSlots } from "@/data/staticPages";

export default function ConsultationPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-heading text-xl font-semibold">Voice / Video Consultation</h1>
      <p className="text-muted-foreground">Manage your consultation availability and slots.</p>
      <Card>
        <CardHeader>
          <CardTitle>Available slots</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {mockConsultationSlots.map((slot) => (
              <li key={slot.id} className="flex flex-wrap items-center justify-between gap-4 rounded-lg border p-3">
                <div>
                  <p className="font-medium">{slot.date} · {slot.time}</p>
                  <p className="text-sm text-muted-foreground">{slot.duration}</p>
                </div>
                {slot.available ? (
                  <Badge variant="default">Available</Badge>
                ) : (
                  <Badge variant="secondary">Booked</Badge>
                )}
                {slot.available && <Button size="sm">Block</Button>}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
