"use client";

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MoreHorizontal } from 'lucide-react';

const data = [
  { name: '04-01', value: 3.5 },
  { name: '04-02', value: 4.2 },
  { name: '04-03', value: 2.8 },
  { name: '04-04', value: 3.0 },
  { name: '04-05', value: 5.5 },
  { name: '04-06', value: 8.2 },
  { name: '04-07', value: 9.0 },
  { name: '04-08', value: 4.1 },
  { name: '04-09', value: 4.5 },
  { name: '04-10', value: 3.8 },
  { name: '04-11', value: 4.9 },
  { name: '04-12', value: 6.2 },
  { name: '04-13', value: 7.5 },
  { name: '04-14', value: 8.8 },
  { name: '04-15', value: 3.2 },
];

export function RevenueBarChart() {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex flex-col h-full">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-base font-semibold text-gray-900">Doanh thu theo ngày (Triệu VNĐ)</h3>
          <p className="text-xs text-gray-400 mt-1">15 ngày gần nhất · Tổng 79.2 Tr</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Doanh thu
          </div>
          <button className="text-gray-400 hover:text-gray-600">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>
      <div className="flex-1 min-h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
            <Tooltip
              cursor={{ fill: '#f8fafc' }}
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              formatter={(value) => [`${value} Tr`, 'Doanh thu']}
            />
            <Bar dataKey="value" fill="#10b981" radius={[4, 4, 0, 0]} barSize={24} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
