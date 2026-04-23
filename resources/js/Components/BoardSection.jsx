import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Linkedin, Twitter, Plus, ArrowRight } from 'lucide-react';
import { useGetBoardsQuery } from '../State/BoardApi';

// ─── MOTION VARIANTS ────────────────────────────────────────────────────────
const cinematicVariants = {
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
    cinematicImage: {
        hidden: { opacity: 0, scale: 0.9 },
        visible: {
            opacity: 1,
            scale: [0.9, 1.05, 1],
            transition: {
                duration: 0.9,
                times: [0, 0.6, 1.0],
                ease: ["easeOut", "easeInOut"]
            }
        }
    },
    slideRightNarrative: {
        hidden: { opacity: 0, x: 60 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1]
            }
        }
    },
    fadeUpAction: {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                delay: 0.3,
                ease: "easeOut"
            }
        }
    },
    narrativeWrapper: {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
                staggerChildren: 0.08,
                delayChildren: 0.1
            }
        },
        exit: {
            opacity: 0,
            y: -30,
            transition: {
                duration: 0.4,
                ease: [0.16, 1, 0.3, 1]
            }
        }
    }
};

export default function BoardSection() {
    const { data: apiResponse, isLoading } = useGetBoardsQuery({ perPage: 10 });
    const [activeIndex, setActiveIndex] = useState(0);

    const members = apiResponse?.data || [];
    const member = members[activeIndex];

    if (isLoading) {
        return (
            <div className="h-screen bg-white dark:bg-slate-950 flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">Synchronizing Leadership...</span>
                </div>
            </div>
        );
    }

    if (members.length === 0) {
        return (
            <div className="py-32 bg-white dark:bg-slate-950 flex items-center justify-center border-t border-slate-100 dark:border-slate-900">
                <div className="text-center">
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 mb-4">Executive Board</p>
                    <p className="text-slate-300 dark:text-slate-600 font-bold text-lg">No board members have been added yet.</p>
                    <p className="text-slate-400 dark:text-slate-700 font-medium text-sm mt-2">Add executives from the CMS Dashboard to display them here.</p>
                </div>
            </div>
        );
    }

    return (
        <section className="relative h-[100dvh] md:h-screen lg:max-h-[1080px] bg-white dark:bg-slate-950 flex flex-col justify-center overflow-hidden py-4 md:py-8">
            {/* Cinematic Background Elements */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50 dark:bg-slate-900/40 transform -skew-x-12 translate-x-1/4" />
                <div className="absolute top-[20%] left-[-10%] w-[300px] lg:w-[500px] h-[300px] lg:h-[500px] bg-indigo-500/[0.03] blur-[150px] rounded-full" />

                {/* Dynamic Spotlight Reveal Background Text */}
                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 0.04, x: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="absolute bottom-10 right-10 flex flex-col items-end pointer-events-none"
                >
                    <span className="text-[clamp(6rem,15vw,20rem)] font-black leading-none uppercase tracking-tighter">Directors</span>
                    <span className="text-[clamp(4rem,10vw,15rem)] font-black leading-none uppercase tracking-tighter italic">Leadership</span>
                </motion.div>
            </div>

            <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ amount: 0.3, once: false }}
                variants={cinematicVariants.container}
                className="relative z-10 max-w-7xl mx-auto px-6 lg:px-24 w-full"
            >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-24 items-center">

                    {/* Portrait Section (Cinematic Focus) */}
                    <motion.div variants={cinematicVariants.cinematicImage} className="md:col-span-2 lg:col-span-5 relative order-1 max-w-[200px] md:max-w-none mx-auto">
                        <div className="relative aspect-[4/5] max-h-[30vh] lg:max-h-[45vh] overflow-hidden rounded-[20px] lg:rounded-[30px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.2)] dark:shadow-indigo-500/10 border border-slate-200/50 dark:border-slate-800/50">
                            <AnimatePresence mode="wait">
                                <motion.img
                                    key={activeIndex}
                                    src={member.image}
                                    alt={member.name}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                    className="w-full h-full object-cover"
                                />
                            </AnimatePresence>
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                        </div>

                        {/* Interactive Social Float */}
                        <motion.div
                            variants={cinematicVariants.fadeUpAction}
                            className="absolute bottom-2 right-2 lg:-bottom-6 lg:-right-4 flex flex-col gap-2 md:gap-3 p-2 md:p-3 bg-white dark:bg-slate-900 rounded-xl md:rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800"
                        >
                            <button className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-all">
                                <Linkedin size={14} />
                            </button>
                            <button className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl flex items-center justify-center text-slate-400 hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-all">
                                <Twitter size={14} />
                            </button>
                        </motion.div>
                    </motion.div>

                    {/* Editorial Content Section */}
                    <div className="md:col-span-2 lg:col-span-7 order-1 lg:order-2">
                        <motion.div
                            variants={cinematicVariants.slideRightNarrative}
                            className="inline-block px-3 py-1 bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-[9px] font-black uppercase tracking-[0.4em] rounded-full mb-4 lg:mb-6 shadow-xl"
                        >
                            Executive Board
                        </motion.div>

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeIndex}
                                variants={cinematicVariants.narrativeWrapper}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                            >
                                <motion.h3 variants={cinematicVariants.slideRightNarrative} className="text-xl md:text-2xl lg:text-3xl font-black text-indigo-600 dark:text-indigo-400 mb-1 tracking-tighter uppercase italic">{member.designation}</motion.h3>
                                <motion.h2 variants={cinematicVariants.slideRightNarrative} className="text-4xl md:text-5xl lg:text-7xl font-black text-slate-900 dark:text-white mb-4 md:mb-6 tracking-[-0.05em] leading-[0.8] lg:leading-[0.8]">
                                    {member.name.split(' ')[0]} <br />
                                    <span className="opacity-40">{member.name.split(' ')[1]}</span>
                                </motion.h2>

                                <motion.div variants={cinematicVariants.slideRightNarrative} className="max-w-xl">
                                    <p className="text-sm md:text-base lg:text-lg font-bold text-slate-500 dark:text-slate-400 mb-4 md:mb-6 leading-tight">
                                        "{member.description}"
                                    </p>

                                    <div className="flex items-center gap-8 border-t border-slate-100 dark:border-slate-800 pt-6">
                                        <div className="flex flex-col">
                                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] mb-1 text-glow">Primary Focus</span>
                                            <span className="text-sm font-black text-slate-900 dark:text-white tracking-tight">{member.primary_focus}</span>
                                        </div>
                                        <button className="group flex items-center justify-center w-10 h-10 rounded-full bg-indigo-600 text-white shadow-xl shadow-indigo-600/20 hover:scale-110 transition-transform">
                                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </motion.div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>

                {/* Thumbnail Navigation Row */}
                <motion.div variants={cinematicVariants.fadeUpAction} className="mt-6 md:mt-8 flex flex-wrap lg:flex-nowrap items-center gap-4 justify-center lg:justify-start border-t border-slate-100 dark:border-slate-800 pt-4 md:pt-6">
                    <span className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 mr-8 hidden lg:block">The Visionaries</span>

                    {members.map((m, idx) => (
                        <button
                            key={idx}
                            onClick={() => setActiveIndex(idx)}
                            className="group relative focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded-2xl"
                            aria-current={activeIndex === idx ? 'true' : 'false'}
                        >
                            <div className={`w-12 h-12 lg:w-16 lg:h-16 rounded-2xl overflow-hidden border-2 transition-all duration-500 
                                ${activeIndex === idx
                                    ? 'border-indigo-600 scale-110 shadow-2xl shadow-indigo-500/20'
                                    : 'border-transparent opacity-40 grayscale hover:opacity-100 hover:grayscale-0'}`}
                            >
                                <img src={m.image} alt={m.name} className="w-full h-full object-cover" />
                            </div>

                            {/* Mini Label Reveal */}
                            <div className={`absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-black uppercase tracking-widest transition-all duration-300
                                ${activeIndex === idx ? 'opacity-100 translate-y-0 text-indigo-600' : 'opacity-0 translate-y-2 text-slate-400'}`}
                            >
                                {m.name.split(' ')[0]}
                            </div>
                        </button>
                    ))}

                    <div className="hidden lg:flex items-center gap-4 ml-auto border-l border-slate-100 dark:border-slate-800 pl-8">
                        <div className="flex flex-col text-right">
                            <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Total Experts</span>
                            <span className="text-xl font-black text-slate-900 dark:text-white" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                                {apiResponse?.meta?.total || members.length} Visionaries.
                            </span>
                        </div>
                        <div className="w-10 h-10 rounded-2xl bg-slate-900 dark:bg-white flex items-center justify-center text-white dark:text-slate-950">
                            <Plus size={16} />
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
}
