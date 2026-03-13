"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export default function ProfilePage() {
  const [name, setName] = useState("Pandit Demo");
  const [phone, setPhone] = useState("+91 98765 43210");
  const [email, setEmail] = useState("demo@astrologer.com");
  const [bio, setBio] = useState("Vedic astrologer with 10+ years experience.");
  const [experience, setExperience] = useState(10);

  const handleSave = () => {
    toast.success("Profile saved (demo)");
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Name</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <Label>Phone</Label>
            <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div>
            <Label>Email</Label>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <Label>Bio</Label>
            <Textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={4} />
          </div>
          <div>
            <Label>Experience (years)</Label>
            <Input type="number" value={experience} onChange={(e) => setExperience(Number(e.target.value))} className="w-24" />
          </div>
          <div>
            <Label>Specializations</Label>
            <p className="text-sm text-muted-foreground">Birth Chart, Match Making, Career (mock multi-select)</p>
          </div>
          <div>
            <Label>KYC</Label>
            <p className="text-sm text-muted-foreground">Upload placeholder (demo)</p>
          </div>
          <Button onClick={handleSave}>Save</Button>
        </CardContent>
      </Card>
    </div>
  );
}
