import React, { useState, useEffect } from 'react';
import { X, Save, MapPin, Globe, Phone, Mail, Clock, AlertCircle, RefreshCcw } from 'lucide-react';
import { useCreateContactMutation, useUpdateContactMutation } from '../../State/contactApi';
import toast from 'react-hot-toast';

export default function ContactForm({ editingItem, onClose }) {
    const [formData, setFormData] = useState({
        office_name: '',
        address_line: '',
        country: '',
        phone: '',
        email: '',
        status: 'active'
    });
    const [errors, setErrors] = useState({});

    const [createContact, { isLoading: isCreating }] = useCreateContactMutation();
    const [updateContact, { isLoading: isUpdating }] = useUpdateContactMutation();
    const isLoading = isCreating || isUpdating;

    useEffect(() => {
        if (editingItem) {
            setFormData({
                office_name: editingItem.office_name,
                address_line: editingItem.address_line,
                country: editingItem.country,
                phone: editingItem.phone,
                email: editingItem.email,
                status: editingItem.status
            });
        }
    }, [editingItem]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const validate = () => {
        const errs = {};
        if (!formData.office_name.trim()) errs.office_name = 'Office name is required.';
        if (!formData.address_line.trim()) errs.address_line = 'Address is required.';
        if (!formData.country.trim()) errs.country = 'Country is required.';
        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        try {
            if (editingItem) {
                await updateContact({ id: editingItem.id, ...formData }).unwrap();
                toast.success('Location updated successfully');
            } else {
                await createContact(formData).unwrap();
                toast.success('New location added successfully');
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
                        <MapPin size={20} />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-gray-900">
                            {editingItem ? 'Edit Location' : 'Add New Location'}
                        </h3>
                        <p className="text-xs text-gray-500 font-medium">
                            {editingItem ? `Updating ${editingItem.office_name}` : 'Register a new office location'}
                        </p>
                    </div>
                </div>
                <button onClick={onClose} className="p-2 rounded-xl text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-all">
                    <X size={20} />
                </button>
            </div>

            {/* Form Body */}
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
                
                {/* Office Name */}
                <div className="space-y-2">
                    <label className="block text-xs font-bold text-gray-700 ml-1">Office Name</label>
                    <div className="relative">
                        <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                        <input
                            name="office_name"
                            value={formData.office_name}
                            onChange={handleInputChange}
                            placeholder="e.g. Headquarters"
                            className={`w-full bg-white border rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-700 outline-none transition-all
                                ${errors.office_name ? 'border-red-300 focus:ring-2 focus:ring-red-100' : 'border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100'}`}
                        />
                    </div>
                </div>

                {/* Country */}
                <div className="space-y-2">
                    <label className="block text-xs font-bold text-gray-700 ml-1">Country</label>
                    <div className="relative">
                        <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                        <input
                            name="country"
                            value={formData.country}
                            onChange={handleInputChange}
                            placeholder="e.g. United States"
                            className={`w-full bg-white border rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-700 outline-none transition-all
                                ${errors.country ? 'border-red-300 focus:ring-2 focus:ring-red-100' : 'border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100'}`}
                        />
                    </div>
                </div>

                {/* Address Line */}
                <div className="space-y-2">
                    <label className="block text-xs font-bold text-gray-700 ml-1">Full Address</label>
                    <textarea
                        name="address_line"
                        value={formData.address_line}
                        onChange={handleInputChange}
                        rows="3"
                        placeholder="e.g. 123 Main St, New York, NY 10001"
                        className={`w-full bg-white border rounded-xl py-3 px-4 text-sm text-gray-700 outline-none transition-all resize-none
                            ${errors.address_line ? 'border-red-300 focus:ring-2 focus:ring-red-100' : 'border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100'}`}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Phone */}
                    <div className="space-y-2">
                        <label className="block text-xs font-bold text-gray-700 ml-1">Phone Number</label>
                        <div className="relative">
                            <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                            <input
                                name="phone"
                                value={formData.phone}
                                onChange={handleInputChange}
                                placeholder="e.g. +1 234 567 890"
                                className="w-full bg-white border border-gray-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                        <label className="block text-xs font-bold text-gray-700 ml-1">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                            <input
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                placeholder="e.g. office@company.com"
                                className="w-full bg-white border border-gray-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                            />
                        </div>
                    </div>
                </div>

                {/* Status */}
                <div className="space-y-2">
                    <label className="block text-xs font-bold text-gray-700 ml-1">Visibility Status</label>
                    <div className="grid grid-cols-2 gap-3">
                        {['active', 'hidden'].map((s) => (
                            <button
                                type="button"
                                key={s}
                                onClick={() => setFormData(p => ({ ...p, status: s === 'hidden' ? 'archived' : 'active' }))}
                                className={`py-2.5 rounded-xl text-xs font-bold capitalize transition-all border
                                    ${(formData.status === 'active' && s === 'active') || (formData.status === 'archived' && s === 'hidden')
                                        ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-600/20'
                                        : 'bg-white border-gray-200 text-gray-500 hover:border-gray-300'}`}
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                </div>
            </form>

            {/* Footer */}
            <div className="p-6 border-t border-gray-100">
                <button
                    onClick={handleSubmit}
                    disabled={isLoading}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-bold rounded-xl shadow-lg shadow-blue-600/20 transition-all"
                >
                    {isLoading ? (
                        <RefreshCcw className="animate-spin" size={18} />
                    ) : (
                        <Save size={18} />
                    )}
                    {editingItem ? 'Save Changes' : 'Add Location'}
                </button>
            </div>
        </div>
    );
}
