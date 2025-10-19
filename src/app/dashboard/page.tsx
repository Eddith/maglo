import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";
import SummaryCards from "@/features/dashboard/SummaryCards";
import WorkingCapital from "@/features/dashboard/WorkingCapital";
import WalletCard from "@/features/dashboard/WalletCard";
import RecentTransactions from "@/features/dashboard/RecentTransactions";
import ScheduledTransfers from "@/features/dashboard/ScheduledTransfers";
import { preventUnauthorizedAccess } from "@/lib/auth/protection";

export default async function DashboardPage() {
  await preventUnauthorizedAccess();

  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-[240px_1fr]">
      <Sidebar />
      <div className="flex min-h-screen flex-col">
        <Topbar />
        <main className="mx-auto w-full max-w-7xl p-4 md:p-6">
          {/* summary cards */}
          <SummaryCards />

          {/* middle grid */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <WorkingCapital />
              <div className="mt-6">
                <RecentTransactions />
              </div>
            </div>

            <div className="space-y-6">
              <WalletCard />
              <ScheduledTransfers />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
