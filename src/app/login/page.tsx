"use client";

import React, { useState } from 'react';
import { CircleDot, Eye, EyeOff, Lock, Mail, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Left side - Form */}
      <div className="w-full lg:w-[480px] p-8 lg:p-12 flex flex-col justify-center bg-white shadow-[10px_0_30px_-15px_rgba(0,0,0,0.1)] relative z-10">
        <div className="w-full max-w-[360px] mx-auto">
          {/* Logo */}
          <div className="flex items-center gap-3 text-emerald-600 font-bold text-2xl mb-12">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <CircleDot className="w-6 h-6 text-white" />
            </div>
            BidaManager
          </div>

          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Đăng nhập hệ thống</h1>
            <p className="text-sm text-gray-500">Chào mừng trở lại! Vui lòng nhập thông tin đăng nhập của bạn.</p>
          </div>

          <form className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700 block">Email hoặc tên đăng nhập</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input 
                  type="email" 
                  className="block w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 bg-gray-50/50 hover:bg-gray-50 transition-colors text-sm"
                  placeholder="admin@bidamanager.com"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700 block">Mật khẩu</label>
                <Link href="#" className="text-sm font-medium text-emerald-600 hover:text-emerald-500">Quên mật khẩu?</Link>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input 
                  type={showPassword ? "text" : "password"} 
                  className="block w-full pl-10 pr-10 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 bg-gray-50/50 hover:bg-gray-50 transition-colors text-sm"
                  placeholder="••••••••"
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 focus:outline-none"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center">
              <input 
                id="remember-me" 
                name="remember-me" 
                type="checkbox" 
                className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded cursor-pointer"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-600 cursor-pointer">
                Ghi nhớ đăng nhập
              </label>
            </div>

            <Link href="/" className="block mt-2">
              <button 
                type="button" 
                className="w-full flex justify-center items-center gap-2 py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-colors mt-6"
              >
                Đăng nhập <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </form>

          <p className="mt-8 text-center text-sm text-gray-500">
            Chưa có tài khoản?{' '}
            <Link href="#" className="font-medium text-emerald-600 hover:text-emerald-500">
              Đăng ký dùng thử
            </Link>
          </p>
        </div>
      </div>

      {/* Right side - Visuals */}
      <div className="hidden lg:flex flex-1 relative bg-slate-900 overflow-hidden items-center justify-center">
        {/* Abstract background elements */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-600/20 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-blue-600/20 blur-[150px]"></div>
        
        {/* Graphic Card */}
        <div className="relative z-10 w-full max-w-2xl px-12">
          <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-bl-full"></div>
            
            <div className="flex items-center gap-4 mb-8">
              <div className="w-3 h-3 rounded-full bg-rose-500"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            </div>
            
            <h2 className="text-3xl font-bold text-white mb-4 leading-tight relative z-10">
              Giải pháp quản lý <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                CLB Bida chuyên nghiệp
              </span>
            </h2>
            <p className="text-slate-300 text-lg mb-8 max-w-md relative z-10">
              Tối ưu hóa doanh thu, quản lý bàn chặt chẽ và nâng cao trải nghiệm khách hàng với BidaManager.
            </p>
            
            <div className="grid grid-cols-2 gap-4 relative z-10">
              <div className="bg-white/5 rounded-xl p-5 border border-white/5 hover:bg-white/10 transition-colors cursor-default">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center mb-3">
                  <CircleDot className="w-4 h-4 text-emerald-400" />
                </div>
                <h4 className="text-emerald-400 font-semibold mb-1">Quản lý bàn thời gian thực</h4>
                <p className="text-sm text-slate-400">Theo dõi trạng thái đóng/mở bàn chuẩn xác đến từng giây.</p>
              </div>
              <div className="bg-white/5 rounded-xl p-5 border border-white/5 hover:bg-white/10 transition-colors cursor-default">
                <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center mb-3">
                  <svg className="w-4 h-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h4 className="text-blue-400 font-semibold mb-1">Báo cáo doanh thu</h4>
                <p className="text-sm text-slate-400">Thống kê đa chiều, trực quan hóa dữ liệu kinh doanh.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative pattern overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] [mask-image:linear-gradient(to_bottom,white,transparent)] z-0 pointer-events-none"></div>
      </div>
    </div>
  );
}
