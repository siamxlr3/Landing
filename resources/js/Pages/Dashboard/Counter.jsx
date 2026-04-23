import React from 'react';
import { Activity } from 'lucide-react';

export default function Counter() {
    return (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col gap-2">
                <h1 className="text-4xl font-black text-white tracking-tight uppercase">Operational Metrics</h1>
                <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Deep-dive analytics for infrastructure performance tracking.</p>
            </div>

            <div className="bg-white/5 border border-white/5 backdrop-blur-3xl rounded-[32px] p-8 md:p-16 flex flex-col items-center justify-center text-center min-h-[400px]">
                <div className="w-20 h-20 bg-blue-600/10 rounded-full flex items-center justify-center text-blue-500 mb-8 animate-pulse">
                    <Activity size={40} />
                </div>
                <h2 className="text-2xl font-black text-white mb-4 uppercase tracking-tighter">Diagnostic Link Established</h2>
                <p className="text-slate-500 max-w-md font-medium leading-relaxed">
                    Metric visualization engines are initializing. High-frequency data streams from the primary nodes are currently being sanitized for real-time dashboard integration.
                </p>
                <div className="mt-12 inline-flex items-center gap-4 px-6 py-3 bg-white/5 border border-white/10 rounded-full">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping" />
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Syncing Node Clusters...</span>
                </div>
            </div>
        </div>
    );
}
