import React, { useState, useEffect } from 'react';
import { Plus, Database, ShieldCheck, Activity, BarChart3 } from 'lucide-react';
import { toast, Toaster } from 'react-hot-toast';
import { 
    useGetOperationalsQuery, 
    useDeleteOperationalMutation 
} from '../../State/operationalApi';
import OperationalTable from '../../Dashboard/Components/OperationalTable';
import OperationalForm from '../../Dashboard/Components/OperationalForm';

export default function OperationalPage() {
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
            setPage(1); // Reset to first page on search
        }, 500);
        return () => clearTimeout(handler);
    }, [search]);

    const { data, isLoading } = useGetOperationalsQuery({
        page,
        perPage,
        search: debouncedSearch,
    });

    const [deleteOperational] = useDeleteOperationalMutation();

    const handleEdit = (item) => {
        if (!item) return;
        setEditingItem(item);
        setIsFormOpen(true);
    };

    const handleDelete = async (id) => {
        if (!id) return;
        if (window.confirm('Are you sure you want to delete this statistic?')) {
            try {
                await deleteOperational(id).unwrap();
                toast.success('Statistic deleted successfully.');
            } catch (error) {
                toast.error('Failed to delete statistic.');
            }
        }
    };

    const handleCloseForm = () => {
        setIsFormOpen(false);
        setEditingItem(null);
    };

    const handlePerPageChange = (newPerPage) => {
        setPerPage(newPerPage);
        setPage(1); // Reset to page 1 when per page changes
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <Toaster position="top-right" />

            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div className="flex flex-col gap-1">
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Statistics & Metrics</h1>
                    <p className="text-gray-500 font-medium text-sm">Manage website stats and operational data points displayed on the landing page.</p>
                </div>
                <button 
                    onClick={() => { setEditingItem(null); setIsFormOpen(true); }}
                    className="flex items-center gap-2.5 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-2xl shadow-lg shadow-blue-600/20 transition-all active:scale-95"
                >
                    <Plus size={18} />
                    Add New Statistic
                </button>
            </div>

            {/* Quick Insights Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                    { label: 'Security Status', val: 'Verified', icon: ShieldCheck, color: 'text-green-600', bg: 'bg-green-50' },
                    { label: 'System Health', val: 'Excellent', icon: Activity, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: 'Data Integrity', val: '100%', icon: Database, color: 'text-amber-600', bg: 'bg-amber-50' },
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

            {/* Main Content Area */}
            <div className="relative">
                <OperationalTable 
                    data={data?.data}
                    isLoading={isLoading}
                    pagination={data?.meta}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onSearch={setSearch}
                    onPageChange={setPage}
                    onPerPageChange={handlePerPageChange}
                />

                {/* Form Drawer Backdrop */}
                {isFormOpen && (
                    <div onClick={handleCloseForm} className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-[60] animate-in fade-in" />
                )}
                
                {/* Form Drawer */}
                <div className={`fixed top-0 right-0 h-full w-full lg:w-[450px] z-[70] bg-white border-l border-gray-200 shadow-2xl transition-transform duration-500 ease-in-out transform rounded-l-[40px] overflow-hidden ${isFormOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                    {isFormOpen && (
                        <OperationalForm 
                            key={editingItem?.id || 'new'}
                            editingItem={editingItem} 
                            onClose={handleCloseForm} 
                        />
                    )}
                </div>
            </div>
        </div>
    );
}
