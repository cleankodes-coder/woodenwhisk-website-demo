import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Clock,
  DollarSign,
  FileText,
  PackageCheck,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { DashboardLayout } from '../../components/DashboardLayout';
import { StatusIndicator } from '../../components/StatusIndicator';
import { useDemo } from '../../context/DemoContext';
import {
  addDaysToDateStr,
  formatAud,
  formatDisplayDate,
  formatTimestampSydney,
  getSydneyNow,
} from '../../utils/policyAndFormat';

export const ManagerOverviewPage: React.FC = () => {
  const { state, switchDemoRole, approveQuotation } = useDemo();
  const [dateRange, setDateRange] = useState<'all' | 'upcoming14' | 'past14'>('all');

  useEffect(() => {
    if (state.activeRole !== 'manager') {
      switchDemoRole('manager');
    }
  }, [state.activeRole, switchDemoRole]);

  const sydneyToday = getSydneyNow().dateStr;

  const filteredEnquiries = useMemo(() => {
    const plus14 = addDaysToDateStr(sydneyToday, 14);
    const minus14 = addDaysToDateStr(sydneyToday, -14);
    return state.enquiries.filter((e) => {
      if (dateRange === 'upcoming14') {
        return e.eventDate >= sydneyToday && e.eventDate <= plus14;
      }
      if (dateRange === 'past14') {
        return e.eventDate >= minus14 && e.eventDate <= sydneyToday;
      }
      return true;
    });
  }, [dateRange, state.enquiries, sydneyToday]);

  const kpis = useMemo(() => {
    const totalEnquiries = filteredEnquiries.length;
    const awaitingQuotation = filteredEnquiries.filter(
      (e) =>
        e.status === 'New' ||
        e.status === 'In Review' ||
        e.status === 'Awaiting Information'
    ).length;
    const quotesAwaitingApproval = state.quotations.filter(
      (q) => q.status === 'Manager Review'
    ).length;
    const confirmedOrders = state.orders.filter(
      (o) => o.prepStatus !== 'Completed — Demo'
    ).length;
    const pipelineValue = filteredEnquiries
      .filter((e) => e.status !== 'Cancelled' && e.status !== 'Completed — Demo')
      .reduce((sum, e) => sum + e.indicativeValueAud, 0);
    const overdueFollowUps = state.followUps.filter(
      (f) => !f.completed && f.dueDate < sydneyToday
    ).length;

    return {
      totalEnquiries,
      awaitingQuotation,
      quotesAwaitingApproval,
      confirmedOrders,
      pipelineValue,
      overdueFollowUps,
    };
  }, [filteredEnquiries, state.followUps, state.orders, state.quotations, sydneyToday]);

  const enquiryTrend = useMemo(() => {
    const map = new Map<string, number>();
    filteredEnquiries.forEach((e) => {
      map.set(e.eventDate, (map.get(e.eventDate) ?? 0) + 1);
    });
    return Array.from(map.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, count]) => ({
        date: date.slice(5),
        enquiries: count,
      }));
  }, [filteredEnquiries]);

  const quotePipeline = useMemo(() => {
    const groups = [
      { stage: 'Draft', count: 0 },
      { stage: 'Review', count: 0 },
      { stage: 'Approved', count: 0 },
      { stage: 'Sent', count: 0 },
      { stage: 'Order', count: 0 },
    ];
    state.quotations.forEach((q) => {
      if (q.status === 'Draft' || q.status === 'Rejected — Returned to Draft') groups[0].count += 1;
      else if (q.status === 'Manager Review') groups[1].count += 1;
      else if (q.status === 'Approved') groups[2].count += 1;
      else if (q.status === 'Sent (Simulation)') groups[3].count += 1;
      else groups[4].count += 1;
    });
    return groups;
  }, [state.quotations]);

  const pendingApprovals = state.quotations.filter((q) => q.status === 'Manager Review');
  const upcomingOrders = state.orders
    .filter((o) => o.prepStatus !== 'Completed — Demo')
    .sort((a, b) => a.eventDate.localeCompare(b.eventDate))
    .slice(0, 4);

  const kpiCards = [
    {
      label: 'Catering Enquiries',
      value: String(kpis.totalEnquiries),
      sub: `${kpis.awaitingQuotation} awaiting quotation`,
      icon: ClipboardList,
    },
    {
      label: 'Awaiting Approval',
      value: String(kpis.quotesAwaitingApproval),
      sub: 'Manager review queue',
      icon: FileText,
    },
    {
      label: 'Active Demo Orders',
      value: String(kpis.confirmedOrders),
      sub: 'In kitchen schedule',
      icon: PackageCheck,
    },
    {
      label: 'Estimated Pipeline',
      value: formatAud(kpis.pipelineValue),
      sub: 'Active AUD enquiries',
      icon: DollarSign,
    },
    {
      label: 'Overdue Follow-ups',
      value: String(kpis.overdueFollowUps),
      sub: 'Sydney date check',
      icon: AlertCircle,
    },
  ];

  return (
    <DashboardLayout
      mode="manager"
      title="Catering Overview"
      subtitle="An overview of catering enquiries, quotations and operational activity."
    >
      <div className="space-y-6">
        {/* Toolbar + Date Window */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-[#66736E]">
            Computed from active demonstration records · Australia/Sydney
          </p>
          <div className="inline-flex bg-white p-1 rounded-lg border border-[#E6EAE6] self-start sm:self-auto">
            {[
              { id: 'all', label: 'All Dates' },
              { id: 'upcoming14', label: 'Next 14 Days' },
              { id: 'past14', label: 'Past 14 Days' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setDateRange(opt.id as typeof dateRange)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                  dateRange === opt.id
                    ? 'bg-[#075346] text-white'
                    : 'text-[#66736E] hover:text-[#202D27]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Disciplined KPI Strip */}
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {kpiCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="bg-white rounded-xl border border-[#E6EAE6] p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#66736E] truncate">{card.label}</span>
                  <div className="w-7 h-7 rounded-lg bg-[#075346]/8 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-[#075346]" />
                  </div>
                </div>
                <div>
                  <p className="font-mono text-2xl font-semibold text-[#202D27] tabular-nums tracking-tight">
                    {card.value}
                  </p>
                  <p className="text-[11px] text-[#66736E] mt-0.5">{card.sub}</p>
                </div>
              </div>
            );
          })}
        </section>

        {/* Visual Charts Row */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-xl border border-[#E6EAE6] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-[#202D27]">
                  Enquiries by Event Date
                </h2>
                <p className="text-xs text-[#66736E]">Scheduled event distribution</p>
              </div>
              <Link
                to="/manager-demo/analytics"
                className="text-xs font-semibold text-[#075346] hover:text-[#033E35] inline-flex items-center gap-1"
              >
                Full analytics <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="h-52">
              {enquiryTrend.length === 0 ? (
                <div className="h-full flex items-center justify-center text-xs text-[#66736E] bg-[#F7F8F6] rounded-lg">
                  No enquiries in selected date window.
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={enquiryTrend}>
                    <defs>
                      <linearGradient id="whiskEnqGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#075346" stopOpacity={0.22} />
                        <stop offset="95%" stopColor="#075346" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E6EAE6" vertical={false} />
                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 11, fill: '#66736E' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      allowDecimals={false}
                      tick={{ fontSize: 11, fill: '#66736E' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="enquiries"
                      stroke="#075346"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#whiskEnqGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-xl border border-[#E6EAE6] p-5 space-y-3">
            <div>
              <h2 className="text-sm font-semibold text-[#202D27]">Quotation Pipeline</h2>
              <p className="text-xs text-[#66736E]">Current quotes across approval stages</p>
            </div>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={quotePipeline}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E6EAE6" vertical={false} />
                  <XAxis
                    dataKey="stage"
                    tick={{ fontSize: 11, fill: '#66736E' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fontSize: 11, fill: '#66736E' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip />
                  <Bar dataKey="count" fill="#075346" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* Action Queues */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Pending Manager Approvals */}
          <section className="lg:col-span-6 bg-white rounded-xl border border-[#E6EAE6] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-[#202D27]">
                  Quotations Awaiting Approval ({pendingApprovals.length})
                </h2>
                <p className="text-xs text-[#66736E]">
                  Manager verification required before simulated dispatch
                </p>
              </div>
              <Link
                to="/manager-demo/quotations"
                className="text-xs font-semibold text-[#075346] hover:text-[#033E35] inline-flex items-center gap-1"
              >
                All Quotations <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {pendingApprovals.length === 0 ? (
              <p className="text-xs text-[#66736E] py-8 text-center bg-[#F7F8F6] rounded-lg border border-[#E6EAE6]">
                No quotations currently pending approval.
              </p>
            ) : (
              <div className="space-y-2.5">
                {pendingApprovals.map((q) => (
                  <div
                    key={q.id}
                    className="p-3.5 rounded-xl bg-[#F7F8F6] border border-[#E6EAE6] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-[#075346] font-semibold">
                          {q.quoteNumber}
                        </span>
                        <span className="text-[11px] text-[#66736E] font-mono">
                          {q.enquiryRef}
                        </span>
                      </div>
                      <p className="font-semibold text-sm text-[#202D27]">
                        {q.customerName} {q.company ? `(${q.company})` : ''}
                      </p>
                      <p className="text-xs text-[#66736E]">
                        {formatDisplayDate(q.eventDate)} · {q.guestCount} guests · Prepared by{' '}
                        {q.preparedByName}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-sm font-semibold tabular-nums text-[#202D27]">
                        {formatAud(q.totalAud)}
                      </span>
                      <button
                        type="button"
                        onClick={() => approveQuotation(q.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#075346] text-white text-xs font-semibold hover:bg-[#033E35]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Approve
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Upcoming Confirmed Demo Orders */}
          <section className="lg:col-span-6 bg-white rounded-xl border border-[#E6EAE6] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-[#202D27]">Upcoming Demo Orders</h2>
                <p className="text-xs text-[#66736E]">
                  Confirmed schedules in the kitchen pipeline
                </p>
              </div>
              <Link
                to="/manager-demo/orders"
                className="text-xs font-semibold text-[#075346] hover:text-[#033E35] inline-flex items-center gap-1"
              >
                Order Pipeline <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-2.5">
              {upcomingOrders.map((ord) => (
                <div
                  key={ord.id}
                  className="p-3.5 rounded-xl bg-[#F7F8F6] border border-[#E6EAE6] flex items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-[#66736E]">{ord.orderNumber}</span>
                      <StatusIndicator label={ord.prepStatus} />
                    </div>
                    <p className="font-semibold text-sm text-[#202D27]">{ord.customerName}</p>
                    <p className="text-xs text-[#66736E]">
                      {formatDisplayDate(ord.eventDate)} at {ord.serviceTime} · {ord.guestCount}{' '}
                      guests ({ord.fulfilmentMode})
                    </p>
                  </div>
                  <span className="font-mono text-sm font-semibold tabular-nums text-[#202D27]">
                    {formatAud(ord.totalAud)}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Recent Activity Stream */}
        <section className="bg-white rounded-xl border border-[#E6EAE6] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#202D27] flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#075346]" />
              Recent Workflow Activity
            </h2>
            <span className="text-xs text-[#66736E]">
              Latest {Math.min(10, state.activityLogs.length)} of {state.activityLogs.length}{' '}
              events
            </span>
          </div>
          <div className="divide-y divide-[#E6EAE6] text-xs">
            {state.activityLogs.slice(0, 10).map((log) => (
              <div
                key={log.id}
                className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <span className="font-mono text-[#075346] font-medium mr-2">
                    {log.entityRef}
                  </span>
                  <span className="font-semibold text-[#202D27] mr-2">{log.action}</span>
                  <span className="text-[#66736E]">{log.summary}</span>
                </div>
                <span className="font-mono text-[11px] text-[#66736E] shrink-0">
                  {formatTimestampSydney(log.timestamp)}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
};
