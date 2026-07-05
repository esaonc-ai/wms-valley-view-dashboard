import {
  FACILITY,
  LAST_REFRESHED,
  ORDER_TRENDS,
  TODAY_ORDERS,
  ACTIVE_ORDERS,
  TASK_SUMMARY,
  RECENT_ORDERS_2DAY,
} from "@/data/dashboard-data";

function MetricCard({
  title,
  value,
  subtitle,
  color = "blue",
}: {
  title: string;
  value: string | number;
  subtitle?: string;
  color?: "blue" | "green" | "amber" | "red" | "purple";
}) {
  const colorMap = {
    blue: "border-l-blue-500",
    green: "border-l-emerald-500",
    amber: "border-l-amber-500",
    red: "border-l-red-500",
    purple: "border-l-purple-500",
  };
  return (
    <div
      className={`bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 border-l-4 ${colorMap[color]} p-5 shadow-sm`}
    >
      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
        {title}
      </p>
      <p className="mt-1 text-3xl font-bold tracking-tight">{value}</p>
      {subtitle && (
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}

function OrderTrendChart() {
  const max = Math.max(...ORDER_TRENDS.map((d) => d.orders));
  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
      <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-4">
        7-Day Order Volume
      </h3>
      <div className="flex items-end gap-2 h-40">
        {ORDER_TRENDS.map((d) => {
          const height = (d.orders / max) * 100;
          return (
            <div key={d.date} className="flex-1 flex flex-col items-center gap-1">
              <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                {d.orders}
              </span>
              <div
                className="w-full bg-blue-500 dark:bg-blue-400 rounded-t transition-all"
                style={{ height: `${height}%` }}
              />
              <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {d.label}
              </span>
            </div>
          );
        })}
      </div>
      <div className="mt-3 text-right text-xs text-gray-400">
        7-day total: {ORDER_TRENDS.reduce((s, d) => s + d.orders, 0).toLocaleString()} orders
      </div>
    </div>
  );
}

function TaskSummaryTable() {
  const tasks = [
    { name: "Pick", ...TASK_SUMMARY.pickTask },
    { name: "Pack", ...TASK_SUMMARY.packTask },
    { name: "Put Away", ...TASK_SUMMARY.putAwayTask },
    { name: "Replenishment", ...TASK_SUMMARY.replenishmentTask },
    { name: "Movement", ...TASK_SUMMARY.movementTask },
    { name: "Receive", ...TASK_SUMMARY.receiveTask },
    { name: "Load", ...TASK_SUMMARY.loadTask },
    { name: "Put Back", ...TASK_SUMMARY.putBackTask },
    { name: "Return", ...TASK_SUMMARY.returnTask },
    { name: "Cycle Count", ...TASK_SUMMARY.cycleCountTask },
    { name: "General", ...TASK_SUMMARY.generalTask },
    { name: "Internal Transfer Out", ...TASK_SUMMARY.internalTransferOut },
  ];

  const activeTasks = tasks.filter((t) => t.inProgress > 0 || t.new > 0);

  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
      <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-4">
        Task Status Summary
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="text-left py-2 font-medium text-gray-500 dark:text-gray-400">
                Task Type
              </th>
              <th className="text-right py-2 font-medium text-amber-600 dark:text-amber-400">
                New
              </th>
              <th className="text-right py-2 font-medium text-blue-600 dark:text-blue-400">
                In Progress
              </th>
              <th className="text-right py-2 font-medium text-gray-500 dark:text-gray-400">
                Total
              </th>
            </tr>
          </thead>
          <tbody>
            {activeTasks.map((t) => (
              <tr
                key={t.name}
                className="border-b border-gray-100 dark:border-gray-800 last:border-0"
              >
                <td className="py-2 font-medium">{t.name}</td>
                <td className="py-2 text-right">
                  {t.new > 0 && (
                    <span className="inline-flex items-center rounded-full bg-amber-50 dark:bg-amber-900/30 px-2 py-0.5 text-xs font-medium text-amber-700 dark:text-amber-300">
                      {t.new.toLocaleString()}
                    </span>
                  )}
                </td>
                <td className="py-2 text-right">
                  {t.inProgress > 0 && (
                    <span className="inline-flex items-center rounded-full bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 text-xs font-medium text-blue-700 dark:text-blue-300">
                      {t.inProgress.toLocaleString()}
                    </span>
                  )}
                </td>
                <td className="py-2 text-right font-medium">
                  {(t.new + t.inProgress).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-gray-300 dark:border-gray-600">
              <td className="py-2 font-bold">Total</td>
              <td className="py-2 text-right font-bold">
                {activeTasks.reduce((s, t) => s + t.new, 0).toLocaleString()}
              </td>
              <td className="py-2 text-right font-bold">
                {activeTasks.reduce((s, t) => s + t.inProgress, 0).toLocaleString()}
              </td>
              <td className="py-2 text-right font-bold">
                {activeTasks
                  .reduce((s, t) => s + t.new + t.inProgress, 0)
                  .toLocaleString()}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

function ActiveOrdersPipeline() {
  const stages = [
    { name: "Picking", count: ACTIVE_ORDERS.byStatus.PICKING, color: "bg-amber-500" },
    { name: "Packed", count: ACTIVE_ORDERS.byStatus.PACKED, color: "bg-blue-500" },
    { name: "Loading", count: ACTIVE_ORDERS.byStatus.LOADING, color: "bg-purple-500" },
    { name: "Loaded", count: ACTIVE_ORDERS.byStatus.LOADED, color: "bg-emerald-500" },
  ];
  const max = Math.max(...stages.map((s) => s.count));

  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
      <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
        Active Order Pipeline
      </h3>
      <p className="text-xs text-gray-400 dark:text-gray-500 mb-4">
        {ACTIVE_ORDERS.total} orders in fulfillment
      </p>
      <div className="space-y-3">
        {stages.map((s) => (
          <div key={s.name} className="flex items-center gap-3">
            <span className="w-16 text-sm text-gray-600 dark:text-gray-400 shrink-0">
              {s.name}
            </span>
            <div className="flex-1 h-7 bg-gray-100 dark:bg-gray-800 rounded overflow-hidden">
              <div
                className={`h-full ${s.color} rounded flex items-center px-2 transition-all`}
                style={{ width: `${(s.count / max) * 100}%` }}
              >
                <span className="text-xs font-bold text-white">{s.count}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TopCustomers() {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
      <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-4">
        Today&apos;s Top Customers
      </h3>
      <div className="space-y-2">
        {TODAY_ORDERS.topCustomers.slice(0, 5).map((c, i) => (
          <div key={c.id} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-xs font-medium text-gray-500">
                {i + 1}
              </span>
              <span className="text-sm font-mono">{c.id}</span>
            </div>
            <span className="text-sm font-medium">{c.orders} orders</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TopCarriers() {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
      <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-4">
        Today&apos;s Carriers
      </h3>
      <div className="space-y-2">
        {TODAY_ORDERS.topCarriers.map((c, i) => (
          <div key={c.id} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-xs font-medium text-gray-500">
                {i + 1}
              </span>
              <span className="text-sm font-mono">{c.id}</span>
            </div>
            <span className="text-sm font-medium">{c.orders} orders</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function RecentPerformance() {
  const successRate = (
    (RECENT_ORDERS_2DAY.shipped / RECENT_ORDERS_2DAY.total) *
    100
  ).toFixed(1);
  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
      <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-4">
        48-Hour Performance
      </h3>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-2xl font-bold text-emerald-600">{successRate}%</p>
          <p className="text-xs text-gray-500">Ship success rate</p>
        </div>
        <div>
          <p className="text-2xl font-bold">{RECENT_ORDERS_2DAY.total}</p>
          <p className="text-xs text-gray-500">Total orders</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-red-500">
            {RECENT_ORDERS_2DAY.cancelled}
          </p>
          <p className="text-xs text-gray-500">Cancelled</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-amber-500">
            {RECENT_ORDERS_2DAY.slaDelay}
          </p>
          <p className="text-xs text-gray-500">SLA delays</p>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const totalActiveTasks = Object.values(TASK_SUMMARY).reduce(
    (s, t) => s + t.inProgress + t.new,
    0
  );

  return (
    <main className="flex-1 p-6 max-w-7xl mx-auto w-full">
      <header className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              {FACILITY.name} Warehouse
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Facility {FACILITY.id} &middot; Tenant {FACILITY.tenant}
            </p>
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400 text-right">
            <p>
              Last refreshed:{" "}
              {new Date(LAST_REFRESHED).toLocaleString("en-US", {
                timeZone: FACILITY.timezone,
                month: "short",
                day: "numeric",
                hour: "numeric",
                minute: "2-digit",
              })}
            </p>
            <p className="text-xs">{FACILITY.timezone}</p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <MetricCard
          title="Orders Today"
          value={TODAY_ORDERS.total}
          subtitle={`${TODAY_ORDERS.shipped} shipped`}
          color="green"
        />
        <MetricCard
          title="Active Orders"
          value={ACTIVE_ORDERS.total}
          subtitle="In fulfillment pipeline"
          color="blue"
        />
        <MetricCard
          title="Active Tasks"
          value={totalActiveTasks.toLocaleString()}
          subtitle="Across all task types"
          color="purple"
        />
        <MetricCard
          title="7-Day Avg"
          value={Math.round(
            ORDER_TRENDS.reduce((s, d) => s + d.orders, 0) / ORDER_TRENDS.length
          )}
          subtitle="Orders per day"
          color="amber"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <OrderTrendChart />
        <ActiveOrdersPipeline />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <TaskSummaryTable />
        </div>
        <div className="space-y-6">
          <RecentPerformance />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TopCustomers />
        <TopCarriers />
      </div>

      <footer className="mt-12 pt-6 border-t border-gray-200 dark:border-gray-800 text-center text-xs text-gray-400 dark:text-gray-500">
        Valley View WMS Dashboard &middot; Data sourced from WISE APIs &middot;{" "}
        {FACILITY.id}
      </footer>
    </main>
  );
}
