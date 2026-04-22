import React from 'react';
import { Search, HelpCircle, Bell, SlidersHorizontal } from 'lucide-react';

const navItems = [
  { name: 'Tổng quan', active: true },
  { name: 'Sơ đồ bàn', active: false },
  { name: 'Khách hàng', active: false },
  { name: 'Thực đơn', active: false },
  { name: 'Báo cáo', active: false },
  { name: 'Nhân sự', active: false },
  { name: 'Cài đặt', active: false },
];

export function Header() {
  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0 w-full">
      <nav className="flex items-center gap-6 h-full">
        {navItems.map((item, index) => (
          <div 
            key={index} 
            className={`flex items-center h-full text-sm font-medium cursor-pointer relative ${item.active ? 'text-emerald-600' : 'text-gray-500 hover:text-gray-900'}`}
          >
            {item.name}
            {item.active && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600 rounded-t-full"></div>
            )}
          </div>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <div className="relative relative w-64">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            placeholder="Tìm bàn, món ăn, khách hàng..." 
            className="w-full bg-gray-50 border border-transparent rounded-full pl-9 pr-12 py-1.5 text-sm focus:outline-none focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors placeholder:text-gray-400"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-medium text-gray-400 bg-white border border-gray-200 px-1.5 rounded shadow-sm">
            ⌘K
          </div>
        </div>

        <div className="flex items-center gap-3 text-gray-400 border-r border-gray-200 pr-4">
          <button className="hover:text-gray-600 transition-colors"><HelpCircle className="w-5 h-5" /></button>
          <button className="hover:text-gray-600 transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute 1 top-0 right-0 w-1.5 h-1.5 bg-rose-500 rounded-full border border-white"></span>
          </button>
          <button className="hover:text-gray-600 transition-colors"><SlidersHorizontal className="w-5 h-5" /></button>
        </div>

        <div className="flex items-center gap-3 cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-semibold shrink-0">
            QL
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-gray-900 leading-tight">Quản lý</span>
            <span className="text-[11px] text-gray-500 leading-tight">BidaManager - Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
}
