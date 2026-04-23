import React from 'react';
import { Activity, Zap, CreditCard, FolderKanban, ArrowUpRight } from 'lucide-react';

export default function Overview() {
    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            {/* Page Header */}
            <div className="flex flex-col gap-1">
                <h1 className="text-3xl font-black text-gray-900 tracking-tight">Dashboard Overview</h1>
                <p className="text-gray-500 font-medium text-sm">Welcome back! Here is a quick summary of your website performance.</p>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Active Services', value: '12', icon: Zap, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: 'Total Visitors', value: '4.2k', icon: Activity, color: 'text-indigo-600', bg: 'bg-indigo-50' },
                    { label: 'Project Success', value: '98%', icon: FolderKanban, color: 'text-green-600', bg: 'bg-green-50' },
                    { label: 'Active Clients', value: '24', icon: CreditCard, color: 'text-amber-600', bg: 'bg-amber-50' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white border border-gray-200 p-6 rounded-3xl shadow-sm hover:shadow-md transition-all group">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform duration-500`}>
                                <stat.icon size={20} />
                            </div>
                            <span className="flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                                <ArrowUpRight size={12} />
                                +12%
                            </span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-3xl font-black text-gray-900 tracking-tighter mb-0.5">{stat.value}</span>
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{stat.label}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Summary Card */}
            <div className="bg-white border border-gray-200 rounded-[32px] p-8 md:p-10 shadow-sm relative overflow-hidden group">
                {/* Decorative background element */}
                <div className="absolute -top-12 -right-12 p-24 opacity-5 pointer-events-none group-hover:rotate-12 transition-transform duration-1000">
                    <Activity size={300} className="text-blue-600" />
                </div>

                <div className="relative z-10 max-w-2xl">
                    <h2 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">Business Summary</h2>
                    <p className="text-gray-600 font-medium leading-relaxed mb-8">
                        Your website is currently performing exceptionally well. All services are active and running without any issues. We've seen a steady increase in client engagement over the last week, particularly in the custom software development sector. There are no pending alerts or critical updates required at this time.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <button className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-2xl shadow-lg shadow-blue-600/20 transition-all">
                            View Activity Log
                        </button>
                        <button className="px-8 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-sm rounded-2xl transition-all">
                            Manage Settings
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
