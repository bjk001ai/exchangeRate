"use client";

import React from "react";
import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
} from "recharts";
import { ChartComponentProps } from "@/types";

export default function RateChart({ currency, data }: ChartComponentProps) {
    // 수익화 팁: 현재 가격이 30일 평균보다 낮으면 초록색(상승/매수적기), 높으면 주황색 레이블링
    const latestRate = data[data.length - 1]?.rate || 0;
    const prevRate = data[data.length - 2]?.rate || 0;
    const isDropped = latestRate < prevRate;

    return (
        <div className="w-full p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
            {/* 차트 상단 헤더 영역 */}
            <div className="flex justify-between items-center mb-6">
                <div>
                    <span className="text-sm font-medium text-slate-400 uppercase">{currency} / USD 추이</span>
                    <h3 className="text-2xl font-bold text-slate-800 dark:text-white mt-1">
                        {latestRate.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </h3>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${isDropped ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                    }`}>
                    {isDropped ? "📉 매수 적기" : "📈 관망 추천"}
                </span>
            </div>

            {/* 실시간 차트 렌더링 (ResponsiveContainer로 반응형 대응) */}
            <div className="w-full h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#0d9488" stopOpacity={0.2} />
                                <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis
                            dataKey="date"
                            tickLine={false}
                            axisLine={false}
                            tick={{ fontSize: 11, fill: '#94a3b8' }}
                        />
                        <YAxis
                            domain={['auto', 'auto']}
                            tickLine={false}
                            axisLine={false}
                            tick={{ fontSize: 11, fill: '#94a3b8' }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#1e293b',
                                borderRadius: '8px',
                                border: 'none',
                                color: '#fff',
                                fontSize: '12px'
                            }}
                        />
                        <Area
                            type="monotone"
                            dataKey="rate"
                            stroke="#0d9488"
                            strokeWidth={2.5}
                            fillOpacity={1}
                            fill="url(#colorRate)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}