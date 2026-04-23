import React, { useRef, useMemo } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useInView } from 'framer-motion';
import { useGetClientsQuery } from '../State/ClientApi';

const marqueeVariants = {
    animate: (direction) => ({
        x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"],
        transition: {
            x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 45,
                ease: "linear",
            },
        },
    }),
};

const headerVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1.0] }
    }
};

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.05, delayChildren: 0.2 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1.0] }
    }
};

const ClientCard = ({ client, isVisible }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
    const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

    const floatDuration = useMemo(() => 3 + Math.random() * 2, []);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    return (
        <motion.div
            variants={itemVariants}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => { x.set(0); y.set(0); }}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="flex-shrink-0 w-48 h-24 mx-4 flex items-center justify-center rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 group transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10"
        >
            <motion.div
                animate={isVisible ? { y: [0, -8, 0] } : { y: 0 }}
                transition={{
                    duration: floatDuration,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.8
                }}
                className="relative w-full h-full flex items-center justify-center p-6 transition-all duration-500 group-hover:scale-110"
                style={{ transform: "translateZ(30px)" }}
            >
                {client.image ? (
                    <img
                        src={client.image}
                        alt={client.name}
                        className="max-w-full max-h-full object-contain filter grayscale dark:invert opacity-20 group-hover:grayscale-0 dark:group-hover:invert-0 group-hover:opacity-100 transition-all duration-500"
                    />
                ) : (
                    <span className="text-sm font-black text-slate-400 group-hover:text-slate-800 dark:group-hover:text-white transition-colors tracking-tight">
                        {client.name}
                    </span>
                )}
            </motion.div>
        </motion.div>
    );
};

const MarqueeRow = ({ direction = "left", items, isVisible }) => {
    // Duplicate items multiple times to ensure a massive seamless loop without gaps
    const tiledItems = useMemo(() => {
        if (!items || items.length === 0) return [];
        let result = [];
        for (let i = 0; i < 12; i++) {
            result = result.concat(items);
        }
        return result;
    }, [items]);

    return (
        <div className="flex overflow-hidden py-8">
            <motion.div
                className="flex w-max"
                variants={marqueeVariants}
                animate="animate"
                custom={direction}
            >
                {tiledItems.map((client, index) => (
                    <ClientCard key={`${client.id}-${index}`} client={client} isVisible={isVisible} />
                ))}
            </motion.div>
        </div>
    );
};

export default function ClientsSection() {
    const sectionRef = useRef(null);
    const inView = useInView(sectionRef, { amount: 0.3, once: false });

    const { data: apiResponse, isLoading } = useGetClientsQuery({ perPage: 50 });
    const clients = apiResponse?.data || [];

    // Split into two rows for the dual marquee
    const half = Math.ceil(clients.length / 2);
    const rowA = clients.slice(0, half);
    const rowB = clients.slice(half);

    // Show loading skeleton marquee
    const skeletonItems = [...Array(8)].map((_, i) => ({ id: `sk-${i}`, name: '', image: null }));

    return (
        <section
            ref={sectionRef}
            className="relative py-32 bg-white dark:bg-slate-950 overflow-hidden border-t border-slate-100 dark:border-slate-900"
        >
            {/* Background elements */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[300px] bg-indigo-500/[0.01] blur-[120px] rounded-full" />
            </div>

            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ amount: 0.3, once: false }}
                variants={containerVariants}
                className="relative z-10 w-full"
            >
                <div className="max-w-7xl mx-auto px-8 lg:px-24 mb-16 text-center">
                    <motion.div variants={headerVariants}>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-800 dark:text-white mb-4 tracking-tighter">
                            Our <span className="text-blue-600 dark:text-blue-400">Honorable Clients</span>
                        </h2>
                        <p className="text-slate-400 dark:text-slate-400 font-bold text-lg max-w-2xl mx-auto leading-tight opacity-80">
                            Trusted by industry leaders worldwide to architect the next generation of digital infrastructure.
                        </p>
                    </motion.div>
                </div>

                <div className="relative w-full max-w-7xl mx-auto overflow-hidden rounded-3xl">
                    {/* Fade edges */}
                    <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white dark:from-slate-950 to-transparent z-20 pointer-events-none" />
                    <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white dark:from-slate-950 to-transparent z-20 pointer-events-none" />

                    {isLoading ? (
                        <>
                            <MarqueeRow items={skeletonItems} direction="left" isVisible={false} />
                            <MarqueeRow items={skeletonItems} direction="right" isVisible={false} />
                        </>
                    ) : clients.length > 0 ? (
                        <>
                            <MarqueeRow items={rowA.length > 0 ? rowA : clients} direction="left" isVisible={inView} />
                            <MarqueeRow items={rowB.length > 0 ? rowB : clients} direction="right" isVisible={inView} />
                        </>
                    ) : null}
                </div>

                {/* Sub-footer text */}
                <div className="mt-16 text-center">
                    <motion.div
                        variants={itemVariants}
                        className="inline-flex items-center gap-4 px-6 py-2 border border-slate-100 dark:border-slate-800 rounded-full"
                    >
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300">
                            Global Network Partnerships
                            {apiResponse?.meta?.total ? ` · ${apiResponse.meta.total} Partners` : ''}
                        </span>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
}
