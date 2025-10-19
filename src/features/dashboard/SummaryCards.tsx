"use client";
import useFinancialSummary from "@/services/financial/summary";

export default function SummaryCards() {
  const { data: financialSummary } = useFinancialSummary();

  const total = financialSummary?.data?.totalBalance?.amount ?? 5240.21;
  const spending = financialSummary?.data?.totalExpense?.amount ?? 250.8;
  const saved = financialSummary?.data?.totalSavings?.amount ?? 550.25;

  const Card = ({ label, value }: { label: string; value: number }) => (
    <div className="rounded-xl bg-white p-4 shadow-sm">
      <p className="text-sm text-neutral-500">{label}</p>
      <p className="mt-2 text-2xl font-bold">{value.toFixed(2)}</p>
    </div>
  );

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <Card label="Total balance" value={total} />
      <Card label="Total spending" value={spending} />
      <Card label="Total saved" value={saved} />
    </div>
  );
}
