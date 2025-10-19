"use client";

import { formatDate } from "@/lib/utils";
import useRecentTransactions from "@/services/financial/transaction-recent";
import Image from "next/image";

export default function RecentTransactions() {
  const { data: recentTransactions } = useRecentTransactions();

  const transactions = recentTransactions?.data?.transactions ?? [];

  const rows = transactions.map((transaction) => ({
    name: transaction.name,
    business: transaction.business,
    image: transaction.image,
    type: transaction.type,
    amount: transaction.amount,
    date: transaction.date,
    id: transaction.id,
  }));

  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold">Recent Transaction</h3>
        <a href="#" className="text-sm text-neutral-600 underline">
          View All
        </a>
      </div>
      <ul className="divide-y">
        {rows.map((transaction) => (
          <li
            key={transaction.id}
            className="flex items-center justify-between py-3 text-sm"
          >
            <Image
              src={transaction.image}
              alt={transaction.name}
              width={32}
              height={32}
              className="rounded-full"
            />
            <div>
              <p className="font-medium">{transaction.name}</p>
              <p className="text-neutral-500">{transaction.type}</p>
            </div>
            <p className="w-24 text-right font-medium">${transaction.amount}</p>
            <p className="w-40 text-right text-neutral-500">
              {formatDate(transaction.date)}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
