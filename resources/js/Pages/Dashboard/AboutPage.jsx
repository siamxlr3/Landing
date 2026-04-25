import React, { useState, useCallback, useRef } from 'react';
import { Plus, Edit2, Trash2, Search, Save, X, Building2, Layers, CheckCircle2, Clock, RefreshCcw } from 'lucide-react';
import { useGetAboutsQuery, useCreateAboutMutation, useUpdateAboutMutation, useDeleteAboutMutation } from '../../State/AboutApi';
import toast from 'react-hot-toast';
import AiChatBot from '../../Components/AiChatBot';
import { Bot } from 'lucide-react';

export default function AboutPage() {
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(10);
    const [showForm, setShowForm] = useState(false);
    const [editData, setEditData] = useState(null);
    const debounceRef = useRef(null);

    const { data: apiResponse, isLoading } = useGetAboutsQuery({ page, perPage, search });
    const [deleteAbout] = useDeleteAboutMutation();

    const handleSearch = useCallback((val) => {
        clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => {
            setSearch(val);
            setPage(1);
        }, 400);
    }, []);

    const handleEdit = (about) => {
        setEditData(about);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this about section?')) return;
        try {
            await deleteAbout(id).unwrap();
            toast.success('Section deleted successfully.');
        } catch {
            toast.error('Failed to delete section.');
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div className="flex flex-col gap-1">
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">About Company</h1>
                    <p className="text-gray-500 font-medium text-sm">Manage company information and mission statements.</p>
                </div>
                <div className="flex gap-4">
                    <button
                        onClick={() => { setEditData(null); setShowForm(true); }}
                        className="flex items-center gap-2.5 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-2xl shadow-lg shadow-blue-600/20 transition-all"
                    >
                        <Plus size={18} />
                        Add About Section
                    </button>
                </div>
            </div>

            {/* Content Table */}
            <div className="space-y-4">
                <div className="relative w-full md:w-80 group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 group-focus-within:text-blue-500 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search sections..."
                        onChange={(e) => handleSearch(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-2xl py-3 pl-12 pr-6 text-sm font-semibold text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                </div>

                <div className="bg-white border border-gray-200 rounded-[32px] overflow-hidden shadow-sm">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100">
                                <th className="px-8 py-5 text-xs font-bold uppercase tracking-wider text-gray-500">Title</th>
                                <th className="px-8 py-5 text-xs font-bold uppercase tracking-wider text-gray-500 hidden xl:table-cell">Description</th>
                                <th className="px-8 py-5 text-xs font-bold uppercase tracking-wider text-gray-500 hidden lg:table-cell">Features</th>
                                <th className="px-8 py-5 text-xs font-bold uppercase tracking-wider text-gray-500">Years</th>
                                <th className="px-8 py-5 text-xs font-bold uppercase tracking-wider text-gray-500 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {isLoading ? (
                                [...Array(3)].map((_, i) => (
                                    <tr key={i} className="animate-pulse">
                                        <td colSpan="5" className="px-8 py-10 h-20 bg-gray-50/50" />
                                    </tr>
                                ))
                            ) : apiResponse?.data.length > 0 ? (
                                apiResponse.data.map((about) => (
                                    <tr key={about.id} className="group hover:bg-gray-50 transition-all">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100 shrink-0">
                                                    <Building2 size={20} />
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-sm font-bold text-gray-900 truncate">{about.title}</p>
                                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tight mt-0.5">ID: {about.id}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 hidden xl:table-cell">
                                            <p className="text-xs text-gray-500 leading-relaxed line-clamp-2 max-w-[200px]">
                                                {about.description || 'No description provided.'}
                                            </p>
                                        </td>
                                        <td className="px-8 py-6 hidden lg:table-cell">
                                            <div className="flex flex-wrap gap-1.5 max-w-[250px]">
                                                {about.features?.slice(0, 2).map((feat, idx) => (
                                                    <span key={idx} className="inline-flex items-center px-2 py-1 rounded-md text-[10px] font-semibold bg-indigo-50 text-indigo-600 border border-indigo-100">
                                                        {feat}
                                                    </span>
                                                ))}
                                                {about.features?.length > 2 && (
                                                    <span className="inline-flex items-center px-2 py-1 rounded-md text-[10px] font-semibold bg-gray-100 text-gray-500 border border-gray-200">
                                                        +{about.features.length - 2} more
                                                    </span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="text-[11px] font-black text-blue-600 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full uppercase tracking-tighter">{about.year}+ Years</span>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button onClick={() => handleEdit(about)} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-all text-xs font-bold">
                                                    <Edit2 size={13} /> Edit
                                                </button>
                                                <button onClick={() => handleDelete(about.id)} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all text-xs font-bold">
                                                    <Trash2 size={13} /> Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="px-8 py-20 text-center text-gray-400">
                                        <Layers size={40} className="mx-auto mb-3 opacity-20" />
                                        <p className="font-medium">No sections found</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Slide-in Form Drawer */}
            {showForm && (
                <>
                    <div onClick={() => { setShowForm(false); setEditData(null); }} className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-40 transition-opacity animate-in fade-in" />
                    <div className="fixed top-0 right-0 h-full w-full max-w-lg bg-white border-l border-gray-200 shadow-2xl z-50 transform transition-transform duration-500 animate-in slide-in-from-right overflow-hidden rounded-l-[40px]">
                        <AboutForm
                            editData={editData}
                            onClose={() => { setShowForm(false); setEditData(null); }}
                        />
                    </div>
                </>
            )}

            {/* AI Bot Integration */}
            <AiChatBot context="About Management" />
        </div>
    );
}

function AboutForm({ editData, onClose }) {
    const [form, setForm] = useState({
        title: editData?.title || '',
        description: editData?.description || '',
        year: editData?.year || 0,
        features: editData?.features || ['Professional Service', 'Reliable Support', 'Global Network', 'Expert Team'],
        status: editData?.status || 'active'
    });

    const [createAbout, { isLoading: isCreating }] = useCreateAboutMutation();
    const [updateAbout, { isLoading: isUpdating }] = useUpdateAboutMutation();
    const isLoading = isCreating || isUpdating;

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editData) {
                await updateAbout({ id: editData.id, ...form }).unwrap();
                toast.success('Section updated successfully.');
            } else {
                await createAbout(form).unwrap();
                toast.success('New section added successfully.');
            }
            onClose();
        } catch (err) {
            toast.error(err?.data?.message || 'Failed to save. Please try again.');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="h-full flex flex-col bg-white">
            <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                        <Layers size={20} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">{editData ? 'Edit About Section' : 'New About Section'}</h3>
                </div>
                <button type="button" onClick={onClose} className="p-2 bg-gray-100 rounded-xl text-gray-400 hover:text-gray-900 hover:bg-gray-200 transition-all"><X size={20} /></button>
            </div>
            
            <div className="p-8 flex-1 overflow-y-auto space-y-6">
                {/* Title */}
                <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-700 ml-1">Section Title</label>
                    <input
                        type="text"
                        value={form.title}
                        onChange={(e) => setForm(p => ({ ...p, title: e.target.value }))}
                        className="w-full bg-white border border-gray-200 rounded-2xl py-3.5 px-5 text-sm font-semibold text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                        placeholder="e.g. Scalable Architecture. Professional Excellence."
                        required
                    />
                    <p className="text-[10px] text-gray-400 mt-1.5 font-bold italic">* Use ". " (period + space) to split into two lines on the landing page.</p>
                </div>

                {/* Description */}
                <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-700 ml-1">Company Description</label>
                    <textarea
                        value={form.description}
                        onChange={(e) => setForm(p => ({ ...p, description: e.target.value }))}
                        className="w-full bg-white border border-gray-200 rounded-2xl py-3.5 px-5 text-sm font-semibold text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all min-h-[120px] resize-none"
                        placeholder="Describe your company's mission..."
                        required
                    />
                </div>

                {/* Grid for Years and Status */}
                <div className="grid grid-cols-2 gap-5">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-700 ml-1">Years in Business</label>
                        <input
                            type="number"
                            min="0"
                            value={form.year}
                            onChange={(e) => setForm(p => ({ ...p, year: Number(e.target.value) }))}
                            className="w-full bg-white border border-gray-200 rounded-2xl py-3.5 px-5 text-sm font-semibold text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-700 ml-1">Status</label>
                        <div className="flex gap-2 p-1.5 bg-gray-100 rounded-2xl border border-gray-200">
                            <button
                                type="button"
                                onClick={() => setForm(p => ({ ...p, status: 'active' }))}
                                className={`flex-1 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all ${
                                    form.status === 'active' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'
                                }`}
                            >
                                Active
                            </button>
                            <button
                                type="button"
                                onClick={() => setForm(p => ({ ...p, status: 'archived' }))}
                                className={`flex-1 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all ${
                                    form.status === 'archived' ? 'bg-white text-gray-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'
                                }`}
                            >
                                Archived
                            </button>
                        </div>
                    </div>
                </div>

                {/* Features */}
                <div className="space-y-4 pt-2">
                    <div className="flex items-center justify-between px-1">
                        <label className="text-xs font-bold text-gray-700">Key Features</label>
                        <button
                            type="button"
                            onClick={() => setForm(p => ({ ...p, features: [...p.features, ''] }))}
                            className="text-[10px] font-black uppercase tracking-widest text-blue-600 hover:text-blue-700 transition-colors"
                        >
                            + Add Feature
                        </button>
                    </div>
                    <div className="grid grid-cols-1 gap-3">
                        {form.features.map((feature, i) => (
                            <div key={i} className="group flex gap-2">
                                <input
                                    type="text"
                                    value={feature}
                                    onChange={(e) => {
                                        const newFeatures = [...form.features];
                                        newFeatures[i] = e.target.value;
                                        setForm(p => ({ ...p, features: newFeatures }));
                                    }}
                                    className="flex-1 bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-xs font-bold text-gray-700 outline-none focus:border-blue-400 transition-all"
                                    placeholder={`Feature ${i + 1}`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setForm(p => ({ ...p, features: p.features.filter((_, idx) => idx !== i) }))}
                                    className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all shrink-0"
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="p-8 border-t border-gray-100 bg-gray-50/50">
                <button
                    disabled={isLoading}
                    className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-2xl shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-3"
                >
                    {isLoading ? <RefreshCcw className="w-5 h-5 animate-spin" /> : <Save size={18} />}
                    {editData ? 'Update Section' : 'Create Section'}
                </button>
            </div>
        </form>
    );
}
