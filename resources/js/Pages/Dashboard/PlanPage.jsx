import React, { useState, useCallback, useRef } from 'react';
import { Plus, CreditCard, Edit2, Trash2, Search, Save, X, Zap, DollarSign, ListChecks, Palette, RefreshCcw, Layers, Star } from 'lucide-react';
import { useGetPlansQuery, useCreatePlanMutation, useUpdatePlanMutation, useDeletePlanMutation } from '../../State/PriceApi';
import toast from 'react-hot-toast';

export default function PlanPage() {
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(10);
    const [showForm, setShowForm] = useState(false);
    const [editData, setEditData] = useState(null);
    const debounceRef = useRef(null);

    const { data: apiResponse, isLoading } = useGetPlansQuery({ page, perPage, search });
    const [deletePlan] = useDeletePlanMutation();

    const handleSearch = useCallback((val) => {
        clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => {
            setSearch(val);
            setPage(1);
        }, 400);
    }, []);

    const handleEdit = (plan) => {
        setEditData(plan);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this pricing plan?')) return;
        try {
            await deletePlan(id).unwrap();
            toast.success('Pricing plan deleted successfully.');
        } catch {
            toast.error('Failed to delete plan.');
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div className="flex flex-col gap-1">
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Pricing Plans</h1>
                    <p className="text-gray-500 font-medium text-sm">Manage subscription tiers and pricing options.</p>
                </div>
                <button
                    onClick={() => { setEditData(null); setShowForm(true); }}
                    className="flex items-center gap-2.5 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-2xl shadow-lg shadow-blue-600/20 transition-all"
                >
                    <Plus size={18} />
                    Add Pricing Plan
                </button>
            </div>

            {/* Content Table */}
            <div className="space-y-4">
                <div className="relative w-full md:w-80 group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 group-focus-within:text-blue-500 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search plans..."
                        onChange={(e) => handleSearch(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-2xl py-3 pl-12 pr-6 text-sm font-semibold text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                </div>

                <div className="bg-white border border-gray-200 rounded-[32px] overflow-hidden shadow-sm">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100">
                                <th className="px-8 py-5 text-xs font-bold uppercase tracking-wider text-gray-500">Plan Name</th>
                                <th className="px-8 py-5 text-xs font-bold uppercase tracking-wider text-gray-500 hidden xl:table-cell">Description</th>
                                <th className="px-8 py-5 text-xs font-bold uppercase tracking-wider text-gray-500 hidden lg:table-cell">Features</th>
                                <th className="px-8 py-5 text-xs font-bold uppercase tracking-wider text-gray-500">Monthly</th>
                                <th className="px-8 py-5 text-xs font-bold uppercase tracking-wider text-gray-500">Yearly</th>
                                <th className="px-8 py-5 text-xs font-bold uppercase tracking-wider text-gray-500">Status</th>
                                <th className="px-8 py-5 text-xs font-bold uppercase tracking-wider text-gray-500 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {isLoading ? (
                                [...Array(3)].map((_, i) => (
                                    <tr key={i} className="animate-pulse">
                                        <td colSpan="7" className="px-8 py-10 h-20 bg-gray-50/50" />
                                    </tr>
                                ))
                            ) : apiResponse?.data.length > 0 ? (
                                apiResponse.data.map((plan) => (
                                    <tr key={plan.id} className="group hover:bg-gray-50 transition-all">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100 shrink-0" style={{ color: plan.color }}>
                                                    <CreditCard size={20} />
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-sm font-bold text-gray-900 truncate">{plan.title}</p>
                                                    {plan.popular && (
                                                        <span className="inline-flex items-center gap-1 text-[8px] font-black uppercase text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-100 mt-1">
                                                            <Star size={8} fill="currentColor" /> Popular
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 hidden xl:table-cell">
                                            <p className="text-xs text-gray-500 leading-relaxed line-clamp-2 max-w-[200px]">
                                                {plan.description || 'No description provided.'}
                                            </p>
                                        </td>
                                        <td className="px-8 py-6 hidden lg:table-cell">
                                            <div className="flex flex-wrap gap-1.5 max-w-[250px]">
                                                {plan.features?.slice(0, 2).map((feat, idx) => (
                                                    <span key={idx} className="inline-flex items-center px-2 py-1 rounded-md text-[10px] font-semibold bg-gray-100 text-gray-600 border border-gray-200">
                                                        {feat}
                                                    </span>
                                                ))}
                                                {plan.features?.length > 2 && (
                                                    <span className="inline-flex items-center px-2 py-1 rounded-md text-[10px] font-semibold bg-blue-50 text-blue-600 border border-blue-100">
                                                        +{plan.features.length - 2} more
                                                    </span>
                                                )}
                                                {(!plan.features || plan.features.length === 0) && (
                                                    <span className="text-xs text-gray-400">No features</span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="text-sm font-bold text-gray-600">${plan.monthly_price}</span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="text-sm font-bold text-gray-600">${plan.yearly_price}</span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${plan.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                                                {plan.status === 'active' ? 'Active' : 'Archived'}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button onClick={() => handleEdit(plan)} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-all text-xs font-bold">
                                                    <Edit2 size={13} /> Edit
                                                </button>
                                                <button onClick={() => handleDelete(plan.id)} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all text-xs font-bold">
                                                    <Trash2 size={13} /> Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" className="px-8 py-20 text-center text-gray-400">
                                        <Layers size={40} className="mx-auto mb-3 opacity-20" />
                                        <p className="font-medium">No plans found</p>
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
                        <PlanForm
                            editData={editData}
                            onClose={() => { setShowForm(false); setEditData(null); }}
                        />
                    </div>
                </>
            )}
        </div>
    );
}

function PlanForm({ editData, onClose }) {
    const [form, setForm] = useState({
        title: editData?.title || '',
        description: editData?.description || '',
        monthly_price: editData?.monthly_price || 0,
        yearly_price: editData?.yearly_price || 0,
        features: editData?.features || ['Professional Service', 'Priority Support', 'Full Dashboard Access'],
        popular: editData?.popular || false,
        color: editData?.color || '#3b82f6',
        order_num: editData?.order_num || 0,
        status: editData?.status || 'active'
    });

    const [createPlan, { isLoading: isCreating }] = useCreatePlanMutation();
    const [updatePlan, { isLoading: isUpdating }] = useUpdatePlanMutation();
    const isLoading = isCreating || isUpdating;

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editData) {
                await updatePlan({ id: editData.id, ...form }).unwrap();
                toast.success('Plan updated successfully.');
            } else {
                await createPlan(form).unwrap();
                toast.success('New plan added successfully.');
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
                        <CreditCard size={20} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">{editData ? 'Edit Plan' : 'New Pricing Plan'}</h3>
                </div>
                <button type="button" onClick={onClose} className="p-2 bg-gray-100 rounded-xl text-gray-400 hover:text-gray-900 hover:bg-gray-200 transition-all"><X size={20} /></button>
            </div>

            <div className="p-8 flex-1 overflow-y-auto space-y-6">
                {/* Plan Title */}
                <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-700 ml-1">Plan Title</label>
                    <input
                        type="text"
                        value={form.title}
                        onChange={(e) => setForm(p => ({ ...p, title: e.target.value }))}
                        className="w-full bg-white border border-gray-200 rounded-2xl py-3.5 px-5 text-sm font-semibold text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                        placeholder="e.g. Professional Suite"
                        required
                    />
                </div>

                {/* Description */}
                <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-700 ml-1">Plan Description</label>
                    <textarea
                        value={form.description}
                        onChange={(e) => setForm(p => ({ ...p, description: e.target.value }))}
                        className="w-full bg-white border border-gray-200 rounded-2xl py-3.5 px-5 text-sm font-semibold text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all min-h-[100px] resize-none"
                        placeholder="Write a short summary of this plan..."
                    />
                </div>

                {/* Pricing Grid */}
                <div className="grid grid-cols-2 gap-5">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-700 ml-1">Monthly Price ($)</label>
                        <div className="relative">
                            <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                            <input
                                type="number"
                                value={form.monthly_price}
                                onChange={(e) => setForm(p => ({ ...p, monthly_price: Number(e.target.value) }))}
                                className="w-full bg-white border border-gray-200 rounded-2xl py-3.5 pl-10 pr-5 text-sm font-semibold text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-700 ml-1">Yearly Price ($)</label>
                        <div className="relative">
                            <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                            <input
                                type="number"
                                value={form.yearly_price}
                                onChange={(e) => setForm(p => ({ ...p, yearly_price: Number(e.target.value) }))}
                                className="w-full bg-white border border-gray-200 rounded-2xl py-3.5 pl-10 pr-5 text-sm font-semibold text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                            />
                        </div>
                    </div>
                </div>

                {/* Features List */}
                <div className="space-y-4 pt-2">
                    <div className="flex items-center justify-between px-1">
                        <label className="text-xs font-bold text-gray-700">Plan Features</label>
                        <button
                            type="button"
                            onClick={() => setForm(p => ({ ...p, features: [...p.features, ''] }))}
                            className="text-[10px] font-black uppercase tracking-widest text-blue-600 hover:text-blue-700 transition-colors"
                        >
                            + Add Feature
                        </button>
                    </div>
                    <div className="space-y-3">
                        {form.features.map((feature, i) => (
                            <div key={i} className="flex gap-2">
                                <input
                                    type="text"
                                    value={feature}
                                    onChange={(e) => {
                                        const newSpecs = [...form.features];
                                        newSpecs[i] = e.target.value;
                                        setForm(p => ({ ...p, features: newSpecs }));
                                    }}
                                    className="flex-1 bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-xs font-bold text-gray-700 outline-none focus:border-blue-400 transition-all"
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

                {/* Options Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-200 cursor-pointer hover:bg-gray-100 transition-all">
                        <input
                            type="checkbox"
                            id="popular"
                            checked={form.popular}
                            onChange={(e) => setForm(p => ({ ...p, popular: e.target.checked }))}
                            className="w-5 h-5 rounded-md border-gray-300 text-blue-600 focus:ring-0 cursor-pointer"
                        />
                        <label htmlFor="popular" className="text-xs font-bold text-gray-700 cursor-pointer">Mark as Popular</label>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl border border-gray-200">
                        <label className="text-xs font-bold text-gray-700">Plan Color</label>
                        <input
                            type="color"
                            value={form.color}
                            onChange={(e) => setForm(p => ({ ...p, color: e.target.value }))}
                            className="w-8 h-8 rounded-lg bg-transparent border-none outline-none cursor-pointer"
                        />
                    </div>
                </div>
            </div>

            <div className="p-8 border-t border-gray-100 bg-gray-50/50">
                <button
                    disabled={isLoading}
                    className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-2xl shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-3"
                >
                    {isLoading ? <RefreshCcw className="w-5 h-5 animate-spin" /> : <Save size={18} />}
                    {editData ? 'Update Plan' : 'Create Plan'}
                </button>
            </div>
        </form>
    );
}
