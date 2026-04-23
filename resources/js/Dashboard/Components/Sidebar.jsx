import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { NavLink, Link } from 'react-router-dom';
import { router } from '@inertiajs/react';
import {
    LayoutDashboard,
    Database,
    Zap,
    CreditCard,
    FolderKanban,
    Users,
    UserCog,
    MessageSquare,
    ChevronLeft,
    ChevronRight,
    Layout,
    LogOut
} from 'lucide-react';
import { toggleSidebar } from '../../State/uiSlice';

const menuItems = [
    { name: 'Overview',    path: '/',           icon: LayoutDashboard },
    { name: 'Stats',       path: '/operational', icon: Database },
    { name: 'Services',    path: '/service',     icon: Zap },
    { name: 'Plans',       path: '/plan',        icon: CreditCard },
    { name: 'Projects',    path: '/projects',    icon: FolderKanban },
    { name: 'Clients',     path: '/client',      icon: Users },
    { name: 'Team',        path: '/executive',   icon: UserCog },
    { name: 'Contact',     path: '/contact',     icon: MessageSquare },
    { name: 'About',       path: '/about',       icon: Layout },
];

export default function Sidebar() {
    const { sidebarOpen } = useSelector((state) => state.ui);
    const dispatch = useDispatch();

    const active   = 'bg-blue-600 text-white shadow-md shadow-blue-600/20';
    const inactive = 'text-gray-500 hover:text-gray-900 hover:bg-gray-100';

    return (
        <aside className={`fixed top-0 left-0 h-full z-50 transition-all duration-300 bg-white border-r border-gray-200 shadow-sm
            ${sidebarOpen ? 'w-64' : 'w-0 md:w-20'}`}>

            <div className="flex flex-col h-full overflow-hidden">

                {/* Logo */}
                <div className="h-16 flex items-center px-5 border-b border-gray-100 shrink-0">
                    <Link to="/" className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-md shadow-blue-600/30 shrink-0">
                            <Zap size={16} className="text-white" fill="white" />
                        </div>
                        <span className={`text-lg font-black tracking-tighter text-gray-900 transition-all duration-300 ${sidebarOpen ? 'opacity-100' : 'opacity-0 w-0'}`}>
                            MYSTRIX<span className="text-blue-600">IT.</span>
                        </span>
                    </Link>
                </div>

                {/* Nav Menu */}
                <nav className="flex-grow px-3 py-4 space-y-0.5 overflow-y-auto">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/'}
                            className={({ isActive }) => `
                                flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200
                                ${isActive ? active : inactive}
                            `}
                            title={!sidebarOpen ? item.name : ''}
                        >
                            <item.icon className="shrink-0 w-5 h-5" />
                            <span className={`transition-all duration-300 whitespace-nowrap overflow-hidden ${sidebarOpen ? 'opacity-100 max-w-full' : 'opacity-0 max-w-0'}`}>
                                {item.name}
                            </span>
                        </NavLink>
                    ))}
                </nav>

                {/* Bottom actions */}
                <div className="p-3 border-t border-gray-100 space-y-1">
                    {/* Sign Out */}
                    <button
                        onClick={() => router.post(route('logout'))}
                        title="Sign Out"
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold text-sm text-red-500 hover:bg-red-50 hover:text-red-600 transition-all duration-200"
                    >
                        <LogOut className="shrink-0 w-5 h-5" />
                        <span className={`transition-all duration-300 whitespace-nowrap overflow-hidden ${sidebarOpen ? 'opacity-100 max-w-full' : 'opacity-0 max-w-0'}`}>
                            Sign Out
                        </span>
                    </button>

                    {/* Collapse toggle */}
                    <button
                        onClick={() => dispatch(toggleSidebar())}
                        className="w-full h-9 flex items-center justify-center rounded-xl bg-gray-100 text-gray-400 hover:text-gray-700 hover:bg-gray-200 transition-all"
                        title={sidebarOpen ? 'Collapse' : 'Expand'}
                    >
                        {sidebarOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
                    </button>
                </div>
            </div>
        </aside>
    );
}
