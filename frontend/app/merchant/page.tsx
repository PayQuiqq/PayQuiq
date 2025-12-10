import { StatCard } from "./components/StatCard";
import { QuickActionCard } from "./components/QuickActionCard";
import { TransactionList } from "./components/TransactionList";
import { FiSend, FiDownload, FiActivity } from "react-icons/fi";

export default function MerchantDashboardPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <header className="mt-2 flex flex-col justify-between gap-3 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 md:text-3xl">
            Welcome back!
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Here&apos;s what&apos;s happening with your wallet today.
          </p>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-4">
        <StatCard
          label="Total Balance"
          value="$12,450.00"
          trendLabel="815 12.5%"
          trendPositive
        />
        <StatCard
          label="Sent This Month"
          value="$2,340.00"
          trendLabel="815 8.2%"
          trendPositive
        />
        <StatCard
          label="Received This Month"
          value="$3,890.00"
          trendLabel="815 15.3%"
          trendPositive
        />
        <StatCard label="Total Transactions" value="156" />
      </section>

      <section className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
        <h2 className="mb-4 text-base font-semibold text-slate-900">
          Quick Actions
        </h2>
        <div className="flex flex-col gap-3 md:flex-row">
          <QuickActionCard
            label="Send Payment"
            icon={<FiSend />}
            active
          />
          <QuickActionCard
            label="Receive Payment"
            icon={<FiDownload />}
          />
          <QuickActionCard
            label="View History"
            icon={<FiActivity />}
          />
        </div>
      </section>

      <TransactionList />
    </div>
  );
}
