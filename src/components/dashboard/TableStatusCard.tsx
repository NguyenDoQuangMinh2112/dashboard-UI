import React from 'react';
import { ArrowRight } from 'lucide-react';

const tableData = [
  { label: 'Đang chơi', value: 12, color: 'bg-emerald-500', max: 20 },
  { label: 'Trống', value: 5, color: 'bg-slate-300', max: 20 },
  { label: 'Đã đặt', value: 2, color: 'bg-orange-400', max: 20 },
  { label: 'Đang dọn', value: 1, color: 'bg-blue-400', max: 20 },
  { label: 'Bảo trì', value: 0, color: 'bg-rose-400', max: 20 },
];

export function TableStatusCard() {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex flex-col h-full">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-base font-semibold text-gray-900">Tình trạng bàn</h3>
          <p className="text-xs text-gray-400 mt-1">Tổng số 20 bàn bida</p>
        </div>
        <button className="text-[13px] text-gray-500 hover:text-gray-700 flex items-center gap-1 font-medium">
          Sơ đồ <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
      
      <div className="flex flex-col gap-5 flex-1 justify-center">
        {tableData.map((item, index) => (
          <div key={index} className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center text-[13px]">
              <div className="flex items-center gap-2">
                <span className={`w-1.5 h-1.5 rounded-full ${item.color}`}></span>
                <span className="text-gray-700">{item.label}</span>
              </div>
              <span className="font-semibold text-gray-900">{item.value}</span>
            </div>
            <div className="w-full bg-slate-50 rounded-full h-1.5">
              <div 
                className={`h-1.5 rounded-full ${item.color}`} 
                style={{ width: `${(item.value / item.max) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
