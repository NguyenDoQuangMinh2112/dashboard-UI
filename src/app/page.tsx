import React from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { KPICard } from '@/components/dashboard/KPICard';
import { RevenueBarChart } from '@/components/dashboard/RevenueBarChart';
import { TableStatusCard } from '@/components/dashboard/TableStatusCard';
import { RevenueSourceChart } from '@/components/dashboard/RevenueSourceChart';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { Users, Download, Plus, MonitorPlay, Wallet, CalendarRange, Crown, BarChart3 } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-[#f8fafc] font-sans text-gray-900 overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 bg-[#f8fafc] h-full">
          <div className="max-w-[1400px] mx-auto space-y-6">
            
            {/* Page Header */}
            <div className="flex items-end justify-between">
              <div>
                <div className="flex items-center gap-2 text-[13px] text-gray-500 mb-2">
                  <span>Tổng quan</span>
                  <span>/</span>
                  <span className="text-gray-900">Dashboard</span>
                </div>
                <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  Xin chào, Quản lý <span className="text-2xl">👋</span>
                </h1>
                <p className="text-[13px] text-gray-500 mt-1">Đây là tổng quan hoạt động quán Bida hôm nay của bạn.</p>
              </div>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm transition-colors">
                  <Download className="w-4 h-4 text-gray-500" /> Xuất báo cáo
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-medium shadow-sm transition-colors">
                  <Plus className="w-4 h-4" /> Tạo hóa đơn
                </button>
              </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-6 gap-5">
              <KPICard
                title="Bàn đang chơi"
                value="12"
                subtext="Trên tổng số 20 bàn"
                trend="+2"
                trendUp={true}
                icon={MonitorPlay}
                iconBgColor="bg-emerald-50"
                iconColor="text-emerald-500"
              />
              <KPICard
                title="Lượt khách hôm nay"
                value="45"
                subtext="Cao điểm 19:00 - 22:00"
                trend="+15%"
                trendUp={true}
                icon={Users}
                iconBgColor="bg-blue-50"
                iconColor="text-blue-500"
              />
              <KPICard
                title="Doanh thu hôm nay"
                value="3.2Tr"
                subtext="Chưa tính 12 bàn đang chơi"
                trend="-5%"
                trendUp={false}
                icon={Wallet}
                iconBgColor="bg-orange-50"
                iconColor="text-orange-500"
              />
              <KPICard
                title="Lịch đặt bàn"
                value="5"
                subtext="3 lịch trong 2h tới"
                trend="+1"
                trendUp={true}
                icon={CalendarRange}
                iconBgColor="bg-purple-50"
                iconColor="text-purple-500"
              />
              <KPICard
                title="Hội viên mới"
                value="8"
                subtext="Tuần này"
                trend="+33%"
                trendUp={true}
                icon={Crown}
                iconBgColor="bg-pink-50"
                iconColor="text-pink-500"
              />
              <KPICard
                title="Tổng giờ chơi"
                value="56h"
                subtext="Tăng so với hôm qua"
                trend="+8h"
                trendUp={true}
                icon={BarChart3}
                iconBgColor="bg-indigo-50"
                iconColor="text-indigo-500"
              />
            </div>

            {/* Charts Area 1 */}
            <div className="grid grid-cols-12 gap-5 h-[340px]">
              <div className="col-span-8 h-full">
                <RevenueBarChart />
              </div>
              <div className="col-span-4 h-full">
                <TableStatusCard />
              </div>
            </div>

            {/* Charts Area 2 */}
            <div className="grid grid-cols-12 gap-5 h-[280px]">
              <div className="col-span-6 h-full">
                <RevenueSourceChart />
              </div>
              <div className="col-span-6 h-full">
                <RecentActivity />
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
