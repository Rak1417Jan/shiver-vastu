import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function VerifyOtpPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading text-xl">Verify OTP</CardTitle>
        <CardDescription>Enter the code sent to your phone/email (static UI)</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="otp">OTP</Label>
            <Input id="otp" type="text" placeholder="000000" maxLength={6} />
          </div>
          <Button type="submit" className="w-full">Verify</Button>
        </form>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          <Link href="/login" className="text-primary hover:underline">Back to login</Link>
        </p>
      </CardContent>
    </Card>
  );
}
