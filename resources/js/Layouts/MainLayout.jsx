import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../Components/ThemeProvider';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, ArrowRight, ArrowUpRight, Phone, MapPin, Menu, X, ChevronDown, Linkedin, Twitter, Github, Mail, Globe, Instagram, Facebook, Users, Star, Handshake } from 'lucide-react';
import { Link } from '@inertiajs/react';
import gsap from 'gsap';

const NAV_ITEMS = [
    {
        label: 'Solutions',
        href: '#',
        dropdown: [
            { label: 'ERP Systems', href: '#' },
            { label: 'Business Suite', href: '#' },
            { label: 'Cloud Infrastructure', href: '#' },
            { label: 'AI Integration', href: '#' },
        ]
    },
    {
        label: 'Expertise',
        href: '#',
        dropdown: [
            { label: 'Web Development', href: '#' },
            { label: 'Mobile Apps', href: '#' },
            { label: 'IoT Solutions', href: '#' },
            { label: 'Digital Strategy', href: '#' },
        ]
    },
    { label: 'Case Studies', href: '#' },
    { label: 'Company', href: '#' },
];

const DesktopNavItem = ({ item }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className="relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <Link
                href={item.href}
                className="flex items-center gap-1.5 hover:text-blue-700 dark:hover:text-blue-400 transition-colors py-8"
            >
                {item.label}
                {item.dropdown && <ChevronDown size={14} className={`transition-transform duration-300 ${isHovered ? 'rotate-180' : ''}`} />}
            </Link>

            <AnimatePresence>
                {item.dropdown && isHovered && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute top-[80px] left-0 w-64 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-2xl p-4 z-50 rounded-sm"
                    >
                        <div className="space-y-1">
                            {item.dropdown.map((subItem, idx) => (
                                <Link
                                    key={idx}
                                    href={subItem.href}
                                    className="block px-4 py-3 text-[12px] font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-blue-700 dark:hover:text-blue-400 transition-all border-l-2 border-transparent hover:border-blue-700"
                                >
                                    {subItem.label}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const MainLayout = ({ children }) => {
    const { theme, toggleTheme } = useTheme();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const navRef = useRef();

    useEffect(() => {
        gsap.fromTo(navRef.current,
            { y: -80, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' }
        );
    }, []);

    return (
        <div className={`min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans overflow-x-hidden`}>
            <style>
                {`
                    @keyframes shine {
                        0% { transform: translateX(-100%) skewX(-15deg); }
                        20%, 100% { transform: translateX(200%) skewX(-15deg); }
                    }
                    .shine-effect {
                        position: relative;
                        overflow: hidden;
                    }
                    .shine-effect::after {
                        content: '';
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 40px;
                        height: 100%;
                        background: rgba(255, 255, 255, 0.4);
                        filter: blur(15px);
                        animation: shine 6s infinite ease-in-out;
                    }
                    /* Global Theme Transition */
                    * {
                        transition: background-color 0.5s ease, color 0.5s ease, border-color 0.5s ease, fill 0.5s ease, stroke 0.5s ease;
                    }
                    /* Exclude Shine Effect from Transition to keep it crisp */
                    .shine-effect::after {
                        transition: none;
                    }
                `}
            </style>

            <header className="fixed top-0 left-0 right-0 z-[60]">
                {/* Top Utility Bar - Contact | Slider | Socials */}
                <div className="bg-[#0f172a] dark:bg-slate-900 text-white h-10 border-b border-white/5 relative z-10 hidden sm:block">
                    <div className="max-w-7xl mx-auto px-8 lg:px-12 h-full flex items-center justify-between">
                        {/* Left: Contact Details */}
                        <div className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            <div className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                                <Phone size={12} className="text-[#4b7df2]" />
                                <span>+880 1925 380329</span>
                            </div>
                            <div className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer border-l border-white/10 pl-6">
                                <Mail size={12} className="text-[#4b7df2]" />
                                <span className="lowercase">info@msfly.com</span>
                            </div>
                        </div>

                        {/* Middle: Infinite Text Slider (Marquee) */}
                        <div className="flex-1 max-w-md mx-auto overflow-hidden relative">
                            <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#0f172a] dark:from-slate-900 to-transparent z-10" />
                            <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#0f172a] dark:from-slate-900 to-transparent z-10" />

                            <motion.div
                                initial={{ x: 0 }}
                                animate={{ x: "-50%" }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className="flex items-center gap-12 whitespace-nowrap"
                            >
                                {[...Array(4)].map((_, i) => (
                                    <div key={i} className="flex items-center gap-12">
                                        <span className="text-[9px] font-black uppercase tracking-[0.2em] flex items-center gap-2">
                                            <Globe size={10} className="text-[#4b7df2] animate-spin-slow" />
                                            New Destination Added: explore the beauty of Iceland.
                                        </span>
                                        <span className="text-[9px] font-black uppercase tracking-[0.2em] opacity-40">Mystrix Cloud ERP Deployment</span>
                                    </div>
                                ))}
                            </motion.div>
                        </div>

                        {/* Right: Social Mesh */}
                        <div className="flex items-center gap-4 border-l border-white/10 pl-6">
                            <Facebook size={14} className="text-slate-400 hover:text-[#4b7df2] transition-colors cursor-pointer" />
                            <Instagram size={14} className="text-slate-400 hover:text-[#4b7df2] transition-colors cursor-pointer" />
                            <Twitter size={14} className="text-slate-400 hover:text-[#4b7df2] transition-colors cursor-pointer" />
                            <Linkedin size={14} className="text-slate-400 hover:text-[#4b7df2] transition-colors cursor-pointer" />
                        </div>
                    </div>
                </div>

                {/* Main Navigation */}
                <nav ref={navRef} className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-b border-slate-100 dark:border-slate-800 relative z-10">
                    <div className="max-w-7xl mx-auto px-8 lg:px-12 h-20 flex items-center justify-between">
                        <div className="flex items-center gap-4 group cursor-pointer">
                            <img src="/logo.png" alt="MYSTRIX IT" className="h-10 w-auto" />
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden lg:flex items-center gap-12 text-[11px] font-black uppercase tracking-[0.4em] text-slate-500 dark:text-slate-400">
                            {NAV_ITEMS.map((item, i) => (
                                <DesktopNavItem key={i} item={item} />
                            ))}
                        </div>

                        <div className="flex items-center gap-6">
                            <button onClick={toggleTheme} className="w-10 h-10 rounded-full border border-slate-100 dark:border-slate-800 flex items-center justify-center text-slate-500 hover:text-indigo-600 transition-all">
                                {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
                            </button>

                            <button className="hidden md:flex items-center gap-3 px-8 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[10px] font-black uppercase tracking-[0.3em] hover:bg-indigo-600 dark:hover:bg-indigo-500 dark:hover:text-white transition-all shadow-xl group">
                                Consult <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </button>

                            {/* Mobile Toggle - Improved Hitbox & Animation */}
                            <button
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className="lg:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 focus:outline-none z-[110]"
                            >
                                <motion.div
                                    animate={isMobileMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                                    className="w-6 h-[2.5px] bg-slate-900 dark:bg-white rounded-full"
                                />
                                <motion.div
                                    animate={isMobileMenuOpen ? { opacity: 0, x: 20 } : { opacity: 1, x: 0 }}
                                    className="w-4 h-[2.5px] bg-slate-900 dark:bg-white self-end rounded-full"
                                />
                                <motion.div
                                    animate={isMobileMenuOpen ? { rotate: -45, y: -7, width: 24 } : { rotate: 0, y: 0, width: 16 }}
                                    className="w-6 h-[2.5px] bg-slate-900 dark:bg-white rounded-full"
                                />
                            </button>
                        </div>
                    </div>

                    {/* Redesigned Mobile Menu - Image Reference Match */}
                    {/* Redesigned Mobile Menu - Image Reference Match */}
                    <AnimatePresence>
                        {isMobileMenuOpen && (
                            <motion.div
                                initial={{ opacity: 0, x: '100%' }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: '100%' }}
                                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                                className="fixed inset-0 z-[100] bg-white dark:bg-slate-950 flex flex-col h-[100dvh]"
                            >
                                <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col gap-8 pb-32">
                                    {/* Primary Links List */}
                                    <div className="flex flex-col gap-2">
                                        {NAV_ITEMS.map((item, i) => {
                                            const isActive = item.label === 'Home'; // Demo active state
                                            return (
                                                <Link
                                                    key={i}
                                                    href={item.href}
                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                    className={`
                                                        flex items-center justify-between px-6 py-4 rounded-2xl text-[15px] font-bold transition-all
                                                        ${isActive
                                                            ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
                                                            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                                                        }
                                                    `}
                                                >
                                                    <span>{item.label}</span>
                                                    {isActive && <div className="w-2 h-2 bg-blue-600 rounded-full" />}
                                                </Link>
                                            );
                                        })}
                                    </div>

                                    <div className="h-px bg-slate-100 dark:bg-slate-800 w-full" />

                                    {/* Secondary 2x2 Grid */}
                                    <div className="grid grid-cols-2 gap-4">
                                        {[
                                            { label: 'Our Team', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50/50 dark:bg-blue-900/10' },
                                            { label: 'Reviews', icon: Star, color: 'text-amber-500', bg: 'bg-amber-50/50 dark:bg-amber-900/10' },
                                            { label: 'Partners', icon: Handshake, color: 'text-emerald-500', bg: 'bg-emerald-50/50 dark:bg-emerald-900/10' },
                                            { label: 'Contact', icon: Mail, color: 'text-rose-500', bg: 'bg-rose-50/50 dark:bg-rose-900/10' }
                                        ].map((item, i) => (
                                            <div key={i} className={`flex flex-col items-center justify-center p-6 rounded-2xl transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-700 ${item.bg}`}>
                                                <item.icon size={24} className={`${item.color} mb-3`} />
                                                <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-300">{item.label}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Call to Action Footer */}
                                <div className="p-6 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white h-16 rounded-2xl flex items-center justify-center gap-3 text-[16px] font-bold shadow-lg shadow-blue-500/20 transition-all active:scale-95">
                                        Get Started <ArrowRight size={20} />
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </nav>
            </header>

            <main className="pt-20 lg:pt-[128px]">
                <AnimatePresence mode="wait">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                    >
                        {children}
                    </motion.div>
                </AnimatePresence>
            </main>
        </div>
    );
};

export default MainLayout;
