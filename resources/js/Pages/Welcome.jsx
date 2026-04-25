import React, { useEffect, useRef, Suspense, lazy } from 'react';
import { Head, Link } from '@inertiajs/react';
import { ThemeProvider } from '../Components/ThemeProvider';
import MainLayout from '../Layouts/MainLayout';

const CounterSection = lazy(() => import('@/Components/CounterSection'));
const PricingSection = lazy(() => import('@/Components/PricingSection'));
const ProjectsSection = lazy(() => import('@/Components/ProjectsSection'));
const ClientsSection = lazy(() => import('@/Components/ClientsSection'));
const BoardSection = lazy(() => import('@/Components/BoardSection'));
const Footer = lazy(() => import('@/Components/Footer'));

import { motion, useInView } from 'framer-motion';
import { 
    staggerContainer, 
    revealLeft, 
    revealRight, 
    revealUp, 
    revealDown, 
    revealScale 
} from '@/Utils/motionVariants';
import { 
    CheckCircle2, Shield, Zap, Globe, Cpu, Server, Layout, 
    Smartphone, Cloud, ArrowRight, GraduationCap, Database 
} from 'lucide-react';

import { useGetActiveAboutQuery } from '../State/AboutApi';
import { useGetActiveServicesQuery } from '../State/ServiceApi';
import AiChatBot from '../Components/AiChatBot';

const CountUp = ({ end, duration = 1500, suffix = "+" }) => {
    const [count, setCount] = React.useState(0);
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });

    useEffect(() => {
        if (inView) {
            let start = 0;
            const step = end / (duration / 16);
            const timer = setInterval(() => {
                start += step;
                if (start >= end) {
                    setCount(end);
                    clearInterval(timer);
                } else {
                    setCount(Math.floor(start));
                }
            }, 16);
            return () => clearInterval(timer);
        }
    }, [inView, end, duration]);

    return <span ref={ref}>{count}{suffix}</span>;
};

// Icon Mapping for Services
const ServiceIcon = ({ name, ...props }) => {
    const icons = {
        Shield, Zap, Globe, Layout, Cpu, Server, Smartphone, Cloud, GraduationCap, Database
    };
    const Icon = icons[name] || Globe;
    return <Icon {...props} />;
};

export default function Welcome({ auth, laravelVersion, phpVersion }) {
    const featureRef = useRef();
    const serviceRef = useRef();
    const [isMobile, setIsMobile] = React.useState(false);

    // Dynamic Data Hooks
    const { data: aboutResponse, isLoading: loadingAbout } = useGetActiveAboutQuery();
    const { data: servicesResponse, isLoading: loadingServices } = useGetActiveServicesQuery();

    const aboutData = aboutResponse?.data;
    const services = servicesResponse?.data || [];

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    return (
        <ThemeProvider>
            <Head title="Enterprise Software Solutions | Mystrix IT" />

            <MainLayout>
                {/* Official Hero Section */}
                <section className="relative min-h-[100dvh] md:h-[90vh] md:min-h-[700px] flex items-center px-6 md:px-8 lg:px-24 overflow-hidden border-b border-slate-200 dark:border-slate-800 py-12 md:py-0">
                    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                        <div className="absolute top-1/4 right-0 w-[800px] h-[800px] bg-blue-50/50 dark:bg-blue-900/10 blur-[120px] rounded-full translate-x-1/2" />
                        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-50/30 dark:bg-indigo-900/5 blur-[100px] rounded-full -translate-x-1/2" />
                    </div>

                    <div className="relative z-5 max-w-4xl w-full">
                        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="flex items-center gap-3 mb-6 md:mb-8">
                            <div className="w-8 md:w-12 h-[1px] bg-blue-700"></div>
                            <span className="text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-blue-700 dark:text-blue-400">
                                Global Enterprise Standard
                            </span>
                        </motion.div>

                        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="text-4xl sm:text-5xl md:text-7xl font-light text-slate-900 dark:text-white leading-[1.1] mb-8 md:mb-10 tracking-tight">
                            {loadingAbout ? (
                                <>Engineering the next generation of <br />
                                <span className="font-extrabold text-slate-900 dark:text-white">Business Intelligence.</span></>
                            ) : (
                                <>
                                    {(aboutData?.title?.split('. ')[0]) || 'Engineering the next generation of'} <br />
                                    <span className="font-extrabold text-slate-900 dark:text-white">
                                        {(aboutData?.title?.split('. ')[1]) || 'Business Intelligence.'}
                                    </span>
                                </>
                            )}
                        </motion.h1>

                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.4 }} className="text-base md:text-xl text-slate-500 dark:text-slate-400 mb-10 md:mb-14 max-w-xl leading-relaxed font-medium">
                            {loadingAbout
                                ? 'Mystrix IT provides scalable software ecosystems, advanced IoT connectivity, and robust ERP solutions for the modern enterprise.'
                                : (aboutData?.description || 'Mystrix IT provides scalable software ecosystems, advanced IoT connectivity, and robust ERP solutions for the modern enterprise.')
                            }
                        </motion.p>

                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }} className="flex flex-wrap gap-4 md:gap-6">
                            <button className="px-8 md:px-10 py-5 bg-[#0f172a] dark:bg-blue-700 text-white font-bold text-xs uppercase tracking-[0.2em] hover:bg-slate-800 dark:hover:bg-blue-600 transition-all rounded-2xl shadow-xl">
                                Request Proposal
                            </button>
                            <button className="px-8 md:px-10 py-5 bg-white dark:bg-transparent border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold text-xs uppercase tracking-[0.2em] hover:bg-slate-50 dark:hover:bg-slate-800 transition-all rounded-2xl">
                                Core Expertise
                            </button>
                        </motion.div>
                    </div>
                </section>

                <Suspense fallback={null}>
                    <CounterSection />
                </Suspense>

                {/* Professional Value Section (Scalable Architecture) */}
                <motion.section 
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ amount: 0.2, once: false }}
                    variants={staggerContainer(0.2, 0.1)}
                    className="py-16 md:py-32 px-8 lg:px-24 bg-white dark:bg-slate-950"
                >
                    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 md:gap-24 items-center">
                        <motion.div variants={revealLeft} className="lg:w-1/2">
                            {loadingAbout ? (
                                <div className="space-y-6 animate-pulse">
                                    <div className="h-10 bg-slate-100 dark:bg-slate-900 rounded-xl w-3/4" />
                                    <div className="space-y-3">
                                        <div className="h-4 bg-slate-100 dark:bg-slate-900 rounded w-full" />
                                        <div className="h-4 bg-slate-100 dark:bg-slate-900 rounded w-5/6" />
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <h2 className="text-3xl md:text-5xl font-bold mb-10 text-slate-900 dark:text-white leading-tight">
                                        {aboutData?.title?.split('. ')[0] || aboutData?.title}. <br />
                                        <span className="text-blue-600 underline decoration-blue-400 decoration-4 md:decoration-8 underline-offset-8">
                                            {aboutData?.title?.split('. ')[1] || ''}
                                        </span>
                                    </h2>
                                    <p className="text-slate-500 dark:text-slate-400 mb-10 leading-relaxed text-base font-medium">
                                        {aboutData?.description}
                                    </p>
                                    <div className="grid grid-cols-2 gap-8">
                                        {(aboutData?.features || ['Security First', '99.9% Uptime', 'Global Support', 'Tailored UX']).map((feature, i) => (
                                            <motion.div key={i} variants={revealUp} className="flex items-center gap-4 group">
                                                <div className="w-10 h-10 flex items-center justify-center bg-slate-50 dark:bg-slate-900 rounded-lg group-hover:bg-blue-50 dark:group-hover:bg-blue-900/30 transition-colors shrink-0">
                                                    <ServiceIcon name={['Shield', 'Zap', 'Globe', 'Layout'][i % 4]} size={20} className="text-blue-600 dark:text-blue-400" />
                                                </div>
                                                <span className="text-[12px] font-black uppercase tracking-widest text-slate-700 dark:text-slate-300">{feature}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </>
                            )}
                        </motion.div>
                        
                        <motion.div variants={revealRight} className="lg:w-1/2 w-full">
                            <div className="relative group overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] h-[300px] md:h-[450px] flex items-center justify-center">
                                <div className="absolute -inset-1 bg-gradient-to-r from-blue-700 to-cyan-500 rounded-sm blur opacity-5 group-hover:opacity-10 transition duration-1000"></div>
                                <div className="relative flex items-center justify-center w-full h-full">
                                    <div className="absolute bg-white dark:bg-slate-950 p-8 md:p-12 border border-slate-100 dark:border-slate-800 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.12)] text-center z-10 pointer-events-none rounded-sm">
                                        <span className="text-5xl md:text-6xl font-black text-blue-600 dark:text-blue-500 mb-4 block">
                                            {!loadingAbout && <CountUp end={aboutData?.year || 0} />}
                                        </span>
                                        <span className="text-xs font-black uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500">Years of Innovation</span>
                                    </div>
                                    <div className="absolute top-0 right-0 p-8 opacity-10">
                                        <Cpu size={120} className="text-blue-700" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.section>

                {/* Structured Services (Enterprise Capabilities) */}
                <motion.section 
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ amount: 0.2, once: false }}
                    variants={staggerContainer(0.3)}
                    className="relative py-24 md:py-32 px-8 lg:px-24 bg-white dark:bg-slate-950 overflow-hidden border-t border-slate-100"
                >
                    <div className="max-w-7xl mx-auto relative z-10">
                        <motion.div variants={revealDown} className="mb-16 text-center lg:text-left">
                            <span className="text-blue-600 font-bold uppercase tracking-[0.4em] text-[10px] mb-3 block">Service Portfolio</span>
                            <h2 className="text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight">Enterprise Capabilities.</h2>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-x divide-y divide-slate-100 dark:divide-slate-800 border-collapse border border-slate-100 dark:border-slate-800 overflow-hidden rounded-3xl">
                            {loadingServices ? (
                                [...Array(6)].map((_, i) => (
                                    <div key={i} className="p-10 h-[300px] bg-white dark:bg-slate-900 animate-pulse border border-slate-100 dark:border-slate-800" />
                                ))
                            ) : services.map((service, i) => (
                                <motion.div key={service.id} variants={revealUp} className="h-full">
                                    <Link href="#" className="p-10 h-full bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all duration-300 group flex flex-col">
                                        <div className="w-11 h-11 rounded bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center mb-8 shrink-0">
                                            <ServiceIcon name={service.icon} size={20} className="text-blue-600 dark:text-blue-400" />
                                        </div>
                                        <div className="mb-4">
                                            <h3 className="text-[14px] font-black text-slate-800 dark:text-white uppercase tracking-wider">{service.name}</h3>
                                        </div>
                                        <p className="text-[13px] text-slate-500 dark:text-slate-400 leading-relaxed mb-10 flex-grow">
                                            {service.description}
                                        </p>
                                        <div className="text-[10px] tracking-[0.2em] text-blue-600 dark:text-blue-400 group-hover:text-blue-700 transition-colors duration-200 flex items-center gap-2 font-black uppercase">
                                            VIEW DETAILS <ArrowRight size={12} className="transform group-hover:translate-x-1 transition-transform" />
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.section>

                <Suspense fallback={null}>
                    <PricingSection />
                    <ProjectsSection />
                    <ClientsSection />
                    <BoardSection />
                    <Footer />
                </Suspense>
                <AiChatBot />
            </MainLayout>
        </ThemeProvider>
    );
}
