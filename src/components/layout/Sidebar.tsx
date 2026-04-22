import React from 'react';
import { Home, Inbox, Activity, CheckSquare, Plus, LayoutGrid, CircleDot } from 'lucide-react';

export function Sidebar() {
  return (
    <aside className="w-[240px] bg-white border-r border-gray-200 h-screen flex flex-col shrink-0">
      <div className="h-14 flex items-center px-4 border-b border-gray-100">
        <div className="flex items-center gap-2 text-emerald-600 font-bold text-lg">
          <CircleDot className="w-6 h-6 fill-emerald-600 text-white" />
          BidaManager
        </div>
      </div>
      
      <div className="p-3 flex-1 overflow-y-auto">
        <div className="mb-6">
          <div className="flex items-center justify-between px-3 py-2 text-sm text-gray-900 font-medium cursor-pointer hover:bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <Home className="w-4 h-4 text-gray-500" />
              Tổng quan
            </div>
            <Plus className="w-4 h-4 text-gray-400" />
          </div>
          <div className="mt-1 space-y-1">
            <div className="flex items-center gap-3 px-3 py-2 text-sm text-emerald-600 bg-emerald-50 rounded-lg cursor-pointer ml-[2px] border-l-2 border-emerald-600">
              <LayoutGrid className="w-4 h-4" />
              Dashboard
            </div>
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between px-3 py-2 text-sm text-gray-600 cursor-pointer hover:bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <Inbox className="w-4 h-4 text-gray-400" />
              Quản lý bàn
            </div>
            <span className="bg-emerald-100 text-emerald-700 text-[10px] font-medium px-1.5 py-0.5 rounded-full">12/20</span>
          </div>
          <div className="flex items-center gap-3 px-3 py-2 text-sm text-gray-600 cursor-pointer hover:bg-gray-50 rounded-lg">
            <Activity className="w-4 h-4 text-gray-400" />
            Hoạt động gần đây
          </div>
          <div className="flex items-center justify-between px-3 py-2 text-sm text-gray-600 cursor-pointer hover:bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <CheckSquare className="w-4 h-4 text-gray-400" />
              Kho hàng & Menu
            </div>
            <span className="bg-rose-100 text-rose-700 text-[10px] font-medium px-1.5 py-0.5 rounded-full">2 sắp hết</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
