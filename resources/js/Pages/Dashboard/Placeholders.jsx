import React from 'react';
import { CreditCard, FolderKanban, Users, UserCog, MessageSquare } from 'lucide-react';

const PlaceholderContent = ({ title, desc, icon: Icon, colorClass }) => (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-700">
        <div className="flex flex-col gap-2">
            <h1 className="text-4xl font-black text-white tracking-tight uppercase">{title}</h1>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">{desc}</p>
        </div>
        <div className="bg-white/5 border border-white/5 backdrop-blur-3xl rounded-[32px] p-8 md:p-16 flex flex-col items-center justify-center text-center min-h-[400px]">
            <div className={`w-20 h-20 bg-opacity-10 rounded-full flex items-center justify-center mb-8 ${colorClass}`}>
                <Icon size={40} />
            </div>
            <h2 className="text-2xl font-black text-white mb-4 uppercase tracking-tighter">Transmission Blocked</h2>
            <p className="text-slate-500 max-w-md font-medium leading-relaxed">
                Security protocols are currently restricting live access to this operational data node. A static preview of these systems will be available upon secondary verification.
            </p>
        </div>
    </div>
);

export const Plan = () => <PlaceholderContent title="Investment Tiers" desc="Strategic financial mapping and tier management." icon={CreditCard} colorClass="bg-emerald-600/10 text-emerald-500" />;
export const Portfolio = () => <PlaceholderContent title="Project Archive" desc="Historical log of engineered software ecosystems." icon={FolderKanban} colorClass="bg-indigo-600/10 text-indigo-500" />;
export const Client = () => <PlaceholderContent title="Partnership Network" desc="Entity relations and cross-platform collaboration logs." icon={Users} colorClass="bg-blue-600/10 text-blue-500" />;
export const Board = () => <PlaceholderContent title="Executive Management" desc="Authority hierarchies and narrative oversight." icon={UserCog} colorClass="bg-slate-600/10 text-slate-500" />;
export const Contact = () => <PlaceholderContent title="Inquiry Logs" desc="Inter-system communication and transmission history." icon={MessageSquare} colorClass="bg-rose-600/10 text-rose-500" />;
