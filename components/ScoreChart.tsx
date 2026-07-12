"use client";

import { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface ScoreChartProps {
  scores: {
    score: number;
    totalQuestions: number;
    date: string | Date;
  }[];
}

export function ScoreChart({ scores }: ScoreChartProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="h-full w-full rounded-2xl bg-aqua-50 dark:bg-navy-850 animate-pulse" />;
  }

  if (!scores || scores.length === 0) {
    return (
      <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-aqua-200 dark:border-navy-800 bg-white/30 dark:bg-navy-900/30 p-6 text-center text-sm font-medium text-slate-400 dark:text-slate-500">
        Take your first quiz to begin tracking performance.
      </div>
    );
  }

  // Format the data for recharts
  const data = scores.map((s, index) => {
    const d = new Date(s.date);
    const dateStr = d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    return {
      attempt: index + 1,
      date: dateStr,
      score: s.score,
      total: s.totalQuestions || 10,
      percentage: Math.round((s.score / (s.totalQuestions || 10)) * 100),
    };
  });

  return (
    <div className="w-full h-full min-h-[180px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
        >
          <defs>
            <linearGradient id="scoreColor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#26C6DA" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#26C6DA" stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" className="dark:stroke-navy-800" />
          <XAxis
            dataKey="date"
            tickLine={false}
            axisLine={false}
            stroke="#94A3B8"
            fontSize={11}
            fontWeight={600}
          />
          <YAxis
            domain={[0, 10]}
            tickLine={false}
            axisLine={false}
            stroke="#94A3B8"
            fontSize={11}
            fontWeight={600}
            tickCount={6}
          />
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const item = payload[0].payload;
                return (
                  <div className="rounded-xl border border-aqua-200 dark:border-navy-700 bg-white dark:bg-navy-800 p-3 shadow-md text-xs font-semibold">
                    <p className="text-slate-400 dark:text-slate-500">{item.date}</p>
                    <p className="mt-1 text-aqua-600 dark:text-aqua-400 text-sm font-bold">
                      Score: {item.score} / {item.total}
                    </p>
                    <p className="text-slate-500 dark:text-slate-350">
                      Accuracy: {item.percentage}%
                    </p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Area
            type="monotone"
            dataKey="score"
            stroke="#0891B2"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#scoreColor)"
            activeDot={{ r: 6, strokeWidth: 0, fill: "#0E7490" }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
