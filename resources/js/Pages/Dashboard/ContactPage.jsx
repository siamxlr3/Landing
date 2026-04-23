import React, { useState, useCallback, useRef } from 'react';
import { Plus, MapPin, Globe, ShieldCheck } from 'lucide-react';
import ContactTable from '../../Dashboard/Components/ContactTable';
import ContactForm from '../../Dashboard/Components/ContactForm';
import { useGetContactsQuery, useDeleteContactMutation } from '../../State/contactApi';
import { toast, Toaster } from 'react-hot-toast';

export default function ContactPage() {
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(10);
    const [editData, setEditData] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const debounceRef = useRef(null);

    const handleSearch = useCallback((val) => {
        setSearch(val);
        clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => {
            setDebouncedSearch(val);
            setPage(1);
        }, 400);
    }, []);

    const { data: apiResponse, isLoading } = useGetContactsQuery({ page, perPage, search: debouncedSearch });
    const [deleteContact] = useDeleteContactMutation();

    const contacts = apiResponse?.data || [];
    const meta = apiResponse?.meta || {};

    const handleEdit = (contact) => {
        if (!contact) return;
        setEditData(contact);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!id) {
            toast.error('Invalid ID for deletion.');
            return;
        }
        if (window.confirm('Are you sure you want to delete this office location?')) {
            const loadingToast = toast.loading('Removing location...');
            try {
                await deleteContact(id).unwrap();
                toast.dismiss(loadingToast);
                toast.success('Location removed successfully.');
            } catch (error) {
                toast.dismiss(loadingToast);
                toast.error('Failed to delete location.');
            }
        }
    };

    const handleCloseForm = () => {
        setShowForm(false);
        setEditData(null);
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <Toaster position="top-right" />

            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div className="flex flex-col gap-1">
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Office Locations</h1>
                    <p className="text-gray-500 font-medium text-sm">Manage your global office network and contact information points.</p>
                </div>
                <button
                    onClick={() => { setEditData(null); setShowForm(true); }}
                    className="flex items-center gap-2.5 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-2xl shadow-lg shadow-blue-600/20 transition-all active:scale-95"
                >
                    <Plus size={18} />
                    Add Location
                </button>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                    { label: 'Total Offices', val: meta.total ?? 0, icon: MapPin, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: 'Global Reach', val: Array.from(new Set(contacts.map(c => c.country))).length, icon: Globe, color: 'text-green-600', bg: 'bg-green-50' },
                    { label: 'System Check', val: 'Active', icon: ShieldCheck, color: 'text-amber-600', bg: 'bg-amber-50' },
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

            {/* Table Area */}
            <div className="relative">
                <ContactTable
                    data={contacts}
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
                        <ContactForm editingItem={editData} onClose={handleCloseForm} />
                    )}
                </div>
            </div>
        </div>
    );
}
