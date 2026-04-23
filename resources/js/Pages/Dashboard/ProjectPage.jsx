import React, { useState, useEffect } from 'react';
import { Plus, Database, ShieldCheck, Activity, FolderKanban } from 'lucide-react';
import { Toaster, toast } from 'react-hot-toast';
import { 
    useGetProjectsQuery, 
    useDeleteProjectMutation 
} from '../../State/ProjectApi';
import ProjectTable from '../../Dashboard/Components/ProjectTable';
import ProjectForm from '../../Dashboard/Components/ProjectForm';

export default function ProjectPage() {
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(10);
    const [search, setSearch] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);

    // Debounce search input
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearch(search);
            setPage(1);
        }, 500);
        return () => clearTimeout(handler);
    }, [search]);

    const { data, isLoading } = useGetProjectsQuery({
        page,
        perPage,
        search: debouncedSearch,
    });

    const [deleteProject] = useDeleteProjectMutation();

    const handleEdit = (item) => {
        setEditingItem(item);
        setIsFormOpen(true);
    };

    const handleDelete = async (id) => {
        if (!id) {
            toast.error('Invalid ID provided for deletion.');
            return;
        }
        if (window.confirm('Are you sure you want to delete this project? All associated data will be removed.')) {
            const loadingToast = toast.loading('Deleting project...');
            try {
                await deleteProject(id).unwrap();
                toast.dismiss(loadingToast);
                toast.success('Project deleted successfully.');
            } catch (error) {
                toast.dismiss(loadingToast);
                toast.error('Failed to delete project.');
            }
        }
    };

    const handleCloseForm = () => {
        setIsFormOpen(false);
        setEditingItem(null);
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <Toaster position="top-right" />

            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div className="flex flex-col gap-1">
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Our Projects</h1>
                    <p className="text-gray-500 font-medium text-sm">Manage your software development and research projects portfolio.</p>
                </div>
                <button 
                    onClick={() => setIsFormOpen(true)}
                    className="flex items-center gap-2.5 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-2xl shadow-lg shadow-blue-600/20 transition-all"
                >
                    <Plus size={18} />
                    Add New Project
                </button>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                    { label: 'Total Projects', val: `${data?.meta?.total || 0} Nodes`, icon: FolderKanban, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: 'Access Status', val: 'Secure', icon: ShieldCheck, color: 'text-green-600', bg: 'bg-green-50' },
                    { label: 'Global Traffic', val: '0.04ms', icon: Activity, color: 'text-amber-600', bg: 'bg-amber-50' },
                ].map((stat, i) => (
                    <div key={i} className="flex items-center gap-4 px-6 py-4 bg-white border border-gray-200 rounded-3xl shadow-sm hover:shadow-md transition-all cursor-default group">
                        <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform duration-500`}>
                            <stat.icon size={18} />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{stat.label}</span>
                            <span className="text-xl font-black text-gray-900 leading-tight">{stat.val}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Table Area */}
            <div className="relative">
                <ProjectTable 
                    data={data?.data}
                    isLoading={isLoading}
                    pagination={data?.meta}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onSearch={setSearch}
                    onPageChange={setPage}
                    onPerPageChange={setPerPage}
                />

                {/* Form Drawer */}
                {isFormOpen && (
                    <div onClick={handleCloseForm} className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-[60] animate-in fade-in" />
                )}
                <div className={`fixed top-0 right-0 h-full w-full lg:w-[500px] z-[70] bg-white border-l border-gray-200 shadow-2xl transition-transform duration-500 ease-in-out transform rounded-l-[40px] overflow-hidden ${isFormOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                    {isFormOpen && (
                        <ProjectForm 
                            editingItem={editingItem} 
                            onClose={handleCloseForm} 
                        />
                    )}
                </div>
            </div>
        </div>
    );
}
