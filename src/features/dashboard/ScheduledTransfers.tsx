"use client";

import useTransfersScheduled from "@/services/financial/transfers-scheduled";

export default function ScheduledTransfers() {
  const { data: scheduledTransfers } = useTransfersScheduled();

  const transfers = scheduledTransfers?.data?.transfers ?? [];

  const rows = transfers.map((transfer) => ({
    id: transfer.id,
    name: transfer.name,
    date: transfer.date,
    amount: transfer.amount,
  }));

  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold">Scheduled Transfers</h3>
        <a href="#" className="text-sm text-neutral-600 underline">
          View All
        </a>
      </div>
      <ul className="space-y-3">
        {rows.map((transfer) => (
          <li
            key={transfer.id}
            className="flex items-center justify-between text-sm"
          >
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-neutral-200" />
              <div>
                <p className="font-medium">{transfer.name}</p>
                <p className="text-neutral-500">{transfer.date}</p>
              </div>
            </div>
            <p className="font-medium">
              ${Math.abs(transfer.amount).toFixed(2)}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
