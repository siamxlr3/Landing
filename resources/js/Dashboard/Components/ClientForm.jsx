import React, { useState, useEffect } from 'react';
import { X, Upload, Building2, Save, AlertCircle, RefreshCcw } from 'lucide-react';
import { useCreateClientMutation, useUpdateClientMutation } from '../../State/ClientApi';
import toast from 'react-hot-toast';

export default function ClientForm({ editData, onClose }) {
    const [form, setForm] = useState({ name: '', status: 'active' });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [errors, setErrors] = useState({});

    const [createClient, { isLoading: isCreating }] = useCreateClientMutation();
    const [updateClient, { isLoading: isUpdating }] = useUpdateClientMutation();
    const isLoading = isCreating || isUpdating;

    useEffect(() => {
        if (editData) {
            setForm({ name: editData.name, status: editData.status || 'active' });
            setImagePreview(editData.image);
        }
    }, [editData]);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setImageFile(file);
        setImagePreview(URL.createObjectURL(file));
    };

    const validate = () => {
        const errs = {};
        if (!form.name.trim()) errs.name = 'Company name is required.';
        if (!editData && !imageFile) errs.image = 'A company logo is required.';
        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        const formData = new FormData();
        formData.append('name', form.name);
        formData.append('status', form.status);
        if (imageFile) formData.append('image', imageFile);

        try {
            if (editData) {
                formData.append('_method', 'PUT');
                await updateClient({ id: editData.id, formData }).unwrap();
                toast.success('Partner updated successfully.');
            } else {
                await createClient(formData).unwrap();
                toast.success('New partner added successfully.');
            }
            onClose();
        } catch (err) {
            toast.error(err?.data?.message || 'Operation failed. Please retry.');
        }
    };

    return (
        <div className="flex flex-col h-full bg-white rounded-3xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-right-8 duration-500">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-gray-50">
                <div className="flex items-center gap-4">
                    <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600">
                        <Building2 size={20} />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-gray-900">
                            {editData ? 'Edit Partner' : 'Add New Partner'}
                        </h3>
                        <p className="text-xs text-gray-500 font-medium">
                            {editData ? `Updating ${editData.name}` : 'Register a new global partner'}
                        </p>
                    </div>
                </div>
                <button onClick={onClose} className="p-2 rounded-xl text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-all">
                    <X size={20} />
                </button>
            </div>

            {/* Form Body */}
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">

                {/* Logo Upload */}
                <div className="space-y-2">
                    <label className="block text-xs font-bold text-gray-700 ml-1">Company Logo</label>
                    <label className="block cursor-pointer group">
                        <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                        <div className={`relative w-full h-36 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-3 transition-all
                            ${errors.image ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-gray-50 hover:border-blue-400 hover:bg-blue-50/30'}`}
                        >
                            {imagePreview ? (
                                <img src={imagePreview} alt="Preview" className="max-h-24 max-w-full object-contain opacity-80 group-hover:opacity-100 transition-opacity" />
                            ) : (
                                <>
                                    <div className="p-3 rounded-full bg-white border border-gray-100 shadow-sm text-gray-400 group-hover:text-blue-500 transition-colors">
                                        <Upload size={20} />
                                    </div>
                                    <span className="text-xs font-bold text-gray-400 group-hover:text-gray-600 transition-colors">
                                        Click to upload logo
                                    </span>
                                </>
                            )}
                        </div>
                    </label>
                    {errors.image && (
                        <div className="flex items-center gap-1.5 mt-1 text-red-500 text-xs font-semibold">
                            <AlertCircle size={14} /> {errors.image}
                        </div>
                    )}
                </div>

                {/* Company Name */}
                <div className="space-y-2">
                    <label className="block text-xs font-bold text-gray-700 ml-1">Company Name</label>
                    <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm(p => ({ ...p, name: e.target.value }))}
                        placeholder="e.g. TechNova Systems"
                        className={`w-full bg-white border rounded-xl py-3 px-4 text-sm text-gray-700 outline-none transition-all placeholder:text-gray-400
                            ${errors.name ? 'border-red-300 focus:ring-2 focus:ring-red-100' : 'border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100'}`}
                    />
                    {errors.name && (
                        <div className="flex items-center gap-1.5 mt-1 text-red-500 text-xs font-semibold">
                            <AlertCircle size={14} /> {errors.name}
                        </div>
                    )}
                </div>

                {/* Status */}
                <div className="space-y-2">
                    <label className="block text-xs font-bold text-gray-700 ml-1">Partner Status</label>
                    <div className="grid grid-cols-2 gap-3">
                        {['active', 'archived'].map((s) => (
                            <button
                                type="button"
                                key={s}
                                onClick={() => setForm(p => ({ ...p, status: s }))}
                                className={`py-2.5 rounded-xl text-xs font-bold capitalize transition-all border
                                    ${form.status === s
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
                    {editData ? 'Save Changes' : 'Add Partner'}
                </button>
            </div>
        </div>
    );
}
