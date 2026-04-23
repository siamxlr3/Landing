import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useGetProjectsQuery } from '../State/ProjectApi';

// ─── MOTION VARIANTS ────────────────────────────────────────────────────────
const diagonalVariants = {
    container: {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.1,
            }
        }
    },
    diagonalLeft: {
        hidden: { opacity: 0, x: -80, y: 40 },
        visible: {
            opacity: 1,
            x: 0,
            y: 0,
            transition: {
                duration: 0.75,
                ease: [0.22, 1, 0.36, 1]
            }
        }
    },
    diagonalRight: {
        hidden: { opacity: 0, x: 80, y: -40 },
        visible: {
            opacity: 1,
            x: 0,
            y: 0,
            transition: {
                duration: 0.75,
                ease: [0.22, 1, 0.36, 1]
            }
        }
    },
    scaleIn: {
        hidden: { opacity: 0, scale: 0.94 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                duration: 0.6,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1]
            }
        }
    }
};

export default function ProjectsSection() {
    const { data: apiResponse, isLoading } = useGetProjectsQuery({ perPage: 10 });
    const [activeIndex, setActiveIndex] = useState(0);

    const projects = apiResponse?.data || [];
    const project = projects[activeIndex];

    if (isLoading) {
        return (
            <div className="h-screen bg-white dark:bg-slate-950 flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">Sequencing Archive...</span>
                </div>
            </div>
        );
    }

    if (projects.length === 0) {
        return (
            <div className="py-32 bg-white dark:bg-slate-950 flex items-center justify-center border-t border-slate-100 dark:border-slate-900">
                <div className="text-center">
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 mb-4">Research Portfolio</p>
                    <p className="text-slate-300 dark:text-slate-600 font-bold text-lg">No projects have been added yet.</p>
                    <p className="text-slate-400 dark:text-slate-700 font-medium text-sm mt-2">Add projects from the CMS Dashboard to display them here.</p>
                </div>
            </div>
        );
    }

    return (
        <section className="relative min-h-[100dvh] lg:h-screen lg:max-h-[1080px] bg-white dark:bg-slate-950 flex flex-col justify-center overflow-hidden py-16 md:py-12 lg:py-6">
            {/* Cinematic Background Elements */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-0 left-0 w-1/2 h-full bg-slate-50 dark:bg-slate-900/30 transform skew-x-12 -translate-x-1/4" />

                {/* Massive Background Motif */}
                <motion.div 
                    initial={{ opacity: 0, x: -20, rotate: -2 }}
                    whileInView={{ opacity: 0.03, x: 0, rotate: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none"
                >
                    <span className="text-[clamp(15rem,35vw,40rem)] font-black leading-none uppercase tracking-tighter">PROJECTS</span>
                </motion.div>

                <div className="absolute bottom-[10%] left-[5%] w-[400px] h-[400px] bg-indigo-500/[0.03] blur-[150px] rounded-full" />
            </div>

            <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ amount: 0.3, once: false }}
                variants={diagonalVariants.container}
                className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 lg:px-24 w-full"
            >
                <div className="flex flex-col mb-2 md:mb-4">
                    <motion.div
                        variants={diagonalVariants.diagonalLeft}
                        className="inline-block px-3 py-1 bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-[9px] font-black uppercase tracking-[0.4em] rounded-full mb-4 shadow-xl w-fit"
                    >
                        Research Portfolio
                    </motion.div>

                    <motion.h2 variants={diagonalVariants.diagonalLeft} className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-[-0.05em] leading-[0.85] uppercase">
                        Lab <br /> <span className="text-indigo-600 dark:text-indigo-400 italic">Archive.</span>
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-2 md:gap-4 lg:gap-8 items-center flex-1">
                    {/* Editorial Content Section */}
                    <motion.div variants={diagonalVariants.diagonalLeft} className="lg:col-span-6 relative min-h-[420px] md:min-h-[300px] lg:min-h-[300px] flex flex-col justify-center">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeIndex}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                                className="w-full"
                            >
                                <div className="flex items-center gap-2 md:gap-4 mb-3 md:mb-4">
                                    <span className="text-3xl md:text-4xl font-black text-indigo-600/20 dark:text-indigo-400/20 tracking-tighter">
                                        {(activeIndex + 1).toString().padStart(2, '0')}
                                    </span>
                                    <div className="h-[2px] w-8 md:w-12 bg-indigo-600 dark:bg-indigo-400" />
                                    <span className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-[0.3em]">{project.name}</span>
                                </div>

                                <h3 className="text-xl md:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white mb-3 md:mb-4 tracking-tighter leading-none">
                                    {project.title.split(' ').map((word, i) => (
                                        <span key={i} className={i === 0 ? "block" : "text-indigo-600 dark:text-indigo-400"}>
                                            {word}{' '}
                                        </span>
                                    ))}
                                </h3>

                                <div className="max-w-lg">
                                    <p className="text-xs md:text-sm lg:text-base font-bold text-slate-500 dark:text-slate-400 mb-4 md:mb-6 leading-tight">
                                        "{project.description}"
                                    </p>

                                    <div className="grid grid-cols-2 gap-4 lg:gap-6 border-t border-slate-100 dark:border-slate-800 pt-4 lg:pt-6">
                                        <div className="flex flex-col">
                                            <span className="text-[8px] lg:text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] mb-1">Efficiency</span>
                                            <span className="text-sm lg:text-base font-black text-slate-900 dark:text-white tracking-tight">{project.efficiency}% Accuracy</span>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[8px] lg:text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] mb-1">Objective</span>
                                            <span className="text-[9px] lg:text-[11px] font-bold text-slate-600 dark:text-slate-400 leading-tight">{project.objective}</span>
                                        </div>
                                    </div>

                                    <button className="mt-4 lg:mt-6 group flex items-center gap-2 lg:gap-4 px-4 py-1.5 lg:px-5 lg:py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full shadow-2xl hover:scale-105 transition-all">
                                        <span className="text-[8px] lg:text-[9px] font-black uppercase tracking-[0.3em]">Examine Case</span>
                                        <div className="w-5 h-5 lg:w-6 lg:h-6 rounded-full bg-white/10 dark:bg-black/5 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                                            <ArrowUpRight size={10} />
                                        </div>
                                    </button>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </motion.div>

                    {/* Dramatic Visual Section */}
                    <motion.div variants={diagonalVariants.diagonalRight} className="md:col-span-2 lg:col-span-6 relative">
                        <div className="relative aspect-video md:aspect-square lg:aspect-[4/5] max-h-[25vh] md:max-h-[35vh] lg:max-h-[40vh] overflow-hidden rounded-[20px] md:rounded-[30px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] dark:shadow-indigo-500/10 border border-slate-200/50 dark:border-slate-800/50">
                            <AnimatePresence mode="wait">
                                <motion.img
                                    key={activeIndex}
                                    src={project.image}
                                    alt={project.title}
                                    initial={{ opacity: 0, scale: 1.1 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                            </AnimatePresence>
                            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900/20 via-transparent to-white/10 pointer-events-none" />
                        </div>

                        {/* Interactive Project Indicator */}
                        <div className="absolute -bottom-4 left-4 w-12 h-12 md:w-16 md:h-16 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-full shadow-2xl flex items-center justify-center">
                            <div className="relative w-24 h-24">
                                <svg className="w-full h-full" viewBox="0 0 100 100">
                                    <circle className="text-slate-100 dark:text-slate-800" strokeWidth="3" stroke="currentColor" fill="transparent" r="40" cx="50" cy="50" />
                                    <motion.circle
                                        className="text-indigo-600"
                                        strokeWidth="2"
                                        strokeDasharray="251.2"
                                        animate={{ strokeDashoffset: 251.2 - (251.2 * (activeIndex + 1) / projects.length) }}
                                        stroke="currentColor"
                                        fill="transparent"
                                        r="40" cx="50" cy="50"
                                        strokeLinecap="round"
                                        transform="rotate(-90 50 50)"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-sm md:text-base font-black text-slate-900 dark:text-white tracking-tighter">{activeIndex + 1}/{projects.length}</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Index Thumbnail Navigation */}
                <motion.div variants={diagonalVariants.scaleIn} className="mt-6 md:mt-8 flex flex-wrap lg:flex-nowrap items-center gap-4 lg:gap-8 border-t border-slate-100 dark:border-slate-800 pt-4 md:pt-6">
                    <span className="text-[10px] font-black uppercase tracking-[0.6em] text-slate-400 mr-8 hidden lg:block">Select Archive</span>

                    <div className="flex flex-wrap gap-4 md:gap-8 items-center justify-center w-full md:w-auto">
                        {projects.map((p, idx) => (
                            <button
                                key={idx}
                                onClick={() => setActiveIndex(idx)}
                                className="group flex items-center gap-4 md:gap-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-xl"
                            >
                                <div className={`relative w-16 h-12 md:w-20 md:h-14 rounded-xl overflow-hidden border-2 transition-all duration-500
                                    ${activeIndex === idx
                                        ? 'border-indigo-600 scale-105 shadow-xl shadow-indigo-500/10'
                                        : 'border-transparent opacity-30 grayscale hover:opacity-100 hover:grayscale-0'}`}
                                >
                                    <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex flex-col text-left">
                                    <span className={`text-[8px] font-black uppercase tracking-widest transition-colors ${activeIndex === idx ? 'text-indigo-600' : 'text-slate-400'}`}>{(idx + 1).toString().padStart(2, '0')}</span>
                                    <span className={`text-[9px] md:text-[10px] font-bold uppercase tracking-tight transition-colors ${activeIndex === idx ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>{p.title}</span>
                                </div>
                            </button>
                        ))}
                    </div>

                    <div className="hidden lg:flex items-center gap-12 ml-auto">
                        <div className="flex flex-col text-right">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Archived innovations</span>
                            <span className="text-2xl font-black text-slate-900 dark:text-white italic tracking-tighter underline decoration-indigo-500 decoration-4">
                                {apiResponse?.meta?.total || projects.length}+ Projects.
                            </span>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
}
