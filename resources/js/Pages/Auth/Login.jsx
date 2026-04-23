import { useEffect, useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Eye, EyeOff, ArrowRight, Shield, Lock, CheckCircle2 } from 'lucide-react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [focused, setFocused] = useState('');

    useEffect(() => {
        return () => reset('password');
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <>
            <Head title="Sign In — Mystrix IT" />

            <div className="min-h-screen bg-white flex flex-col lg:flex-row font-sans selection:bg-blue-100 selection:text-blue-600">

                {/* ── Left Panel (Branding) ── */}
                <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col justify-between p-20 bg-gray-50">
                    
                    {/* Decorative elements */}
                    <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-500/[0.03] blur-[120px] rounded-full pointer-events-none" />
                    <div className="absolute bottom-[-5%] left-[-5%] w-[400px] h-[400px] bg-indigo-500/[0.03] blur-[100px] rounded-full pointer-events-none" />
                    
                    {/* Grid Pattern */}
                    <div className="absolute inset-0 opacity-[0.015] pointer-events-none" 
                        style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
                    />

                    {/* Logo */}
                    <div className="relative z-10">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-600/20">
                                <Shield size={20} />
                            </div>
                            <span className="text-2xl font-black tracking-tighter text-gray-900">
                                MYSTRIX<span className="text-blue-600">IT.</span>
                            </span>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="relative z-10 max-w-lg">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-100 text-blue-600 text-[10px] font-bold uppercase tracking-wider rounded-full mb-8">
                            <span className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-pulse" />
                            Premium Business Solution
                        </div>
                        <h2 className="text-5xl xl:text-6xl font-black text-gray-900 leading-[1.05] tracking-tight mb-8">
                            Manage your <br />
                            <span className="text-blue-600">Presence</span> with <br />
                            Confidence.
                        </h2>
                        <p className="text-gray-500 font-medium text-lg leading-relaxed mb-12">
                            The ultimate control panel for your digital empire. Secure, fast, and remarkably easy to use.
                        </p>

                        {/* Features List */}
                        <div className="space-y-4">
                            {[
                                'Real-time Content Management',
                                'Secure Data Infrastructure',
                                'Client & Project Hub',
                                'Operational Analytics'
                            ].map((feature) => (
                                <div key={feature} className="flex items-center gap-3">
                                    <div className="p-1 bg-green-50 text-green-600 rounded-full">
                                        <CheckCircle2 size={14} />
                                    </div>
                                    <span className="text-sm font-bold text-gray-700">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="relative z-10">
                        <p className="text-sm font-bold text-gray-400">
                            Trusted by leading enterprises worldwide.
                        </p>
                    </div>
                </div>

                {/* ── Right Panel (Form) ── */}
                <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-20 relative bg-white">
                    
                    <div className="w-full max-w-[440px] animate-in fade-in slide-in-from-bottom-8 duration-700">

                        {/* Mobile Header */}
                        <div className="lg:hidden mb-12 flex items-center gap-3">
                            <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center text-white">
                                <Shield size={16} />
                            </div>
                            <span className="text-xl font-black tracking-tighter text-gray-900">
                                MYSTRIX<span className="text-blue-600">IT.</span>
                            </span>
                        </div>

                        {/* Form Header */}
                        <div className="mb-12">
                            <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-4">Welcome back.</h1>
                            <p className="text-gray-500 font-medium">Please enter your credentials to access the dashboard.</p>
                        </div>

                        {status && (
                            <div className="mb-8 p-4 bg-green-50 border border-green-100 rounded-2xl">
                                <p className="text-sm font-bold text-green-700">{status}</p>
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-6">
                            {/* Email */}
                            <div className="space-y-2">
                                <label className={`text-xs font-bold transition-colors ${focused === 'email' ? 'text-blue-600' : 'text-gray-500'}`}>
                                    Email Address
                                </label>
                                <div className="relative group">
                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={data.email}
                                        autoComplete="username"
                                        autoFocus
                                        onChange={(e) => setData('email', e.target.value)}
                                        onFocus={() => setFocused('email')}
                                        onBlur={() => setFocused('')}
                                        placeholder="admin@company.com"
                                        className={`w-full bg-gray-50 border rounded-2xl py-4 px-5 text-sm font-bold text-gray-900 outline-none transition-all
                                            ${errors.email ? 'border-red-300 bg-red-50/30' : focused === 'email' ? 'border-blue-400 bg-white ring-4 ring-blue-50' : 'border-gray-100 group-hover:border-gray-200'}`}
                                    />
                                </div>
                                {errors.email && <p className="text-xs font-bold text-red-500 mt-1">{errors.email}</p>}
                            </div>

                            {/* Password */}
                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <label className={`text-xs font-bold transition-colors ${focused === 'password' ? 'text-blue-600' : 'text-gray-500'}`}>
                                        Password
                                    </label>
                                    {canResetPassword && (
                                        <Link href={route('password.request')} className="text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors">
                                            Forgot?
                                        </Link>
                                    )}
                                </div>
                                <div className="relative group">
                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        name="password"
                                        value={data.password}
                                        autoComplete="current-password"
                                        onChange={(e) => setData('password', e.target.value)}
                                        onFocus={() => setFocused('password')}
                                        onBlur={() => setFocused('')}
                                        placeholder="••••••••"
                                        className={`w-full bg-gray-50 border rounded-2xl py-4 px-5 text-sm font-bold text-gray-900 outline-none transition-all
                                            ${errors.password ? 'border-red-300 bg-red-50/30' : focused === 'password' ? 'border-blue-400 bg-white ring-4 ring-blue-50' : 'border-gray-100 group-hover:border-gray-200'}`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                                {errors.password && <p className="text-xs font-bold text-red-500 mt-1">{errors.password}</p>}
                            </div>

                            {/* Remember */}
                            <div className="flex items-center gap-3 py-1">
                                <label className="relative inline-flex items-center cursor-pointer group">
                                    <input 
                                        type="checkbox" 
                                        className="sr-only peer"
                                        checked={data.remember}
                                        onChange={(e) => setData('remember', e.target.checked)}
                                    />
                                    <div className="w-10 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                                    <span className="ml-3 text-xs font-bold text-gray-500 group-hover:text-gray-700 transition-colors">Keep me signed in</span>
                                </label>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full h-14 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] disabled:opacity-50 text-white font-bold text-sm rounded-2xl shadow-xl shadow-blue-600/20 transition-all flex items-center justify-center gap-3"
                            >
                                {processing ? (
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                ) : (
                                    <>Sign In <ArrowRight size={18} /></>
                                )}
                            </button>
                        </form>

                        {/* Demo Access */}
                        <div className="mt-12 p-6 bg-blue-50/50 border border-blue-100 rounded-[32px] relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-[0.03] rotate-12 group-hover:rotate-0 transition-transform duration-500">
                                <Lock size={100} className="text-blue-600" />
                            </div>
                            <div className="relative z-10">
                                <div className="flex items-center gap-2 mb-4">
                                    <Lock size={14} className="text-blue-600" />
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">Quick Access</span>
                                </div>
                                <div className="space-y-3">
                                    <button 
                                        type="button"
                                        onClick={() => { setData('email', 'admin@admin.com'); setData('password', 'password'); }}
                                        className="w-full flex justify-between items-center py-2 px-3 bg-white border border-blue-100 rounded-xl hover:border-blue-300 transition-all text-xs font-bold text-gray-700 shadow-sm"
                                    >
                                        <span className="text-gray-400">User:</span> admin@admin.com
                                        <span className="text-[10px] text-blue-500">Auto-fill</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Copyright */}
                        <p className="mt-12 text-center text-[11px] font-bold text-gray-400 uppercase tracking-[0.2em]">
                            © 2026 Mystrix IT · Premium Management
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
