import React, { useMemo } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { MapPin, Mail, Phone, ArrowUpRight, Linkedin, Twitter, Github, Instagram, Globe } from 'lucide-react';
import { useGetContactsQuery } from '../State/contactApi';

// ─── MOTION VARIANTS ────────────────────────────────────────────────────────
const footerVariants = {
    container: {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.1,
            }
        }
    },
    pullLeft: {
        hidden: { opacity: 0, x: -100 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1]
            }
        }
    },
    pullRight: {
        hidden: { opacity: 0, x: 100 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1]
            }
        }
    },
    staggerCard: {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1]
            }
        }
    }
};

const ContactCard = ({ icon: Icon, title, content, subContent }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
    const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });
    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    return (
        <motion.div
            variants={footerVariants.staggerCard}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => { x.set(0); y.set(0); }}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="group relative shrink-0 snap-center w-[85vw] max-w-[280px] md:w-auto md:max-w-none p-5 md:p-6 lg:p-8 rounded-[20px] md:rounded-[24px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-2xl transition-all duration-300 hover:shadow-indigo-500/10"
        >
            <div style={{ transform: "translateZ(30px)" }} className="relative z-10">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-[14px] md:rounded-2xl bg-indigo-500/[0.08] dark:bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-500">
                    <Icon className="w-4 h-4 md:w-5 md:h-5" />
                </div>
                <h4 className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 mb-1 md:mb-2">{title}</h4>
                <p className="text-lg md:text-xl font-black text-slate-900 dark:text-white leading-tight mb-1">{content}</p>
                {subContent && <p className="text-xs md:text-sm font-bold text-slate-500 dark:text-slate-400 opacity-60">{subContent}</p>}
            </div>
            <div className="absolute top-4 right-4 text-indigo-500/5 dark:text-indigo-500/10 rotate-12 pointer-events-none">
                <Icon size={80} strokeWidth={1} />
            </div>
        </motion.div>
    );
};

export default function Footer() {
    const { data: apiResponse, isLoading } = useGetContactsQuery();
    const contacts = apiResponse?.data || [];

    const getIcon = (name) => {
        const n = name.toLowerCase();
        if (n.includes('voice') || n.includes('phone') || n.includes('call')) return Phone;
        if (n.includes('mail') || n.includes('email') || n.includes('encrypt')) return Mail;
        if (n.includes('command') || n.includes('center') || n.includes('office')) return MapPin;
        return Globe;
    };

    return (
        <footer role="contentinfo" className="relative bg-white dark:bg-slate-950 overflow-hidden pt-6 lg:pt-12 pb-12">
            {/* Cinematic Background */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-slate-50 dark:bg-slate-900/20 transform skew-y-3 translate-y-1/4" />
                <div className="absolute top-[10%] left-[-5%] w-[300px] lg:w-[600px] h-[300px] lg:h-[600px] bg-indigo-500/[0.02] blur-[150px] rounded-full" />

                {/* Massive Background Motif */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 0.04, y: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="absolute top-20 left-10 pointer-events-none select-none overflow-hidden"
                >
                    <span className="text-[clamp(8rem,20vw,20rem)] font-black leading-none uppercase tracking-tighter text-slate-900 dark:text-white">MYSTRIX</span>
                </motion.div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-24">
                <motion.div 
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ amount: 0.2, once: false }}
                    variants={footerVariants.container}
                >
                    {/* Main Hero Section of Footer */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 md:gap-8 mb-12 lg:mb-16 items-center">
                        <motion.div variants={footerVariants.pullLeft} className="md:col-span-2 lg:col-span-7">
                            <span className="inline-block px-3 py-1 md:px-4 md:py-1.5 bg-indigo-600 text-white text-[9px] font-black uppercase tracking-[0.4em] rounded-full mb-4 lg:mb-6 shadow-lg shadow-indigo-600/20">
                                Collaboration
                            </span>
                            <h2 className="text-3xl md:text-4xl xl:text-6xl font-black text-slate-900 dark:text-white mb-2 lg:mb-4 tracking-[-0.05em] leading-[0.85]">
                                LET'S BUILD THE <br />
                                <span className="text-indigo-600 dark:text-indigo-500 italic">FUTURE.</span>
                            </h2>
                            <p className="text-xs md:text-sm lg:text-lg font-bold text-slate-500 dark:text-slate-400 max-w-xl leading-tight opacity-70">
                                Architecting resilience through deep tech and uncompromising engineering excellence.
                            </p>
                        </motion.div>

                        <motion.div variants={footerVariants.pullRight} className="md:col-span-2 lg:col-span-5">
                            {/* Minimalist Contact Form */}
                            <div className="p-4 md:p-5 lg:p-6 rounded-[20px] md:rounded-[24px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-2xl relative">
                                <h3 className="text-lg md:text-xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">Direct Transmission</h3>
                                <form className="space-y-2 md:space-y-3">
                                    <div className="space-y-1 group">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-focus-within:text-indigo-600 transition-colors">Identity</label>
                                        <input
                                            type="text"
                                            placeholder="Electronic Identity (Name)"
                                            className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs font-bold outline-none focus:border-indigo-500 dark:focus:border-indigo-500 transition-all placeholder:opacity-30"
                                        />
                                    </div>
                                    <div className="space-y-1 group">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-focus-within:text-indigo-600 transition-colors">Mailing Protocol</label>
                                        <input
                                            type="email"
                                            placeholder="address@protocol.net"
                                            className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs font-bold outline-none focus:border-indigo-500 dark:focus:border-indigo-500 transition-all placeholder:opacity-30"
                                        />
                                    </div>
                                    <div className="space-y-1 group">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-focus-within:text-indigo-600 transition-colors">Information</label>
                                        <textarea
                                            rows="2"
                                            placeholder="Project Parameters..."
                                            className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs font-bold outline-none focus:border-indigo-500 dark:focus:border-indigo-500 transition-all resize-none placeholder:opacity-30"
                                        ></textarea>
                                    </div>
                                    <motion.button 
                                        whileHover={{ scale: 1.02, backgroundColor: "#4F46E5" }}
                                        whileTap={{ scale: 0.98 }}
                                        className="w-full h-10 md:h-12 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black uppercase tracking-[0.3em] text-[10px] rounded-xl flex items-center justify-center gap-3 transition-all shadow-xl group pt-1 mt-2"
                                    >
                                        Initiate Contact <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    </motion.button>
                                </form>
                            </div>
                        </motion.div>
                    </div>

                    {/* Contact Cards Grid */}
                    <div className="flex -mx-6 px-6 overflow-x-auto snap-x snap-mandatory pb-4 md:grid md:mx-0 md:px-0 md:grid-cols-3 md:overflow-visible md:snap-none gap-4 lg:gap-6 mb-12 lg:mb-20">
                        {isLoading ? (
                            [...Array(3)].map((_, i) => (
                                <div key={i} className="animate-pulse w-[85vw] max-w-[280px] md:w-auto md:max-w-none h-48 rounded-[24px] bg-slate-100 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800" />
                            ))
                        ) : (
                            contacts.map((contact) => (
                                <ContactCard
                                    key={contact.id}
                                    icon={getIcon(contact.office_name)}
                                    title={contact.office_name}
                                    content={contact.address_line}
                                    subContent={contact.description}
                                />
                            ))
                        )}
                    </div>
                </motion.div>

                {/* Hierarchy and Links Section */}
                <div className="border-t border-slate-100 dark:border-slate-800 pt-10 md:pt-20 pb-10">
                    <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-16">
                        <div className="md:col-span-2">
                            <span className="text-2xl font-black tracking-tighter text-slate-800 dark:text-white mb-6 block">
                                MYSTRIX<span className="text-indigo-600">IT.</span>
                            </span>
                            <p className="text-sm font-bold text-slate-400 dark:text-slate-400 max-w-xs leading-relaxed opacity-60">
                                Engineering the next generation of digital infrastructure through autonomous systems and decentralized logic.
                            </p>
                        </div>

                        <div>
                            <h5 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-900 dark:text-white mb-8">Navigation</h5>
                            <ul className="space-y-4">
                                {['Architecture', 'Research', 'Pricing', 'Leadership'].map((link) => (
                                    <li key={link}>
                                        <a href="#" className="text-xs font-black text-slate-400 hover:text-indigo-600 transition-colors uppercase tracking-widest">{link}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h5 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-900 dark:text-white mb-8">Social Mesh</h5>
                            <div className="flex gap-4">
                                {[
                                    { icon: Linkedin, label: 'LinkedIn' },
                                    { icon: Twitter, label: 'Twitter' },
                                    { icon: Github, label: 'GitHub' },
                                    { icon: Instagram, label: 'Instagram' }
                                ].map(({ icon: Icon, label }, idx) => (
                                    <motion.button 
                                        whileHover={{ y: -4, color: "#4F46E5", borderColor: "#4F46E5" }}
                                        key={idx} 
                                        className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 transition-all"
                                    >
                                        <Icon size={18} />
                                    </motion.button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="mt-20 flex flex-col md:flex-row justify-between items-center gap-6">
                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
                            © 2026 MYSTRIX-IT. ALL RIGHTS RESERVED.
                        </p>
                        <div className="flex gap-8">
                            <a href="#" className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-indigo-600 transition-colors">Privacy Network</a>
                            <a href="#" className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-indigo-600 transition-colors">Systems Protocol</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
