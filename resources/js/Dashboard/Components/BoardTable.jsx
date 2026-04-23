import React, { useState } from 'react';
import {
    Search,
    Edit2,
    Trash2,
    ChevronLeft,
    ChevronRight,
    UserCircle,
    CheckCircle2,
    Clock,
    Users,
    MoreHorizontal,
    SlidersHorizontal
} from 'lucide-react';

export default function BoardTable({
    data = [],
    isLoading,
    pagination,
    onEdit,
    onDelete,
    onSearch,
    onPageChange,
    onPerPageChange
}) {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeMenu, setActiveMenu] = useState(null);

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        if (onSearch) onSearch(e.target.value);
    };

    // ── Loading skeleton ────────────────────────────────────────────────────────
    if (isLoading) {
        return (
            <div className="space-y-4">
                <div className="flex gap-3">
                    <div className="h-11 flex-1 bg-gray-100 rounded-2xl animate-pulse" />
                    <div className="h-11 w-32 bg-gray-100 rounded-2xl animate-pulse" />
                </div>
                <div className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-sm">
                    <div className="h-12 bg-gray-50 border-b border-gray-100 animate-pulse" />
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className="flex items-center gap-4 px-6 py-4 border-b border-gray-100 last:border-0">
                            <div className="w-10 h-10 rounded-xl bg-gray-100 animate-pulse shrink-0" />
                            <div className="flex-1 space-y-2">
                                <div className="h-3.5 bg-gray-100 rounded-lg animate-pulse w-40" />
                                <div className="h-2.5 bg-gray-100 rounded-lg animate-pulse w-24" />
                            </div>
                            <div className="h-3 bg-gray-100 rounded-lg animate-pulse w-28 hidden md:block" />
                            <div className="h-3 bg-gray-100 rounded-lg animate-pulse w-20 hidden lg:block" />
                            <div className="h-6 bg-gray-100 rounded-full animate-pulse w-16" />
                            <div className="h-8 bg-gray-100 rounded-xl animate-pulse w-16" />
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {/* ── Toolbar ─────────────────────────────────────────────────────── */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
                {/* Search */}
                <div className="relative w-full sm:w-80 group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 group-focus-within:text-blue-500 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search name, title, department..."
                        value={searchTerm}
                        onChange={handleSearchChange}
                        className="w-full bg-white border border-gray-200 rounded-2xl py-2.5 pl-11 pr-5 text-sm font-medium text-gray-700 placeholder-gray-400 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all shadow-sm"
                    />
                </div>

                {/* Per-page */}
                <div className="flex items-center gap-2 shrink-0">
                    <SlidersHorizontal size={14} className="text-gray-400" />
                    <select
                        value={pagination?.per_page || 10}
                        onChange={(e) => onPerPageChange && onPerPageChange(Number(e.target.value))}
                        className="border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-gray-600 bg-white outline-none focus:border-blue-400 transition-all shadow-sm cursor-pointer"
                    >
                        {[10, 20, 50].map(val => <option key={val} value={val}>{val} per page</option>)}
                    </select>
                </div>
            </div>

            {/* ── Table ───────────────────────────────────────────────────────── */}
            <div className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-sm">
                {data && data.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[700px]">
                            <thead>
                                <tr className="bg-gray-50/80 border-b border-gray-100">
                                    <th className="px-6 py-4 text-left">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Member</span>
                                    </th>
                                    <th className="px-6 py-4 text-left hidden md:table-cell">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Department</span>
                                    </th>
                                    <th className="px-6 py-4 text-left hidden md:table-cell">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Biography</span>
                                    </th>
                                    <th className="px-6 py-4 text-center">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Status</span>
                                    </th>
                                    <th className="px-6 py-4 text-right">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Actions</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100/80">
                                {data.map((member, idx) => (
                                    <tr
                                        key={member.id}
                                        className="group hover:bg-blue-50/30 transition-colors duration-150"
                                    >
                                        {/* ── Member col ── */}
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3.5 min-w-0">
                                                {/* Avatar */}
                                                <div className="relative shrink-0">
                                                    <div className="w-11 h-11 rounded-2xl overflow-hidden border border-gray-200 bg-gradient-to-br from-blue-50 to-indigo-100 shadow-sm">
                                                        {member.image ? (
                                                            <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                                                        ) : (
                                                            <div className="w-full h-full flex items-center justify-center text-blue-300">
                                                                <UserCircle size={22} />
                                                            </div>
                                                        )}
                                                    </div>
                                                    {/* Online dot */}
                                                    {member.status === 'active' && (
                                                        <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 border-2 border-white rounded-full" />
                                                    )}
                                                </div>

                                                {/* Name + title */}
                                                <div className="min-w-0">
                                                    <p className="text-sm font-bold text-gray-900 truncate leading-tight">{member.name}</p>
                                                    <p className="text-[11px] font-semibold text-blue-500 truncate mt-0.5">{member.designation}</p>
                                                </div>
                                            </div>
                                        </td>

                                        {/* ── Department col ── */}
                                        <td className="px-6 py-4 hidden md:table-cell">
                                            {member.primary_focus ? (
                                                <span className="inline-block max-w-[160px] truncate px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-600 text-[11px] font-bold border border-indigo-100">
                                                    {member.primary_focus}
                                                </span>
                                            ) : (
                                                <span className="text-gray-300 text-xs">—</span>
                                            )}
                                        </td>

                                        {/* ── Bio col ── */}
                                        <td className="px-6 py-4 hidden md:table-cell max-w-[220px]">
                                            {member.description ? (
                                                <p className="text-[11px] text-gray-400 leading-relaxed line-clamp-2">
                                                    {member.description}
                                                </p>
                                            ) : (
                                                <span className="text-[11px] text-gray-300 italic">No biography</span>
                                            )}
                                        </td>

                                        {/* ── Status col ── */}
                                        <td className="px-6 py-4 text-center">
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide
                                                ${member.status === 'active'
                                                    ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                                                    : 'bg-amber-50 text-amber-600 border border-amber-200'}`}>
                                                {member.status === 'active'
                                                    ? <CheckCircle2 size={10} />
                                                    : <Clock size={10} />}
                                                {member.status === 'active' ? 'Active' : 'Archived'}
                                            </span>
                                        </td>

                                        {/* ── Actions col ── */}
                                        <td className="px-6 py-4 text-right">
                                            <div className="inline-flex items-center gap-1.5">
                                                <button
                                                    type="button"
                                                    onClick={(e) => { e.stopPropagation(); onEdit && onEdit(member); }}
                                                    className="px-3 py-1.5 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-all text-[11px] font-bold flex items-center gap-1 shadow-sm"
                                                >
                                                    <Edit2 size={11} /> Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={(e) => { e.stopPropagation(); onDelete && onDelete(member.id); }}
                                                    className="px-3 py-1.5 rounded-xl bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all text-[11px] font-bold flex items-center gap-1 shadow-sm"
                                                >
                                                    <Trash2 size={11} /> Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    /* ── Empty state ── */
                    <div className="py-24 flex flex-col items-center gap-4">
                        <div className="w-20 h-20 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-full flex items-center justify-center">
                            <Users size={36} className="text-blue-300" />
                        </div>
                        <div className="text-center">
                            <p className="text-base font-bold text-gray-900">No team members found</p>
                            <p className="text-sm text-gray-400 font-medium mt-1">Try adjusting your search or add a new leader.</p>
                        </div>
                    </div>
                )}

                {/* ── Pagination ─────────────────────────────────────────────── */}
                {data && data.length > 0 && (
                    <div className="px-6 py-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-50/50">
                        <p className="text-xs font-semibold text-gray-400">
                            Showing{' '}
                            <span className="text-gray-700 font-bold">
                                {pagination?.total ? (pagination.current_page - 1) * pagination.per_page + 1 : 0}–
                                {Math.min(pagination?.current_page * pagination?.per_page, pagination?.total ?? 0)}
                            </span>{' '}
                            of <span className="text-gray-700 font-bold">{pagination?.total ?? 0}</span> members
                        </p>

                        <div className="flex items-center gap-1.5">
                            <button
                                type="button"
                                disabled={pagination?.current_page === 1}
                                onClick={() => onPageChange && onPageChange(pagination.current_page - 1)}
                                className="p-2 rounded-xl border border-gray-200 text-gray-500 hover:border-blue-400 hover:text-blue-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all bg-white shadow-sm"
                            >
                                <ChevronLeft size={16} />
                            </button>

                            {/* Page pills */}
                            {Array.from({ length: pagination?.last_page || 1 }, (_, i) => i + 1)
                                .filter(p => {
                                    const cur = pagination?.current_page || 1;
                                    return p === 1 || p === pagination?.last_page || Math.abs(p - cur) <= 1;
                                })
                                .reduce((acc, p, i, arr) => {
                                    if (i > 0 && p - arr[i - 1] > 1) acc.push('…');
                                    acc.push(p);
                                    return acc;
                                }, [])
                                .map((p, i) =>
                                    p === '…' ? (
                                        <span key={`ellipsis-${i}`} className="w-8 text-center text-xs text-gray-400 font-bold">…</span>
                                    ) : (
                                        <button
                                            key={p}
                                            type="button"
                                            onClick={() => onPageChange && onPageChange(p)}
                                            className={`w-9 h-9 rounded-xl text-xs font-bold transition-all border
                                                ${pagination?.current_page === p
                                                    ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/20'
                                                    : 'bg-white text-gray-500 border-gray-200 hover:border-blue-300 hover:text-blue-600'}`}
                                        >
                                            {p}
                                        </button>
                                    )
                                )
                            }

                            <button
                                type="button"
                                disabled={pagination?.current_page === pagination?.last_page}
                                onClick={() => onPageChange && onPageChange(pagination.current_page + 1)}
                                className="p-2 rounded-xl border border-gray-200 text-gray-500 hover:border-blue-400 hover:text-blue-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all bg-white shadow-sm"
                            >
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
