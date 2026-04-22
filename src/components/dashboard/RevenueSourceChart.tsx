"use client";

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { MoreHorizontal } from 'lucide-react';

const data = [
  { name: 'Tiền giờ bida', value: 65, color: '#10b981' },
  { name: 'Đồ uống', value: 20, color: '#3b82f6' },
  { name: 'Đồ ăn', value: 10, color: '#f59e0b' },
  { name: 'Dịch vụ khác', value: 5, color: '#8b5cf6' },
];

export function RevenueSourceChart() {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex flex-col h-full">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-base font-semibold text-gray-900">Cơ cấu doanh thu</h3>
        <button className="text-gray-400 hover:text-gray-600">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>
      <div className="flex-1 flex items-center justify-between">
        <div className="w-[140px] h-[140px] relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={65}
                paddingAngle={2}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex-1 flex flex-col gap-3.5 pl-6">
          {data.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-sm" style={{ backgroundColor: item.color }}></span>
                <span className="text-[13px] text-gray-600">{item.name}</span>
              </div>
              <span className="text-[13px] font-medium text-gray-900">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
