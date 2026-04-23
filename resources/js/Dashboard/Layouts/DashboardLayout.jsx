import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../Components/Sidebar';
import Navbar from '../Components/Navbar';
import { setBreadcrumbs, setSidebar } from '../../State/uiSlice';
import { Toaster } from 'react-hot-toast';

export default function DashboardLayout({ user }) {
    const { sidebarOpen } = useSelector((state) => state.ui);
    const dispatch = useDispatch();
    const location = useLocation();

    useEffect(() => {
        if (window.innerWidth < 768) {
            dispatch(setSidebar(false));
        }
        const pathSegments = location.pathname.split('/').filter(Boolean);
        const crumbs = pathSegments.map((segment, index) => {
            const path = `/${pathSegments.slice(0, index + 1).join('/')}`;
            const name = segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');
            return { name, path };
        });
        dispatch(setBreadcrumbs(crumbs));
    }, [location, dispatch]);

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900">
            <Toaster
                position="top-right"
                toastOptions={{
                    style: {
                        background: '#fff',
                        color: '#111827',
                        border: '1px solid #e5e7eb',
                        fontWeight: '600',
                        fontSize: '13px',
                        boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
                    },
                    success: { iconTheme: { primary: '#2563eb', secondary: '#fff' } },
                    error:   { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
                }}
            />

            <Sidebar />

            <div className={`transition-all duration-500 ${sidebarOpen ? 'md:pl-64' : 'md:pl-20'} flex flex-col min-h-screen`}>
                <Navbar user={user} />

                <main className="flex-grow p-6 md:p-8 lg:p-10">
                    <div className="max-w-6xl mx-auto">
                        <Outlet />
                    </div>
                </main>

                <footer className="px-8 py-6 border-t border-gray-200 bg-white">
                    <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
                        <span className="text-base font-black tracking-tighter text-gray-800">
                            MYSTRIX<span className="text-blue-600">IT.</span>
                        </span>
                        <span className="text-xs text-gray-400 font-medium">
                            © 2026 Mystrix IT · CMS Dashboard
                        </span>
                    </div>
                </footer>
            </div>
        </div>
    );
}
