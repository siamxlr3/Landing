import React, { useState, useEffect } from 'react';
import { X, Save, Plus, Trash2, Layout, Type, FileText, BarChart3, RefreshCcw } from 'lucide-react';
import { useCreateOperationalMutation, useUpdateOperationalMutation } from '../../State/operationalApi';
import toast from 'react-hot-toast';

export default function OperationalForm({ editingItem, onClose }) {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        status: 'active',
        items: [{ name: '', quantity: '' }]
    });

    const [createOperational, { isLoading: isCreating }] = useCreateOperationalMutation();
    const [updateOperational, { isLoading: isUpdating }] = useUpdateOperationalMutation();
    const isLoading = isCreating || isUpdating;

    useEffect(() => {
        if (editingItem) {
            setFormData({
                title: editingItem.title || '',
                description: editingItem.description || '',
                status: editingItem.status || 'active',
                items: editingItem.items?.length > 0 
                    ? editingItem.items.map(item => ({ ...item })) 
                    : [{ name: '', quantity: '' }]
            });
        } else {
            setFormData({
                title: '',
                description: '',
                status: 'active',
                items: [{ name: '', quantity: '' }]
            });
        }
    }, [editingItem?.id]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleItemChange = (index, field, value) => {
        setFormData(prev => ({
            ...prev,
            items: prev.items.map((item, i) => 
                i === index ? { ...item, [field]: value } : item
            )
        }));
    };

    const addItem = () => {
        setFormData(prev => ({
            ...prev,
            items: [...prev.items, { name: '', quantity: '' }]
        }));
    };

    const removeItem = (index) => {
        setFormData(prev => {
            const newItems = prev.items.filter((_, i) => i !== index);
            return {
                ...prev,
                items: newItems.length > 0 ? newItems : [{ name: '', quantity: '' }]
            };
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editingItem) {
                await updateOperational({ id: editingItem.id, ...formData }).unwrap();
                toast.success('Statistic updated successfully');
            } else {
                await createOperational(formData).unwrap();
                toast.success('New statistic added successfully');
            }
            onClose();
        } catch (error) {
            toast.error(error.data?.message || 'Operation failed');
        }
    };

    return (
        <div className="flex flex-col h-full bg-white rounded-3xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-right-8 duration-500">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-gray-50">
                <div className="flex items-center gap-4">
                    <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600">
                        <BarChart3 size={20} />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-gray-900">
                            {editingItem ? 'Edit Statistic' : 'Add New Statistic'}
                        </h3>
                        <p className="text-xs text-gray-500 font-medium">
                            {editingItem ? `Updating ${editingItem.title}` : 'Add a new data point to the dashboard'}
                        </p>
                    </div>
                </div>
                <button onClick={onClose} className="p-2 rounded-xl text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-all">
                    <X size={20} />
                </button>
            </div>

            {/* Form Body */}
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Title */}
                    <div className="space-y-2">
                        <label className="block text-xs font-bold text-gray-700 ml-1">Stat Title</label>
                        <div className="relative">
                            <Type className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                            <input
                                name="title"
                                value={formData.title}
                                onChange={handleInputChange}
                                required
                                placeholder="e.g. Total Projects"
                                className="w-full bg-white border border-gray-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                            />
                        </div>
                    </div>

                    {/* Status */}
                    <div className="space-y-2">
                        <label className="block text-xs font-bold text-gray-700 ml-1">Status</label>
                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleInputChange}
                            className="w-full bg-white border border-gray-200 rounded-xl py-2.5 px-4 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all appearance-none"
                        >
                            <option value="active">Active</option>
                            <option value="pending">Pending</option>
                            <option value="completed">Completed</option>
                            <option value="archived">Archived</option>
                        </select>
                    </div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                    <label className="block text-xs font-bold text-gray-700 ml-1">Description</label>
                    <div className="relative">
                        <FileText className="absolute left-3.5 top-3 text-gray-400" size={16} />
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            rows="2"
                            placeholder="Short summary of this statistic..."
                            className="w-full bg-white border border-gray-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all resize-none"
                        />
                    </div>
                </div>

                {/* Dynamic Items */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between px-1">
                        <label className="text-xs font-bold text-gray-700">Metrics / Data Points</label>
                        <button
                            type="button"
                            onClick={addItem}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-all text-xs font-bold"
                        >
                            <Plus size={14} /> Add Metric
                        </button>
                    </div>

                    <div className="space-y-3">
                        {formData.items.map((item, index) => (
                            <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100 group">
                                <div className="flex-grow grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider ml-0.5">Label</label>
                                        <input
                                            value={item.name}
                                            onChange={(e) => handleItemChange(index, 'name', e.target.value)}
                                            placeholder="e.g. Success Rate"
                                            className="w-full bg-white border border-gray-200 rounded-lg py-2 px-3 text-sm text-gray-700 outline-none focus:border-blue-400 transition-all"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider ml-0.5">Value / Quantity</label>
                                        <input
                                            value={item.quantity}
                                            onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                                            placeholder="e.g. 98"
                                            className="w-full bg-white border border-gray-200 rounded-lg py-2 px-3 text-sm text-gray-700 outline-none focus:border-blue-400 transition-all"
                                        />
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => removeItem(index)}
                                    className="mt-6 p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="pt-4 border-t border-gray-100 flex gap-4">
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold text-sm rounded-xl transition-all"
                    >
                        Cancel
                    </button>
                    <button
                        disabled={isLoading}
                        type="submit"
                        className="flex-[2] flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-bold rounded-xl shadow-lg shadow-blue-600/20 transition-all"
                    >
                        {isLoading ? (
                            <RefreshCcw className="animate-spin" size={18} />
                        ) : (
                            <Save size={18} />
                        )}
                        {editingItem ? 'Save Changes' : 'Add Statistic'}
                    </button>
                </div>
            </form>
        </div>
    );
}
