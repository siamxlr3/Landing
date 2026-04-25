import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Bot, User, Loader2, Minus, RefreshCcw, Maximize2, Minimize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAskAiMutation, useGetAiHistoryQuery, useResetAiMutation } from '../State/AiApi';

export default function AiChatBot({ context = 'General' }) {
    const [isOpen, setIsOpen] = useState(false);
    const [isFullScreen, setIsFullScreen] = useState(false);
    const [message, setMessage] = useState('');
    const [sessionId] = useState(() => {
        const savedId = localStorage.getItem('ai_session_id');
        if (savedId) return savedId;
        const newId = 'sess_' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('ai_session_id', newId);
        return newId;
    });

    const { data: historyData } = useGetAiHistoryQuery(sessionId, { skip: !isOpen });
    const [askAi, { isLoading }] = useAskAiMutation();
    const [resetAi] = useResetAiMutation();
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [historyData, isLoading]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!message.trim() || isLoading) return;

        const currentMsg = message;
        setMessage('');
        try {
            await askAi({ message: currentMsg, session_id: sessionId, context }).unwrap();
        } catch (err) {
            console.error('AI error:', err);
        }
    };

    const handleReset = async () => {
        if (confirm('Clear conversation history?')) {
            await resetAi({ session_id: sessionId }).unwrap();
        }
    };

    return (
        <>
            <div className={`fixed z-[9999] flex flex-col items-end transition-all duration-300 ${
                isFullScreen && isOpen ? 'inset-0 bg-white dark:bg-slate-900' : 'bottom-6 right-6'
            }`}>
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.95 }}
                            className={`bg-white dark:bg-slate-900 shadow-2xl flex flex-col border border-slate-200 dark:border-slate-800 overflow-hidden transition-all duration-300 ${
                                isFullScreen ? 'w-full h-full border-none' : 'w-[380px] h-[550px] rounded-2xl mb-4'
                            }`}
                        >
                            {/* Header - Only show if NOT in full screen OR if user wants a way to exit */}
                            <div className="bg-slate-900 p-4 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="bg-blue-500 p-2 rounded-lg">
                                        <Bot className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-semibold text-sm">System Architect AI</h3>
                                        <p className="text-slate-400 text-[10px] uppercase tracking-wider font-bold">Online • {context} Mode</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button onClick={handleReset} title="Reset Chat" className="text-slate-400 hover:text-white transition-colors p-1">
                                        <RefreshCcw className="w-4 h-4" />
                                    </button>
                                    <button onClick={() => setIsFullScreen(!isFullScreen)} title={isFullScreen ? "Exit Full Screen" : "Maximize"} className="text-slate-400 hover:text-white transition-colors p-1 flex items-center gap-1">
                                        {isFullScreen ? (
                                            <>
                                                <Minimize2 className="w-4 h-4" />
                                                <span className="text-[10px] font-bold uppercase hidden md:inline">Exit Full Screen</span>
                                            </>
                                        ) : (
                                            <Maximize2 className="w-4 h-4" />
                                        )}
                                    </button>
                                    <button onClick={() => { setIsOpen(false); setIsFullScreen(false); }} title="Close Chat" className="text-slate-400 hover:text-white transition-colors p-1">
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            {/* Messages */}
                            <div ref={scrollRef} className={`flex-1 overflow-y-auto space-y-6 scroll-smooth bg-white dark:bg-slate-900 ${
                                isFullScreen ? 'p-6 md:p-12' : 'p-4'
                            }`}>
                                <div className={isFullScreen ? 'max-w-5xl mx-auto w-full' : ''}>
                                    {historyData?.data?.map((chat, index) => (
                                        <div key={index} className={`space-y-4 ${isFullScreen ? 'mb-8' : 'mb-6'}`}>
                                            {/* User Message */}
                                            <div className="flex justify-end">
                                                <div className={`bg-blue-600 text-white rounded-2xl rounded-tr-none shadow-md ${
                                                    isFullScreen ? 'p-4 md:p-5 text-lg' : 'p-3 text-sm'
                                                } max-w-[85%]`}>
                                                    <p className="leading-relaxed">{chat.user_message}</p>
                                                </div>
                                            </div>
                                            {/* AI Message */}
                                            <div className="flex justify-start gap-3">
                                                <div className={`rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0 shadow-sm ${
                                                    isFullScreen ? 'w-10 h-10 md:w-12 md:h-12' : 'w-8 h-8'
                                                }`}>
                                                    <Bot className={`${isFullScreen ? 'w-5 h-5 md:w-6 md:h-6' : 'w-4 h-4'} text-blue-500`} />
                                                </div>
                                                <div className={`bg-slate-100 dark:bg-slate-800 rounded-2xl rounded-tl-none border border-slate-200 dark:border-slate-700 shadow-sm ${
                                                    isFullScreen ? 'p-5 md:p-7 text-lg' : 'p-3 text-sm'
                                                } max-w-[85%]`}>
                                                    <div className="leading-relaxed whitespace-pre-wrap">
                                                        {chat.ai_response}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    {isLoading && (
                                        <div className="flex justify-start gap-3">
                                            <div className={`rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center animate-pulse ${
                                                isFullScreen ? 'w-10 h-10 md:w-12 md:h-12' : 'w-8 h-8'
                                            }`}>
                                                <Bot className={`${isFullScreen ? 'w-5 h-5 md:w-6 md:h-6' : 'w-4 h-4'} text-blue-500`} />
                                            </div>
                                            <div className={`bg-slate-100 dark:bg-slate-800 rounded-2xl rounded-tl-none border border-slate-200 dark:border-slate-700 shadow-sm ${
                                                isFullScreen ? 'p-5 md:p-6' : 'p-3'
                                            }`}>
                                                <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
                                            </div>
                                        </div>
                                    )}
                                    {!historyData?.data?.length && !isLoading && (
                                        <div className={`text-center ${isFullScreen ? 'py-32' : 'py-12'}`}>
                                            <Bot className={`${isFullScreen ? 'w-20 h-20' : 'w-12 h-12'} text-slate-200 dark:text-slate-800 mx-auto mb-6`} />
                                            <h2 className={`${isFullScreen ? 'text-3xl' : 'text-lg'} font-bold text-slate-800 dark:text-slate-200 mb-2 tracking-tight`}>I am your AI System Architect</h2>
                                            <p className="text-slate-500 dark:text-slate-400 text-sm">How can I help you build your enterprise vision today?</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Input Area */}
                            <div className={`border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 ${
                                isFullScreen ? 'p-8 md:p-12' : 'p-4'
                            }`}>
                                <form onSubmit={handleSend} className="max-w-4xl mx-auto">
                                    <div className="relative flex items-center">
                                        <input
                                            type="text"
                                            value={message}
                                            onChange={(e) => setMessage(e.target.value)}
                                            placeholder="Type your message..."
                                            className={`w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-inner focus:ring-2 focus:ring-blue-500 outline-none transition-all dark:text-white ${
                                                isFullScreen ? 'py-5 md:py-6 pl-6 pr-16 text-xl' : 'py-3 pl-4 pr-12 text-sm'
                                            }`}
                                        />
                                        <button
                                            type="submit"
                                            disabled={isLoading || !message.trim()}
                                            className={`absolute bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg ${
                                                isFullScreen ? 'right-3 p-3' : 'right-2 p-2'
                                            }`}
                                        >
                                            <Send className={`${isFullScreen ? 'w-6 h-6' : 'w-4 h-4'}`} />
                                        </button>
                                    </div>
                                    <p className="text-center text-[10px] text-slate-400 mt-2 tracking-widest uppercase">Powered by System Architect AI Engine</p>
                                </form>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {!isFullScreen && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setIsOpen(!isOpen)}
                        animate={{ rotate: isOpen ? 90 : 0 }}
                        className={`w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-colors duration-300 ${
                            isOpen ? 'bg-slate-900 text-white' : 'bg-blue-600 text-white'
                        }`}
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
                    </motion.button>
                )}
            </div>
        </>
    );
}
