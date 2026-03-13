import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-gradient-to-br from-primary/10 via-background to-secondary/10 p-4">
      <Link href="/" className="font-heading mb-6 text-lg font-bold text-primary">
        Vastu Platform
      </Link>
      <div className="w-full max-w-md">{children}</div>
    </div>
  );
}
