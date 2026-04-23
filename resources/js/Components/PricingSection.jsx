import React, { useState, useRef, Suspense, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import { Check, ArrowRight, Zap, Code, Shield, ChevronLeft, ChevronRight } from 'lucide-react';
import { useGetActivePlansQuery } from '../State/PriceApi';

// ─── MOTION VARIANTS ─────────────────────────────────────────────────────────

const EASE_QUARTIC = [0.22, 1, 0.36, 1];

const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.18,
            delayChildren: 0.05,
        }
    }
};

const headerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: EASE_QUARTIC }
    }
};

const toggleVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.6, ease: EASE_QUARTIC }
    }
};

const cardGridVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.1,
        }
    }
};

const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 24 },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: { duration: 0.7, ease: EASE_QUARTIC }
    }
};

const footerVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: EASE_QUARTIC }
    }
};

// ─── 3D SCENE ────────────────────────────────────────────────────────────────

const MicroScene = ({ color, hovered }) => {
    const meshRef = useRef();
    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (meshRef.current) {
            meshRef.current.rotation.x = Math.sin(t * 0.5) * 0.2;
            meshRef.current.rotation.y += 0.01;
        }
    });

    return (
        <mesh ref={meshRef}>
            <octahedronGeometry args={[0.75, 2]} />
            <MeshDistortMaterial
                color={color}
                speed={hovered ? 4 : 1.5}
                distort={hovered ? 0.3 : 0.15}
                metalness={0.9}
                roughness={0.05}
                emissive={color}
                emissiveIntensity={hovered ? 0.4 : 0.05}
            />
        </mesh>
    );
};

// ─── PRICING CARD ────────────────────────────────────────────────────────────

const PricingCard = ({ plan, isYearly, active, index, total, setRef, onSelect }) => {
    const [hovered, setHovered] = useState(false);

    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const mouseXSpring = useSpring(x, { stiffness: 200, damping: 25 });
    const mouseYSpring = useSpring(y, { stiffness: 200, damping: 25 });
    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    return (
        <motion.div
            ref={(el) => setRef(el, index)}
            variants={cardVariants}
            animate={{
                opacity: active ? 1 : 0.45,
                scale: active ? 1 : 0.87,
                y: 0,
            }}
            whileHover={active ? { scale: 1.04 } : { scale: 0.92, opacity: 0.65 }}
            transition={{ duration: 0.35, ease: EASE_QUARTIC }}
            onClick={() => !active && onSelect(index)}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => { x.set(0); y.set(0); setHovered(false); }}
            onMouseEnter={() => setHovered(true)}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
                willChange: "transform",
                cursor: active ? "default" : "pointer",
            }}
            className={`relative flex-shrink-0 w-full max-w-[380px] p-6 md:p-10 rounded-[40px] border overflow-visible
                ${active
                    ? 'border-blue-500/30 dark:border-blue-400/20 bg-white dark:bg-slate-900/60 shadow-[0_40px_100px_-20px_rgba(59,130,246,0.15)] ring-1 ring-white/20'
                    : 'border-slate-200/50 dark:border-slate-800/50 bg-slate-50/90 dark:bg-slate-900/40 md:bg-white/50 md:dark:bg-slate-900/30 grayscale-[50%] md:backdrop-blur-md'}`}
        >
            {plan.popular && (
                <div className="absolute -top-4 right-10 px-4 py-1.5 bg-blue-600 text-white text-[9px] font-black uppercase tracking-[0.2em] rounded-full shadow-xl shadow-blue-500/20 flex items-center gap-2 z-30 pointer-events-none">
                    <Zap size={10} fill="currentColor" /> Recommend
                </div>
            )}

            <div className="absolute top-6 right-6 md:top-8 md:right-8 w-28 h-28 pointer-events-none opacity-30 transition-opacity duration-300"
                style={{ opacity: hovered && active ? 0.9 : 0.3 }}>
                <Canvas camera={{ position: [0, 0, 2] }} className="w-full h-full">
                    <ambientLight intensity={1.5} />
                    <directionalLight position={[5, 5, 5]} intensity={2.5} />
                    <Suspense fallback={null}>
                        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                            <MicroScene color={plan.color} hovered={hovered && active} />
                        </Float>
                    </Suspense>
                </Canvas>
            </div>

            <div className="relative z-10">
                <div className="mb-8">
                    <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2 tracking-tight uppercase">
                        {plan.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-bold max-w-[200px] leading-relaxed">
                        {plan.description}
                    </p>
                </div>

                <div className="mb-10 min-h-[80px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={isYearly ? 'yearly' : 'monthly'}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className="flex items-baseline gap-1">
                                <span className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter">
                                    ${isYearly ? plan.yearly_price : plan.monthly_price}
                                </span>
                                <span className="text-slate-400 font-black text-sm uppercase tracking-widest">/mo</span>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                    {isYearly && (
                        <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mt-1">
                            20% saved annually
                        </p>
                    )}
                </div>

                <div className="space-y-4 mb-10">
                    {plan.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <div className="flex-shrink-0 w-4 h-4 rounded-full bg-blue-500/10 dark:bg-blue-400/10 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                <Check size={10} strokeWidth={4} />
                            </div>
                            <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                                {feature}
                            </span>
                        </div>
                    ))}
                </div>

                <button
                    aria-label={`Select ${plan.title} plan`}
                    className={`w-full py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] transition-all duration-300 flex items-center justify-center gap-3 group/btn
                        ${active
                            ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:shadow-2xl hover:translate-y-[-2px]'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-not-allowed'}`}
                >
                    Start Project <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
            </div>
        </motion.div>
    );
};

// ─── SECTION ─────────────────────────────────────────────────────────────────

export default function PricingSection() {
    const [isYearly, setIsYearly] = useState(false);
    const [activeIndex, setActiveIndex] = useState(1);
    const cardRefs = useRef([]);

    // Dynamic Data Hook
    const { data: apiResponse, isLoading } = useGetActivePlansQuery();
    const pricingPlans = apiResponse?.data || [];

    useEffect(() => {
        if (pricingPlans.length > 0 && activeIndex >= pricingPlans.length) {
            setActiveIndex(Math.floor(pricingPlans.length / 2));
        }
    }, [pricingPlans, activeIndex]);

    const scrollToIndex = (index) => {
        setActiveIndex(index);
        if (typeof window !== 'undefined' && window.innerWidth < 768) {
            cardRefs.current[index]?.scrollIntoView({
                behavior: 'smooth',
                block: 'center',
                inline: 'center'
            });
        }
    };

    return (
        <section className="relative py-16 lg:py-40 px-6 lg:px-24 bg-slate-50/50 dark:bg-slate-950 overflow-hidden border-t border-slate-200/50 dark:border-slate-900">
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute rotate-[30deg] top-[-10%] left-[-10%] w-[60%] h-[100%] bg-blue-500/[0.03] blur-[150px] rounded-full" />
                <div className="absolute rotate-[-30deg] bottom-[-10%] right-[-10%] w-[60%] h-[100%] bg-indigo-500/[0.03] blur-[150px] rounded-full" />
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02] dark:opacity-[0.05] mix-blend-overlay" />
            </div>

            <motion.div
                className="relative z-10 max-w-7xl mx-auto"
                initial="hidden"
                whileInView="visible"
                viewport={{ amount: 0.2, once: false }}
                variants={sectionVariants}
            >
                <motion.div variants={headerVariants} className="text-center mb-4">
                    <motion.div
                        variants={headerVariants}
                        className="inline-flex items-center gap-3 px-5 py-2 bg-blue-500/[0.05] border border-blue-500/10 rounded-full mb-10 shadow-sm"
                    >
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse shadow-[0_0_10px_#3b82f6]" />
                        <span className="text-[10px] font-black uppercase tracking-[0.5em] text-blue-700/80 dark:text-blue-400">
                            Enterprise Investment Tiers
                        </span>
                    </motion.div>

                    <motion.h2
                        variants={headerVariants}
                        className="text-4xl md:text-6xl lg:text-8xl font-black text-slate-900 dark:text-white mb-6 md:mb-8 tracking-[-0.04em] leading-[1.1] md:leading-[0.9]"
                    >
                        Choose Your{' '}
                        <span className="inline-block bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-500 bg-clip-text text-transparent italic pb-2 pr-4 md:pr-6">
                            Perfect Plan
                        </span>
                    </motion.h2>

                    <motion.p
                        variants={headerVariants}
                        className="text-slate-500 dark:text-slate-400 text-lg md:text-xl font-bold max-w-2xl mx-auto leading-tight opacity-60"
                    >
                        Precision engineering meets scalable architectural excellence. Select the trajectory for your digital evolution.
                    </motion.p>
                </motion.div>

                <motion.div
                    variants={toggleVariants}
                    className="flex items-center justify-center gap-6 mb-20 mt-10"
                >
                    <span className={`text-[11px] font-black uppercase tracking-[0.2em] transition-colors ${!isYearly ? 'text-blue-600' : 'text-slate-400'}`}>
                        Monthly
                    </span>
                    <button
                        role="switch"
                        aria-checked={isYearly}
                        aria-label="Toggle between monthly and yearly billing"
                        onClick={() => setIsYearly(!isYearly)}
                        className="relative w-20 h-10 bg-slate-200 dark:bg-slate-800 rounded-full p-1.5 transition-shadow hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <motion.div
                            animate={{ x: isYearly ? 40 : 0 }}
                            transition={{ duration: 0.3, ease: EASE_QUARTIC }}
                            className="w-7 h-7 bg-white dark:bg-slate-100 rounded-full shadow-md shadow-black/10"
                        />
                    </button>
                    <div className="flex items-center gap-3">
                        <span className={`text-[11px] font-black uppercase tracking-[0.2em] transition-colors ${isYearly ? 'text-blue-600' : 'text-slate-400'}`}>
                            Yearly
                        </span>
                        <div className="px-3 py-1 bg-emerald-500 text-white text-[9px] font-black uppercase tracking-widest rounded-md shadow-lg shadow-emerald-500/20">
                            -20% Tier
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    variants={cardGridVariants}
                    className="relative"
                >
                    <div className="flex flex-col md:flex-row items-center justify-center gap-16 md:gap-8 lg:gap-12 px-4">
                        {isLoading ? (
                            [...Array(3)].map((_, i) => (
                                <div key={i} className="w-full max-w-[380px] h-[500px] bg-white/5 dark:bg-slate-900/40 rounded-[40px] animate-pulse border border-white/5" />
                            ))
                        ) : pricingPlans.map((plan, index) => (
                            <PricingCard
                                key={plan.id}
                                index={index}
                                total={pricingPlans.length}
                                plan={plan}
                                isYearly={isYearly}
                                active={activeIndex === index}
                                setRef={(el, i) => (cardRefs.current[i] = el)}
                                onSelect={scrollToIndex}
                            />
                        ))}
                    </div>

                    <div className="flex md:hidden items-center justify-center gap-12 mt-20 mb-8">
                        <button
                            onClick={() => scrollToIndex(Math.max(0, activeIndex - 1))}
                            className={`p-4 rounded-full border transition-all ${activeIndex === 0 ? 'opacity-20 pointer-events-none' : 'border-slate-200 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-900'}`}
                            aria-label="Previous plan"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <div className="flex gap-2">
                            {pricingPlans.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => scrollToIndex(i)}
                                    className={`w-2 h-2 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 ${activeIndex === i ? 'w-8 bg-blue-600' : 'bg-slate-300 dark:bg-slate-700'}`}
                                    aria-label={`Go to plan ${i + 1}`}
                                />
                            ))}
                        </div>
                        <button
                            onClick={() => scrollToIndex(Math.min(pricingPlans.length - 1, activeIndex + 1))}
                            className={`p-4 rounded-full border transition-all ${activeIndex === pricingPlans.length - 1 ? 'opacity-20 pointer-events-none' : 'border-slate-200 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-900'}`}
                            aria-label="Next plan"
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </motion.div>

                <motion.div
                    variants={footerVariants}
                    className="mt-32 text-center flex flex-col items-center gap-4"
                >
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.4em]">
                        Integrated Enterprise Ecosystem
                    </p>
                    <div className="w-12 h-[1px] bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-700 to-transparent" />
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-bold">
                        Architecting the future of software with{' '}
                        <span className="text-blue-600 dark:text-blue-500">Global Standards</span>
                    </p>
                </motion.div>
            </motion.div>
        </section>
    );
}
