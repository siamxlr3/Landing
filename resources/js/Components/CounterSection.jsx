import React, { useState, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion';
import { useGetOperationalsQuery } from '../State/operationalApi';

// ─── DATA ─────────────────────────────────────────────────────────────────────
const staticStats = [
    { value: "20+", label: "Projects", color: "#3b82f6" },
    { value: "10+", label: "Products", color: "#f97316" },
    { value: "15+", label: "Experts", color: "#ec4899" },
    { value: "10+", label: "Countries", color: "#0ea5e9" },
    { value: "100+", label: "Happy Clients", color: "#3b82f6", hero: true },
    { value: "5+", label: "Years Experience", color: "#ea580c" }
];

const accentColors = ['#3b82f6', '#f97316', '#ec4899', '#0ea5e9', '#3b82f6', '#ea580c'];

// ─── MOTION VARIANTS ────────────────────────────────────────────────────────
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2, 
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.98 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1] // Premium Quartic Easing
        }
    }
};

// ─── FROSTED GLASS STAT CARD ──────────────────────────────────────────────────
const StatCard = ({ stat }) => {
    const [hovered, setHovered] = useState(false);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 200, damping: 25 });
    const mouseYSpring = useSpring(y, { stiffness: 200, damping: 25 });

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["6deg", "-6deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-6deg", "6deg"]);

    const glowX = useTransform(mouseXSpring, [-0.5, 0.5], ["0%", "100%"]);
    const glowY = useTransform(mouseYSpring, [-0.5, 0.5], ["0%", "100%"]);
    const glowBackground = useMotionTemplate`radial-gradient(250px circle at ${glowX} ${glowY}, ${stat.color}08, transparent)`;

    const handleMouseMove = useCallback((e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
    }, [x, y]);

    const isHero = stat.hero;

    return (
        <motion.div
            variants={itemVariants}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => { x.set(0); y.set(0); setHovered(false); }}
            onMouseEnter={() => setHovered(true)}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
                willChange: "transform",
            }}
            className={`relative group p-6 md:p-8 rounded-2xl flex flex-col items-center justify-center overflow-hidden cursor-pointer text-center backdrop-blur-2xl transition-all duration-500
                ${isHero
                    ? 'bg-white/60 border-2 border-blue-200/60 shadow-[0_12px_40px_-8px_rgba(59,130,246,0.15),0_4px_16px_-4px_rgba(59,130,246,0.08)] hover:-translate-y-1'
                    : 'bg-white/40 border border-white/80 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] hover:shadow-[0_12px_40px_0_rgba(31,38,135,0.1)] hover:-translate-y-0.5'
                }`}
        >
            {/* Mouse-following glow */}
            <motion.div
                className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                style={{ background: glowBackground }}
            />

            {/* Hero "halo" effect */}
            {isHero && (
                <div className="absolute -inset-[1px] rounded-2xl pointer-events-none">
                    <div className="absolute inset-0 rounded-2xl border-2 border-blue-300/20 animate-[pulse_4s_ease-in-out_infinite]" />
                </div>
            )}

            {/* Stat Value — monospaced engineering font */}
            <div style={{ transform: "translateZ(20px)" }} className="text-center relative z-10">
                <h3
                    className={`text-3xl md:text-4xl font-bold mb-2 tracking-tight ${
                        isHero ? 'text-blue-600' : 'text-slate-800'
                    }`}
                    style={{ fontFamily: "'Roboto Mono', 'JetBrains Mono', monospace" }}
                >
                    {stat.value}
                </h3>
                <p className="text-slate-400 text-[9px] font-bold uppercase tracking-[0.25em] whitespace-nowrap">
                    {stat.label}
                </p>
            </div>

            {/* Border glow on hover */}
            <div
                className={`absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-500 ${
                    hovered ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                    boxShadow: `inset 0 0 0 1px ${stat.color}18, 0 0 25px -8px ${stat.color}15`,
                }}
            />
        </motion.div>
    );
};

// ─── MAIN EXPORT ──────────────────────────────────────────────────────────────
export default function CounterSection() {
    const { data, isLoading } = useGetOperationalsQuery({ perPage: 1, status: 'active' });
    
    // Extract the featured operational node (the first one)
    const featuredNode = data?.data?.[0];
    
    // Dynamic mapping for Hero Content
    const heroTitle = featuredNode?.title || "Metrics Matter.";
    const heroDescription = featuredNode?.description || "Propelling enterprise growth through precision engineering and scalable digital ecosystems.";

    // Map the items of the featured node to the stats format
    const dynamicStats = featuredNode?.items?.length > 0
        ? featuredNode.items.map((item, index) => ({
            value: `${item.quantity}+`,
            label: item.name,
            color: accentColors[index % accentColors.length],
            hero: index === (featuredNode.items.length >= 6 ? 4 : featuredNode.items.length - 1)
        }))
        : staticStats;

    const displayStats = isLoading ? staticStats : dynamicStats;

    return (
        <section className="relative py-32 px-8 lg:px-24 bg-[#F8FAFC] overflow-hidden border-y border-slate-100">
            {/* Flat Grid Backdrop */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div 
                    className="absolute inset-0 opacity-[0.03]" 
                    style={{
                        backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`,
                        backgroundSize: '40px 40px'
                    }}
                />
            </div>

            {/* Subtle dot-grid texture overlay */}
            <div
                className="absolute inset-0 z-[1] pointer-events-none opacity-[0.4]"
                style={{
                    backgroundImage: `radial-gradient(circle, #cbd5e1 0.5px, transparent 0.5px)`,
                    backgroundSize: '24px 24px',
                }}
            />

            {/* Ambient light orbs (very subtle in light mode) */}
            <div className="absolute inset-0 z-[1] pointer-events-none">
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-100/30 blur-[180px] rounded-full" />
                <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-indigo-100/20 blur-[150px] rounded-full" />
            </div>

            {/* Orchestrated Content Wrapper */}
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ amount: 0.15, once: false }}
                variants={containerVariants}
                className="relative z-10 max-w-7xl mx-auto"
            >
                {/* Header */}
                <div className="text-center mb-20">
                    <motion.div
                        variants={itemVariants}
                        className="inline-flex items-center gap-2.5 px-5 py-2 bg-blue-50 border border-blue-100 rounded-full mb-10 shadow-sm"
                    >
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse shadow-[0_0_6px_#3b82f6]" />
                        <span
                            className="text-[9px] font-bold uppercase tracking-[0.5em] text-blue-600"
                            style={{ fontFamily: "'Roboto Mono', monospace" }}
                        >
                            {isLoading ? 'Decrypting Metrics...' : 'Operational Intelligence Live'}
                        </span>
                    </motion.div>

                    <motion.h2
                        variants={itemVariants}
                        className="text-5xl md:text-7xl font-extrabold text-slate-800 mb-8 tracking-tighter leading-[1.05]"
                    >
                        {heroTitle.split(' ').map((word, i, arr) => (
                            <React.Fragment key={i}>
                                {i === arr.length - 1 ? (
                                    <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
                                        {word}
                                    </span>
                                ) : (
                                    word + ' '
                                )}
                            </React.Fragment>
                        ))}
                    </motion.h2>

                    <motion.p
                        variants={itemVariants}
                        className="text-slate-400 text-base md:text-lg font-medium max-w-2xl mx-auto leading-relaxed mb-14 tracking-wide"
                    >
                        {heroDescription}
                    </motion.p>

                    <motion.div
                        variants={itemVariants}
                        className="flex flex-wrap items-center justify-center gap-4"
                    >
                        <button
                            className="px-8 py-3.5 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-[0.3em] rounded-full shadow-[0_4px_20px_-4px_rgba(59,130,246,0.4)] hover:-translate-y-0.5 hover:shadow-[0_8px_30px_-4px_rgba(59,130,246,0.5)] transition-all duration-300"
                            style={{ fontFamily: "'Roboto Mono', monospace" }}
                        >
                            Get Started
                        </button>
                        <button
                            className="px-8 py-3.5 bg-white border border-slate-200 text-slate-500 text-[10px] font-bold uppercase tracking-[0.3em] rounded-full shadow-sm hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-700 hover:shadow-md transition-all duration-300"
                            style={{ fontFamily: "'Roboto Mono', monospace" }}
                        >
                            View Case Studies
                        </button>
                    </motion.div>
                </div>

                {/* Stats Grid */}
                <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-4 md:gap-5 px-2 md:px-0">
                    {displayStats.map((stat, index) => (
                        <div key={index} className="w-[calc(50%-1rem)] md:w-[calc(33.33%-1.25rem)] xl:w-[calc(16.66%-1.25rem)] min-w-[160px]">
                            <StatCard stat={stat} />
                        </div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
