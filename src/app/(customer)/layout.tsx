import { CustomerSidebar } from "@/components/customer/CustomerSidebar";
import { BottomNav } from "@/components/customer/BottomNav";
import { Footer } from "@/components/shared/Footer";
import { CustomerAuthGuard } from "@/components/customer/CustomerAuthGuard";

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CustomerAuthGuard>
      <div className="flex min-h-dvh flex-col pb-16 md:pb-0">
        <div className="flex min-h-dvh flex-1">
          <CustomerSidebar />
          <div className="min-w-0 flex-1 flex flex-col">
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </div>
        <BottomNav />
      </div>
    </CustomerAuthGuard>
  );
}
