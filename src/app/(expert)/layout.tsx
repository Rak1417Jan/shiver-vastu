import { ExpertSidebar } from "@/components/expert/ExpertSidebar";
import { ExpertAuthGuard } from "@/components/expert/ExpertAuthGuard";

export default function ExpertLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ExpertAuthGuard>
      <div className="flex min-h-dvh">
        <ExpertSidebar />
        <main className="min-w-0 flex-1 overflow-auto">
          <div className="mx-auto w-full max-w-6xl px-4 py-6">{children}</div>
        </main>
      </div>
    </ExpertAuthGuard>
  );
}
