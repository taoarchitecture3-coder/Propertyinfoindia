"use client";

import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

interface FunnelTotals {
  total_users: number;
  calculator_users: number;
  documents_generated: number;
  leads: number;
  conversion_rate: string;
}

interface UsageRow {
  date: string;
  calculator_usage: number;
  document_generated: number;
  leads_generated: number;
}

const SERIES = [
  { key: "calculator_usage", name: "Calculators", color: "#ec3013" },
  { key: "document_generated", name: "Documents", color: "#2a78d6" },
  { key: "leads_generated", name: "Leads", color: "#008300" },
] as const;

const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short" });

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-white border-2 border-border p-3">
      <p className="text-[12px] uppercase tracking-[0.06em] font-semibold text-muted-foreground mb-2">
        {formatDate(label)}
      </p>
      {payload.map((entry: any) => (
        <div key={entry.dataKey} className="flex items-center justify-between gap-6 py-0.5">
          <span className="flex items-center gap-2 text-[13px] text-foreground">
            <span className="w-2 h-2 block" style={{ backgroundColor: entry.stroke }} />
            {entry.name}
          </span>
          <span className="text-[13px] font-bold text-foreground font-mono">{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

export default function AnalyticsDashboard() {
  const [totals, setTotals] = useState<FunnelTotals | null>(null);
  const [trend, setTrend] = useState<UsageRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const [funnelRes, usageRes] = await Promise.all([
          fetch("/api/analytics/funnel"),
          fetch("/api/analytics/usage"),
        ]);
        if (funnelRes.ok) setTotals(await funnelRes.json());
        if (usageRes.ok) {
          const body = await usageRes.json();
          setTrend(body.usage_trend || []);
        }
        if (!funnelRes.ok && !usageRes.ok) setError(true);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) {
    return (
      <div className="border border-border bg-card p-12 text-center">
        <p className="text-muted-foreground text-[15px]">Loading analytics…</p>
      </div>
    );
  }

  const hasData = trend.length > 0 || (totals !== null && totals.total_users > 0);

  if (error || !hasData) {
    return (
      <div className="border border-border bg-card p-12">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-2.5 h-2.5 bg-accent block" />
          <span className="text-[13px] uppercase tracking-[0.06em] font-semibold text-foreground">
            No Data Yet
          </span>
        </div>
        <p className="text-[15px] text-muted-foreground max-w-xl">
          Analytics appear after the daily aggregation job has run at least once
          (/api/cron/aggregate, scheduled at midnight UTC). Check that Supabase and
          CRON_SECRET are configured in your deployment environment.
        </p>
      </div>
    );
  }

  const kpis = [
    { label: "Sessions", value: totals?.total_users ?? 0 },
    { label: "Calculator Uses", value: totals?.calculator_users ?? 0 },
    { label: "Documents", value: totals?.documents_generated ?? 0 },
    { label: "Leads", value: totals?.leads ?? 0 },
  ];

  return (
    <div className="space-y-8">
      {/* KPI row */}
      <div className="flex flex-col sm:flex-row border border-border bg-card">
        {kpis.map((kpi, i) => (
          <div
            key={kpi.label}
            className={`flex-1 p-6 ${i < kpis.length - 1 ? "border-b sm:border-b-0 sm:border-r border-border" : ""}`}
          >
            <p className="text-[12px] uppercase tracking-[0.06em] font-semibold text-muted-foreground mb-2">
              {kpi.label}
            </p>
            <p className="text-[32px] font-heading font-extrabold text-foreground leading-none">
              {kpi.value.toLocaleString("en-IN")}
            </p>
          </div>
        ))}
        <div className="flex-1 p-6 bg-primary border-t sm:border-t-0 sm:border-l border-border">
          <p className="text-[12px] uppercase tracking-[0.06em] font-semibold text-primary-foreground/80 mb-2">
            Conversion
          </p>
          <p className="text-[32px] font-heading font-extrabold text-primary-foreground leading-none">
            {totals?.conversion_rate ?? "0%"}
          </p>
        </div>
      </div>

      {/* Trend chart */}
      <div className="border border-border bg-card p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b-[2px] border-foreground/40 pb-4">
          <h3 className="text-[14px] uppercase tracking-[0.06em] font-bold text-foreground">
            30-Day Activity
          </h3>
          <div className="flex flex-wrap items-center gap-4">
            {SERIES.map((s) => (
              <span key={s.key} className="flex items-center gap-2 text-[12px] uppercase tracking-[0.06em] font-semibold text-foreground">
                <span className="w-2.5 h-2.5 block" style={{ backgroundColor: s.color }} />
                {s.name}
              </span>
            ))}
          </div>
        </div>

        {trend.length > 0 ? (
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trend} margin={{ top: 8, right: 16, bottom: 0, left: -16 }}>
                <CartesianGrid vertical={false} stroke="#201e1d" strokeOpacity={0.08} />
                <XAxis
                  dataKey="date"
                  tickFormatter={formatDate}
                  tick={{ fill: "#82807f", fontSize: 12 }}
                  tickLine={false}
                  axisLine={{ stroke: "#a09e9d" }}
                  minTickGap={24}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: "#82807f", fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  content={<ChartTooltip />}
                  cursor={{ stroke: "#201e1d", strokeOpacity: 0.25 }}
                />
                {SERIES.map((s) => (
                  <Line
                    key={s.key}
                    type="monotone"
                    dataKey={s.key}
                    name={s.name}
                    stroke={s.color}
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4, strokeWidth: 2, stroke: "#eae9e9" }}
                    isAnimationActive={false}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="text-muted-foreground text-[15px] py-8">
            No daily trend rows yet — totals above come from lifetime aggregates.
          </p>
        )}

        {/* Table view */}
        {trend.length > 0 && (
          <details className="mt-6">
            <summary className="cursor-pointer text-[13px] uppercase tracking-[0.06em] font-semibold text-muted-foreground hover:text-foreground transition-colors select-none">
              View data table
            </summary>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-[13px]">
                <thead>
                  <tr className="border-b-[2px] border-foreground/40">
                    <th className="py-2 pr-4 text-[12px] uppercase tracking-[0.06em] font-semibold text-muted-foreground">Date</th>
                    {SERIES.map((s) => (
                      <th key={s.key} className="py-2 pr-4 text-[12px] uppercase tracking-[0.06em] font-semibold text-muted-foreground">
                        {s.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {trend.map((row) => (
                    <tr key={row.date} className="border-b border-border">
                      <td className="py-2 pr-4 text-foreground">{formatDate(row.date)}</td>
                      <td className="py-2 pr-4 font-mono">{row.calculator_usage}</td>
                      <td className="py-2 pr-4 font-mono">{row.document_generated}</td>
                      <td className="py-2 pr-4 font-mono">{row.leads_generated}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        )}
      </div>
    </div>
  );
}
