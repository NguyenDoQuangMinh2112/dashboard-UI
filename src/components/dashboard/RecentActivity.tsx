import React from 'react';
import { ArrowRight, Play, CheckCircle2, Coffee } from 'lucide-react';

const activities = [
  {
    id: 1,
    user: 'Bàn số 05',
    action: 'bắt đầu tính giờ',
    time: '2 phút trước',
    icon: Play,
    iconBg: 'bg-emerald-50',
    iconColor: 'text-emerald-500',
  },
  {
    id: 2,
    user: 'Bàn số 03',
    action: 'gọi thêm 2 Sting dâu, 1 Bò húc',
    time: '8 phút trước',
    icon: Coffee,
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-500',
  },
  {
    id: 3,
    user: 'Bàn số 12',
    action: 'đã thanh toán (340,000đ)',
    time: '15 phút trước',
    icon: CheckCircle2,
    iconBg: 'bg-purple-50',
    iconColor: 'text-purple-500',
  },
];

export function RecentActivity() {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex flex-col h-full">
      <div className="flex justify-between items-start mb-6">
        <h3 className="text-base font-semibold text-gray-900">Hoạt động gần đây</h3>
        <button className="text-[13px] text-gray-500 hover:text-gray-700 flex items-center gap-1 font-medium">
          Xem tất cả <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
      
      <div className="flex flex-col gap-6">
        {activities.map((activity) => {
          const Icon = activity.icon;
          return (
            <div key={activity.id} className="flex gap-3">
              <div className={`w-9 h-9 rounded-lg ${activity.iconBg} flex items-center justify-center shrink-0`}>
                <Icon className={`w-4 h-4 ${activity.iconColor}`} />
              </div>
              <div>
                <p className="text-[13px] text-gray-600">
                  <span className="font-semibold text-gray-900">{activity.user}</span> {activity.action}
                </p>
                <p className="text-[11px] text-gray-400 mt-0.5">{activity.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
