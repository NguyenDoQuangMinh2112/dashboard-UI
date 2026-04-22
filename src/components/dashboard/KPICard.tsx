import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  subtext: string;
  trend?: string;
  trendUp?: boolean;
  icon: LucideIcon;
  iconBgColor: string;
  iconColor: string;
}

export function KPICard({ title, value, subtext, trend, trendUp, icon: Icon, iconBgColor, iconColor }: KPICardProps) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex flex-col gap-2">
      <div className="flex justify-between items-start">
        <div className={`p-2 rounded-lg ${iconBgColor}`}>
          <Icon className={`w-5 h-5 ${iconColor}`} />
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${trendUp ? 'text-emerald-600 bg-emerald-50' : 'text-rose-600 bg-rose-50'}`}>
            {trendUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {trend}
          </div>
        )}
      </div>
      <div className="mt-2">
        <p className="text-gray-500 text-[13px] font-medium">{title}</p>
        <div className="text-[28px] font-bold text-gray-900 mt-1 leading-none">{value}</div>
        <p className="text-gray-400 text-[11px] mt-2">{subtext}</p>
      </div>
    </div>
  );
}
