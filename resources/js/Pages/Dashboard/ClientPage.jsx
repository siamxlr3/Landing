import React, { useState, useCallback, useRef } from 'react';
import { Plus, Network, Users, TrendingUp } from 'lucide-react';
import ClientTable from '../../Dashboard/Components/ClientTable';
import ClientForm from '../../Dashboard/Components/ClientForm';
import { useGetClientsQuery, useDeleteClientMutation } from '../../State/ClientApi';
import { toast, Toaster } from 'react-hot-toast';

export default function ClientPage() {
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(10);
    const [editData, setEditData] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const debounceRef = useRef(null);

    // Manual debounce for better control
    const handleSearch = useCallback((val) => {
        setSearch(val);
        clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => {
            setDebouncedSearch(val);
            setPage(1);
        }, 400);
    }, []);

    const { data: apiResponse, isLoading } = useGetClientsQuery({ page, perPage, search: debouncedSearch });
    const [deleteClient] = useDeleteClientMutation();

    const clients = apiResponse?.data || [];
    const meta = apiResponse?.meta || {};

    const handleEdit = (client) => {
        if (!client) return;
        setEditData(client);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!id) {
            toast.error('Invalid ID for deletion.');
            return;
        }
        if (window.confirm('Are you sure you want to delete this partner?')) {
            const loadingToast = toast.loading('Removing partner...');
            try {
                await deleteClient(id).unwrap();
                toast.dismiss(loadingToast);
                toast.success('Partner removed successfully.');
            } catch (error) {
                toast.dismiss(loadingToast);
                toast.error('Failed to delete partner.');
            }
        }
    };

    const handleCloseForm = () => {
        setShowForm(false);
        setEditData(null);
    };

    const totalActive = clients.filter(c => c.status === 'active').length;

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <Toaster position="top-right" />

            {/* Page Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div className="flex flex-col gap-1">
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Our Partners</h1>
                    <p className="text-gray-500 font-medium text-sm">Manage your global network of business partners and clients.</p>
                </div>
                <button
                    onClick={() => { setEditData(null); setShowForm(true); }}
                    className="flex items-center gap-2.5 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-2xl shadow-lg shadow-blue-600/20 transition-all active:scale-95"
                >
                    <Plus size={18} />
                    Add New Partner
                </button>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                    { label: 'Total Partners', val: meta.total ?? 0, icon: Network, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: 'Active Partners', val: totalActive, icon: Users, color: 'text-green-600', bg: 'bg-green-50' },
                    { label: 'Total Pages', val: meta.last_page ?? 1, icon: TrendingUp, color: 'text-amber-600', bg: 'bg-amber-50' },
                ].map((stat, i) => (
                    <div key={i} className="flex items-center gap-4 px-6 py-4 bg-white border border-gray-200 rounded-3xl shadow-sm hover:shadow-md transition-all cursor-default group">
                        <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform duration-500`}>
                            <stat.icon size={18} />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{stat.label}</p>
                            <p className="text-2xl font-black text-gray-900 leading-tight">{stat.val}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Client Table Component */}
            <div className="relative">
                <ClientTable
                    data={clients}
                    isLoading={isLoading}
                    pagination={meta}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onSearch={handleSearch}
                    onPageChange={setPage}
                    onPerPageChange={(v) => { setPerPage(v); setPage(1); }}
                />

                {/* Drawer Backdrop */}
                {showForm && (
                    <div onClick={handleCloseForm} className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-[60] animate-in fade-in" />
                )}

                {/* Slide-in Form Drawer */}
                <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white border-l border-gray-200 shadow-2xl z-[70] flex flex-col transform transition-transform duration-500 animate-in slide-in-from-right overflow-hidden rounded-l-[40px]
                    ${showForm ? 'translate-x-0' : 'translate-x-full'}`}
                >
                    {showForm && (
                        <ClientForm editData={editData} onClose={handleCloseForm} />
                    )}
                </div>
            </div>
        </div>
    );
}
