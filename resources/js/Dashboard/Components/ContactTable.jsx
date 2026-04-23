import React, { useState } from 'react';
import { Search, Edit2, Trash2, ChevronLeft, ChevronRight, MapPin, CheckCircle2, Clock, Globe, Phone, Mail } from 'lucide-react';

export default function ContactTable({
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

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        if (onSearch) onSearch(e.target.value);
    };

    if (isLoading) {
        return (
            <div className="space-y-3 animate-pulse">
                <div className="h-12 bg-gray-100 rounded-xl w-full" />
                {[...Array(6)].map((_, i) => (
                    <div key={i} className="h-16 bg-gray-100 rounded-xl" />
                ))}
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {/* Search & Controls */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-3">
                <div className="relative w-full md:w-80">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search locations..."
                        value={searchTerm}
                        onChange={handleSearchChange}
                        className="w-full bg-white border border-gray-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                    <span>Show</span>
                    <select
                        value={pagination?.per_page || 10}
                        onChange={(e) => onPerPageChange && onPerPageChange(Number(e.target.value))}
                        className="border border-gray-200 rounded-lg px-2 py-1.5 text-sm text-gray-700 bg-white outline-none focus:border-blue-400"
                    >
                        {[10, 20, 50].map(val => <option key={val} value={val}>{val}</option>)}
                    </select>
                    <span>per page</span>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-gray-100 bg-gray-50">
                                <th className="px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-gray-500">Office</th>
                                <th className="px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-gray-500">Contact Info</th>
                                <th className="px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-gray-500">Address</th>
                                <th className="px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-gray-500">Status</th>
                                <th className="px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-gray-500 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {data && data.length > 0 ? (
                                data.map((contact) => (
                                    <tr key={contact.id} className="hover:bg-gray-50/50 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100 shrink-0 shadow-sm">
                                                    <MapPin size={18} />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-gray-900">{contact.office_name}</p>
                                                    <p className="text-[11px] text-gray-400 font-medium tracking-tight">{contact.country}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-2 text-xs text-gray-600 font-bold">
                                                    <Mail size={12} className="text-blue-400" />
                                                    <span className="truncate max-w-[150px]">{contact.email}</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                                                    <Phone size={12} className="text-emerald-400" />
                                                    <span>{contact.phone}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-xs text-gray-600 truncate max-w-[200px] font-medium leading-relaxed">{contact.address_line}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide
                                                ${contact.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}
                                            >
                                                {contact.status === 'active' ? <CheckCircle2 size={11} /> : <Clock size={11} />}
                                                {contact.status === 'active' ? 'Public' : 'Hidden'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    type="button"
                                                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); onEdit && onEdit(contact); }}
                                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-all text-xs font-bold shadow-sm"
                                                >
                                                    <Edit2 size={13} /> Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); onDelete && onDelete(contact.id); }}
                                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all text-xs font-bold shadow-sm"
                                                >
                                                    <Trash2 size={13} /> Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="px-6 py-20 text-center">
                                        <div className="flex flex-col items-center gap-3">
                                            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300">
                                                <Globe size={32} />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-gray-900">No locations found</p>
                                                <p className="text-xs text-gray-500 font-medium mt-1">Try adjusting your search or add a new record.</p>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="px-6 py-4 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                        Showing {pagination?.total ? (pagination.current_page - 1) * pagination.per_page + 1 : 0}–{Math.min(pagination?.current_page * pagination?.per_page, pagination?.total)} of {pagination?.total}
                    </span>
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            disabled={pagination?.current_page === 1}
                            onClick={() => onPageChange && onPageChange(pagination.current_page - 1)}
                            className="p-2 rounded-xl border border-gray-200 text-gray-500 hover:border-blue-400 hover:text-blue-600 disabled:opacity-30 transition-all shadow-sm"
                        >
                            <ChevronLeft size={18} />
                        </button>
                        
                        <div className="flex items-center gap-1">
                            <span className="w-10 h-10 flex items-center justify-center rounded-xl bg-blue-600 text-white text-sm font-black shadow-lg shadow-blue-600/20">
                                {pagination?.current_page || 1}
                            </span>
                        </div>

                        <button
                            type="button"
                            disabled={pagination?.current_page === pagination?.last_page}
                            onClick={() => onPageChange && onPageChange(pagination.current_page + 1)}
                            className="p-2 rounded-xl border border-gray-200 text-gray-500 hover:border-blue-400 hover:text-blue-600 disabled:opacity-30 transition-all shadow-sm"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
