import React, { useState, useEffect } from 'react';
import { X, Save, Loader2, Image as ImageIcon, Layout, Type, Target, BarChart3, FileText } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useCreateProjectMutation, useUpdateProjectMutation } from '../../State/ProjectApi';

export default function ProjectForm({ editingItem, onClose }) {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        efficiency: 0,
        name: '',
        objective: '',
        status: 'active',
        image: null
    });
    const [imagePreview, setImagePreview] = useState(null);

    const [createProject, { isLoading: isCreating }] = useCreateProjectMutation();
    const [updateProject, { isLoading: isUpdating }] = useUpdateProjectMutation();

    const isLoading = isCreating || isUpdating;

    useEffect(() => {
        if (editingItem) {
            setFormData({
                title: editingItem.title,
                description: editingItem.description,
                efficiency: editingItem.efficiency,
                name: editingItem.name,
                objective: editingItem.objective,
                status: editingItem.status,
                image: null
            });
            setImagePreview(editingItem.image);
        }
    }, [editingItem]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData(prev => ({ ...prev, image: file }));
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const data = new FormData();
        Object.keys(formData).forEach(key => {
            if (key !== 'image' && formData[key] !== null && formData[key] !== undefined) {
                data.append(key, formData[key]);
            }
        });

        if (formData.image instanceof File) {
            data.append('image', formData.image);
        }

        try {
            if (editingItem) {
                data.append('_method', 'PUT');
                await updateProject({ id: editingItem.id, formData: data }).unwrap();
                toast.success('Project updated successfully');
            } else {
                await createProject(data).unwrap();
                toast.success('New project added');
            }
            onClose();
        } catch (error) {
            toast.error(error.data?.message || 'Operation failed');
        }
    };

    return (
        <div className="flex flex-col h-full bg-white rounded-3xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-right-8 duration-500">
            {/* Header */}
            <div className="flex justify-between items-center bg-gray-50 p-6 border-b border-gray-100">
                <div className="flex items-center gap-4">
                    <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600">
                        <Layout size={20} />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-gray-900">
                            {editingItem ? 'Edit Project' : 'Add New Project'}
                        </h2>
                        <p className="text-xs text-gray-500 font-medium">
                            {editingItem ? 'Update project details' : 'Create a new project entry'}
                        </p>
                    </div>
                </div>
                <button onClick={onClose} className="p-2 rounded-xl text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-all">
                    <X size={20} />
                </button>
            </div>

            <form onSubmit={handleSubmit} className="flex-grow p-6 space-y-6 overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 ml-1">Project Title</label>
                            <div className="relative">
                                <Type className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                <input
                                    required
                                    name="title"
                                    type="text"
                                    value={formData.title}
                                    onChange={handleInputChange}
                                    className="w-full bg-white border border-gray-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                                    placeholder="e.g. AI Research Hub"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 ml-1">Project Category</label>
                            <div className="relative">
                                <Layout className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                <input
                                    required
                                    name="name"
                                    type="text"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className="w-full bg-white border border-gray-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                                    placeholder="e.g. Technology & Innovation"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 ml-1">Efficiency Rating (%)</label>
                            <div className="relative">
                                <BarChart3 className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                <input
                                    required
                                    name="efficiency"
                                    type="number"
                                    step="0.01"
                                    value={formData.efficiency}
                                    onChange={handleInputChange}
                                    className="w-full bg-white border border-gray-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 ml-1">Project Goal</label>
                            <div className="relative">
                                <Target className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                <input
                                    required
                                    name="objective"
                                    type="text"
                                    value={formData.objective}
                                    onChange={handleInputChange}
                                    className="w-full bg-white border border-gray-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                                    placeholder="e.g. Improving system speed"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 ml-1">Project Status</label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleInputChange}
                                className="w-full bg-white border border-gray-200 rounded-xl py-2.5 px-4 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all appearance-none"
                            >
                                <option value="active">Active</option>
                                <option value="pending">Pending</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 ml-1">Project Photo</label>
                            <div className="relative group overflow-hidden rounded-xl aspect-video bg-gray-50 border-2 border-dashed border-gray-200 hover:border-blue-400 transition-all flex flex-col items-center justify-center cursor-pointer">
                                {imagePreview ? (
                                    <img src={imagePreview} className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity" />
                                ) : (
                                    <ImageIcon className="text-gray-300 mb-1" size={24} />
                                )}
                                <span className="relative z-10 text-[10px] font-bold text-gray-500 group-hover:text-blue-600 transition-colors">
                                    {imagePreview ? 'Change Photo' : 'Upload Photo'}
                                </span>
                                <input 
                                    type="file" 
                                    accept="image/*" 
                                    onChange={handleImageChange}
                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-700 ml-1">Detailed Description</label>
                    <div className="relative">
                        <FileText className="absolute left-3.5 top-4 text-gray-400" size={16} />
                        <textarea
                            required
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            rows={4}
                            className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-10 pr-4 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all resize-none"
                            placeholder="Write about the project in detail..."
                        />
                    </div>
                </div>

                <div className="flex gap-4 pt-4 border-t border-gray-100">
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
                        className="flex-[2] py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2"
                    >
                        {isLoading ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
                        {editingItem ? 'Save Changes' : 'Add Project'}
                    </button>
                </div>
            </form>
        </div>
    );
}
