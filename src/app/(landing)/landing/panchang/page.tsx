import { Card, CardContent } from "@/components/ui/card";

export default function LandingPanchangPage() {
  const sample = {
    date: "17 March 2026",
    tithi: "Tritiya",
    nakshatra: "Mrigashirsha",
    rahuKaal: "3:00 PM – 4:30 PM",
    sunrise: "6:42 AM",
    sunset: "6:38 PM",
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-10">
      <section className="space-y-3 text-center">
        <h1 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
          Panchang – Today&apos;s Snapshot
        </h1>
        <p className="text-sm text-muted-foreground md:text-base">
          A simple, human‑readable view of today&apos;s key Panchang elements so anyone can understand auspicious and inauspicious windows.
        </p>
      </section>

      <Card>
        <CardContent className="grid gap-4 p-6 sm:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Date</p>
            <p className="font-medium">{sample.date}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Tithi</p>
            <p className="font-medium">{sample.tithi}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Nakshatra</p>
            <p className="font-medium">{sample.nakshatra}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Rahu Kaal</p>
            <p className="font-medium">{sample.rahuKaal}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Sunrise</p>
            <p className="font-medium">{sample.sunrise}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Sunset</p>
            <p className="font-medium">{sample.sunset}</p>
          </div>
        </CardContent>
      </Card>

      <section className="space-y-2">
        <h2 className="font-heading text-lg font-semibold">How we use Panchang on Vastu Platform</h2>
        <p className="text-sm text-muted-foreground">
          Inside the customer and expert panels, we use detailed Panchang data to help you pick better Muhurtas
          for griha‑pravesh, business openings, and personal milestones. Here on the public pages, we keep it light
          and educational so anyone can follow along.
        </p>
      </section>
    </div>
  );
}

