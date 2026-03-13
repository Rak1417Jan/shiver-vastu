import Link from "next/link";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

export default function LandingPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-10">
      {/* Hero */}
      <section className="space-y-6 text-center">
        <h1 className="font-heading text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
          Balance Your Space, Harmonize Your Life with Expert Vastu Guidance
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Connect with certified Vastu consultants for home, office, and land consultations.
        </p>
        <div className="mx-auto flex max-w-xl flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search for Vastu experts by name, specialization, location..."
              className="pl-9"
            />
          </div>
          <Button size="lg" className="shrink-0" asChild>
            <Link href="/landing/services">Search</Link>
          </Button>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href="/landing/services">Book Consultation</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/landing/panchang">Check Vastu Tips</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/landing/learning">Free Vastu Quiz</Link>
          </Button>
        </div>
      </section>

      {/* Why Vastu */}
      <section>
        <h2 className="font-heading mb-6 text-2xl font-semibold">Why Vastu Matters</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold text-primary">Harmony & Balance</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Align your space with natural energies for peace and prosperity.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold text-primary">Expert Guidance</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Certified consultants for residential, commercial, and land Vastu.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold text-primary">Practical Remedies</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Solutions that work without demolition—yantras, placement, and more.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* How it works */}
      <section>
        <h2 className="font-heading mb-6 text-2xl font-semibold">How It Works</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardContent className="p-6">
              <p className="text-2xl font-bold text-primary">1.</p>
              <p className="mt-2 font-semibold">Find</p>
              <p className="text-sm text-muted-foreground">
                Browse Vastu experts by experience, rating, and location.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-2xl font-bold text-primary">2.</p>
              <p className="mt-2 font-semibold">Book</p>
              <p className="text-sm text-muted-foreground">
                Choose a slot and pay securely via wallet or UPI.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-2xl font-bold text-primary">3.</p>
              <p className="mt-2 font-semibold">Consult</p>
              <p className="text-sm text-muted-foreground">
                Get a Vastu report or live guidance for your property.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-2xl bg-primary/10 p-8 text-center">
        <h2 className="font-heading text-2xl font-semibold">Ready to transform your space?</h2>
        <p className="mt-2 text-muted-foreground">
          Join thousands who have found balance with Vastu Platform.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button size="lg" asChild>
            <Link href="/register">Sign up free</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/login">Login</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
