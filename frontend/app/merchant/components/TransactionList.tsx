import { FiArrowDownLeft, FiArrowUpRight } from "react-icons/fi";

type TransactionStatus = "completed" | "pending";

interface TransactionItem {
  id: string;
  type: "sent" | "received";
  status: TransactionStatus;
  from: string;
  timeAgo: string;
  amount: string;
  currency: string;
  positive: boolean;
}

const sampleTransactions: TransactionItem[] = [
  {
    id: "1",
    type: "received",
    status: "completed",
    from: "john@example.com",
    timeAgo: "2 hours ago",
    amount: "+250.00",
    currency: "USDC",
    positive: true,
  },
  {
    id: "2",
    type: "sent",
    status: "completed",
    from: "john@example.com",
    timeAgo: "2 hours ago",
    amount: "-125.00",
    currency: "USDC",
    positive: false,
  },
  {
    id: "3",
    type: "sent",
    status: "pending",
    from: "john@example.com",
    timeAgo: "2 hours ago",
    amount: "-500.00",
    currency: "USDC",
    positive: false,
  },
];

export function TransactionList() {
  return (
    <div className="mt-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold text-slate-900">
          Recent Transactions
        </h3>
        <button className="text-xs font-medium text-[#6e00ff] hover:underline">
          See All 86a
        </button>
      </div>

      <div className="space-y-3">
        {sampleTransactions.map((tx) => (
          <div
            key={tx.id}
            className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3"
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-full text-lg ${
                  tx.type === "received"
                    ? "bg-emerald-100 text-emerald-600"
                    : "bg-rose-100 text-rose-600"
                }`}
              >
                {tx.type === "received" ? (
                  <FiArrowDownLeft />
                ) : (
                  <FiArrowUpRight />
                )}
              </div>
              <div className="text-sm">
                <div className="mb-0.5 flex items-center gap-2">
                  <span className="font-medium text-slate-900">
                    {tx.type === "received" ? "Received" : "Sent"}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                      tx.status === "completed"
                        ? "bg-emerald-100 text-emerald-600"
                        : "bg-amber-100 text-amber-600"
                    }`}
                  >
                    {tx.status === "completed" ? "Completed" : "Pending"}
                  </span>
                </div>
                <div className="text-xs text-slate-500">
                  From: {tx.from}
                </div>
                <div className="text-[11px] text-slate-400">{tx.timeAgo}</div>
              </div>
            </div>

            <div className="text-right text-sm font-semibold">
              <div
                className={tx.positive ? "text-emerald-500" : "text-rose-500"}
              >
                {tx.amount}
              </div>
              <div className="text-[11px] text-slate-400">{tx.currency}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
