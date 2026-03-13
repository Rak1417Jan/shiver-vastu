import { Card, CardContent } from "@/components/ui/card";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-10">
      <h1 className="font-heading text-3xl font-bold">Contact Us</h1>
      <p className="text-muted-foreground">
        Have questions? Reach out to the Vastu Platform team.
      </p>
      <Card>
        <CardContent className="p-6">
          <p className="text-sm text-muted-foreground">
            Email: support@vastuplatform.com (static UI — no backend)
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            For bookings and consultations, please sign up or login and use the platform.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
