import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Menu, Bell, User, ChevronRight } from 'lucide-react';
import { toggleSidebar } from '../../State/uiSlice';

export default function Navbar({ user }) {
    const { breadcrumbs } = useSelector((state) => state.ui);
    const dispatch = useDispatch();

    return (
        <header className="h-16 shrink-0 flex items-center justify-between px-6 md:px-8 sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">

            <div className="flex items-center gap-4">
                {/* Mobile menu */}
                <button
                    onClick={() => dispatch(toggleSidebar())}
                    className="p-2 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-all md:hidden"
                >
                    <Menu size={20} />
                </button>

                {/* Breadcrumbs */}
                <nav className="flex items-center gap-2" aria-label="Breadcrumb">
                    {breadcrumbs.map((crumb, idx) => (
                        <div key={crumb.path} className="flex items-center gap-2">
                            {idx > 0 && <ChevronRight size={14} className="text-gray-300" />}
                            <span className={`text-sm font-semibold ${idx === breadcrumbs.length - 1 ? 'text-blue-600' : 'text-gray-400'}`}>
                                {crumb.name}
                            </span>
                        </div>
                    ))}
                </nav>
            </div>

            <div className="flex items-center gap-3">
                {/* Notification bell */}
                <button className="relative p-2 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-all">
                    <Bell size={18} />
                    <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-blue-600 rounded-full" />
                </button>

                {/* User info */}
                <div className="flex items-center gap-3 pl-3 border-l border-gray-200">
                    <div className="hidden md:flex flex-col text-right">
                        <span className="text-sm font-bold text-gray-800 leading-tight">
                            {user?.name || 'Admin'}
                        </span>
                        <span className="text-xs text-gray-400 leading-tight">Administrator</span>
                    </div>
                    <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-600/20">
                        <User size={16} />
                    </div>
                </div>
            </div>
        </header>
    );
}
