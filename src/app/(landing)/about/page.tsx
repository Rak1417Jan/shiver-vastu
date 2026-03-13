import { Card, CardContent } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-10">
      <h1 className="font-heading text-3xl font-bold">About Us</h1>
      <p className="text-muted-foreground">
        Vastu Platform connects you with certified Vastu consultants for residential, commercial, and land consultations. Our mission is to make expert Vastu guidance accessible to everyone.
      </p>
      <Card>
        <CardContent className="p-6">
          <h2 className="font-semibold">Our Values</h2>
          <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-muted-foreground">
            <li>Authentic Vastu Shastra principles</li>
            <li>Verified experts with proven experience</li>
            <li>Practical remedies without unnecessary demolition</li>
            <li>Transparent pricing and booking</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
