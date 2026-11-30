import React, { useEffect, useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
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
  getSydneyNow,
} from '../../utils/policyAndFormat';

const CHART_COLORS = ['#075346', '#23846B', '#D09B53', '#EFC4A2', '#66736E', '#C65F54'];

export const ManagerAnalyticsPage: React.FC = () => {
  const { state, switchDemoRole, markWalkthroughStep } = useDemo();
  const [dateRange, setDateRange] = useState<'all' | 'upcoming14' | 'past14'>('all');

  useEffect(() => {
    if (state.activeRole !== 'manager') {
      switchDemoRole('manager');
    }
    markWalkthroughStep('reviewedAnalyticsAndNotifs');
  }, [markWalkthroughStep, state.activeRole, switchDemoRole]);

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

  const metrics = useMemo(() => {
    const pipelineValue = filteredEnquiries
      .filter((e) => e.status !== 'Cancelled')
      .reduce((s, e) => s + e.indicativeValueAud, 0);
    const totalGuests = filteredEnquiries.reduce((s, e) => s + e.guestCount, 0);
    const avgQuoteVal =
      state.quotations.length > 0
        ? state.quotations.reduce((s, q) => s + q.totalAud, 0) / state.quotations.length
        : 0;
    const pendingFollowUps = state.followUps.filter((f) => !f.completed).length;
    const overdueFollowUps = state.followUps.filter(
      (f) => !f.completed && f.dueDate < sydneyToday
    ).length;

    return {
      pipelineValue,
      totalGuests,
      avgQuoteVal,
      pendingFollowUps,
      overdueFollowUps,
    };
  }, [filteredEnquiries, state.followUps, state.quotations, sydneyToday]);

  const enquiriesOverTime = useMemo(() => {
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

  const byServiceType = useMemo(() => {
    const map = new Map<string, number>();
    filteredEnquiries.forEach((e) => {
      map.set(e.eventType, (map.get(e.eventType) ?? 0) + 1);
    });
    return Array.from(map.entries()).map(([name, value]) => ({ name, value }));
  }, [filteredEnquiries]);

  const quotesByStatus = useMemo(() => {
    const map = new Map<string, number>();
    state.quotations.forEach((q) => {
      map.set(q.status, (map.get(q.status) ?? 0) + 1);
    });
    return Array.from(map.entries()).map(([status, count]) => ({ status, count }));
  }, [state.quotations]);

  const bySource = useMemo(() => {
    const map = new Map<string, number>();
    filteredEnquiries.forEach((e) => {
      map.set(e.source, (map.get(e.source) ?? 0) + 1);
    });
    return Array.from(map.entries()).map(([name, value]) => ({ name, value }));
  }, [filteredEnquiries]);

  const upcomingEvents = useMemo(() => {
    return filteredEnquiries
      .filter((e) => e.eventDate >= sydneyToday && e.status !== 'Cancelled')
      .sort((a, b) => a.eventDate.localeCompare(b.eventDate))
      .slice(0, 6);
  }, [filteredEnquiries, sydneyToday]);

  return (
    <DashboardLayout
      mode="manager"
      title="Catering Analytics"
      subtitle="All charts and totals are computed from sample demo records — not real business figures."
    >
      <div className="space-y-6">
        {/* Date Filter & Window Context */}
        <div className="bg-white rounded-xl border border-[#E6EAE6] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-[#66736E]">
            Showing <strong className="text-[#202D27] font-semibold">{filteredEnquiries.length}</strong>{' '}
            demonstration enquiries in selected event window · Australia/Sydney
          </p>
          <div className="inline-flex bg-[#F7F8F6] p-1 rounded-lg border border-[#E6EAE6] self-start sm:self-auto">
            {[
              { id: 'all', label: 'All Demo Dates' },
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

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-[#E6EAE6] p-4 space-y-1">
            <p className="text-xs font-medium text-[#66736E]">Demo Pipeline Value</p>
            <p className="font-mono text-2xl font-semibold tabular-nums text-[#202D27] tracking-tight">
              {formatAud(metrics.pipelineValue)}
            </p>
            <p className="text-[11px] text-[#66736E]">Non-cancelled enquiries</p>
          </div>
          <div className="bg-white rounded-xl border border-[#E6EAE6] p-4 space-y-1">
            <p className="text-xs font-medium text-[#66736E]">Average Quote Value</p>
            <p className="font-mono text-2xl font-semibold tabular-nums text-[#202D27] tracking-tight">
              {formatAud(metrics.avgQuoteVal)}
            </p>
            <p className="text-[11px] text-[#66736E]">
              Across {state.quotations.length} demo quotes
            </p>
          </div>
          <div className="bg-white rounded-xl border border-[#E6EAE6] p-4 space-y-1">
            <p className="text-xs font-medium text-[#66736E]">Estimated Total Guests</p>
            <p className="font-mono text-2xl font-semibold tabular-nums text-[#202D27] tracking-tight">
              {metrics.totalGuests}
            </p>
            <p className="text-[11px] text-[#66736E]">Selected window headcount</p>
          </div>
          <div className="bg-white rounded-xl border border-[#E6EAE6] p-4 space-y-1">
            <p className="text-xs font-medium text-[#66736E]">Follow-up Workload</p>
            <p className="font-mono text-2xl font-semibold tabular-nums text-[#202D27] tracking-tight">
              {metrics.pendingFollowUps} open
            </p>
            <p className="text-[11px] text-[#66736E]">
              {metrics.overdueFollowUps} overdue on Sydney date
            </p>
          </div>
        </div>

        {filteredEnquiries.length === 0 ? (
          <div className="bg-white rounded-xl border border-[#E6EAE6] p-12 text-center space-y-2">
            <h2 className="text-base font-semibold text-[#202D27]">
              No enquiries in this date window
            </h2>
            <p className="text-xs text-[#66736E]">
              Select “All Demo Dates” or submit a new enquiry to populate charts.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Enquiries Over Time (Thin-line Area Chart) */}
            <div className="bg-white rounded-xl border border-[#E6EAE6] p-5 space-y-3">
              <div>
                <h2 className="text-sm font-semibold text-[#202D27]">
                  Enquiries by Event Date (Demo)
                </h2>
                <p className="text-xs text-[#66736E]">Scheduled catering dates in window</p>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={enquiriesOverTime}>
                    <defs>
                      <linearGradient id="analyticsAreaGrad" x1="0" y1="0" x2="0" y2="1">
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
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#FFFFFF',
                        borderColor: '#E6EAE6',
                        borderRadius: '10px',
                        fontSize: '12px',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="enquiries"
                      stroke="#075346"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#analyticsAreaGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Enquiries by Service Type */}
            <div className="bg-white rounded-xl border border-[#E6EAE6] p-5 space-y-3">
              <div>
                <h2 className="text-sm font-semibold text-[#202D27]">Enquiries by Event Type</h2>
                <p className="text-xs text-[#66736E]">Category volume across selected records</p>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={byServiceType} layout="vertical" margin={{ left: 16 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E6EAE6" horizontal={false} />
                    <XAxis
                      type="number"
                      allowDecimals={false}
                      tick={{ fontSize: 11, fill: '#66736E' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      type="category"
                      dataKey="name"
                      width={145}
                      tick={{ fontSize: 11, fill: '#202D27' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#FFFFFF',
                        borderColor: '#E6EAE6',
                        borderRadius: '10px',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="value" fill="#075346" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Quotations by Status */}
            <div className="bg-white rounded-xl border border-[#E6EAE6] p-5 space-y-3">
              <div>
                <h2 className="text-sm font-semibold text-[#202D27]">Quotations by Status</h2>
                <p className="text-xs text-[#66736E]">Distribution across approval lifecycle</p>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={quotesByStatus}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E6EAE6" vertical={false} />
                    <XAxis
                      dataKey="status"
                      tick={{ fontSize: 10, fill: '#66736E' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      allowDecimals={false}
                      tick={{ fontSize: 11, fill: '#66736E' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#FFFFFF',
                        borderColor: '#E6EAE6',
                        borderRadius: '10px',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="count" fill="#23846B" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Source of Enquiry */}
            <div className="bg-white rounded-xl border border-[#E6EAE6] p-5 space-y-3">
              <div>
                <h2 className="text-sm font-semibold text-[#202D27]">Source of Enquiry</h2>
                <p className="text-xs text-[#66736E]">Portal, concierge &amp; manual intake mix</p>
              </div>
              <div className="h-64 flex flex-col sm:flex-row items-center gap-4">
                <div className="w-full sm:w-3/5 h-56 sm:h-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={bySource}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={48}
                        outerRadius={78}
                        paddingAngle={2}
                      >
                        {bySource.map((_, idx) => (
                          <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#FFFFFF',
                          borderColor: '#E6EAE6',
                          borderRadius: '10px',
                          fontSize: '12px',
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="w-full sm:w-2/5 space-y-2 text-xs">
                  {bySource.map((entry, idx) => (
                    <div key={entry.name} className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-[#202D27] truncate">
                        <span
                          className="w-2.5 h-2.5 rounded-xs shrink-0"
                          style={{ backgroundColor: CHART_COLORS[idx % CHART_COLORS.length] }}
                        />
                        <span className="truncate">{entry.name}</span>
                      </span>
                      <span className="font-mono font-semibold tabular-nums text-[#66736E]">
                        {entry.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Upcoming Events Table / Mobile Cards */}
        <div className="bg-white rounded-xl border border-[#E6EAE6] overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E6EAE6]">
            <h2 className="text-sm font-semibold text-[#202D27]">
              Upcoming Catering Events (Demo Schedule)
            </h2>
            <p className="text-xs text-[#66736E]">Next scheduled non-cancelled events</p>
          </div>
          {upcomingEvents.length === 0 ? (
            <p className="text-xs text-[#66736E] p-6">No upcoming events in selected window.</p>
          ) : (
            <>
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F7F8F6] text-[#66736E] border-b border-[#E6EAE6]">
                    <tr>
                      <th className="px-4 py-2.5 font-medium">Reference</th>
                      <th className="px-4 py-2.5 font-medium">Customer</th>
                      <th className="px-4 py-2.5 font-medium">Date</th>
                      <th className="px-4 py-2.5 font-medium text-right">Guests</th>
                      <th className="px-4 py-2.5 font-medium">Status</th>
                      <th className="px-4 py-2.5 font-medium text-right">Indicative Value</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6EAE6]">
                    {upcomingEvents.map((ev) => (
                      <tr key={ev.id} className="hover:bg-[#F7F8F6]/60">
                        <td className="px-4 py-3 font-mono text-[#075346] font-medium">
                          {ev.referenceId}
                        </td>
                        <td className="px-4 py-3 font-medium text-[#202D27]">{ev.customerName}</td>
                        <td className="px-4 py-3 text-[#66736E]">
                          {formatDisplayDate(ev.eventDate)}
                        </td>
                        <td className="px-4 py-3 text-right font-mono tabular-nums text-[#202D27]">
                          {ev.guestCount}
                        </td>
                        <td className="px-4 py-3">
                          <StatusIndicator label={ev.status} />
                        </td>
                        <td className="px-4 py-3 text-right font-mono tabular-nums font-semibold text-[#202D27]">
                          {formatAud(ev.indicativeValueAud)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="md:hidden divide-y divide-[#E6EAE6]">
                {upcomingEvents.map((ev) => (
                  <div key={ev.id} className="p-4 space-y-2 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-medium text-[#075346]">{ev.referenceId}</span>
                      <StatusIndicator label={ev.status} />
                    </div>
                    <p className="font-semibold text-sm text-[#202D27]">{ev.customerName}</p>
                    <div className="flex items-center justify-between text-[#66736E]">
                      <span>
                        {formatDisplayDate(ev.eventDate)} · {ev.guestCount} guests
                      </span>
                      <span className="font-mono font-semibold tabular-nums text-[#202D27]">
                        {formatAud(ev.indicativeValueAud)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};
