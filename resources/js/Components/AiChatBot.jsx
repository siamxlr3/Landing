import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Bot, User, Loader2, Minus, RefreshCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAskAiMutation, useGetAiHistoryQuery, useResetAiMutation } from '../State/AiApi';

export default function AiChatBot({ context = 'General' }) {
    const [isOpen, setIsOpen] = useState(false);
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
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="bg-white dark:bg-slate-900 shadow-2xl rounded-2xl w-[380px] h-[550px] flex flex-col border border-slate-200 dark:border-slate-800 overflow-hidden mb-4"
                    >
                        {/* Header */}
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
                                <button onClick={handleReset} title="Reset Chat" className="text-slate-400 hover:text-white transition-colors">
                                    <RefreshCcw className="w-4 h-4" />
                                </button>
                                <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Messages */}
                        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
                            {historyData?.data?.map((chat, index) => (
                                <React.Fragment key={index}>
                                    {/* User Message */}
                                    <div className="flex justify-end">
                                        <div className="bg-blue-600 text-white p-3 rounded-2xl rounded-tr-none max-w-[85%] shadow-sm">
                                            <p className="text-sm leading-relaxed">{chat.user_message}</p>
                                        </div>
                                    </div>
                                    {/* AI Message */}
                                    <div className="flex justify-start gap-2">
                                        <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0">
                                            <Bot className="w-4 h-4 text-blue-500" />
                                        </div>
                                        <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-2xl rounded-tl-none max-w-[85%] border border-slate-200 dark:border-slate-700">
                                            <div className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap">
                                                {chat.ai_response}
                                            </div>
                                        </div>
                                    </div>
                                </React.Fragment>
                            ))}
                            {isLoading && (
                                <div className="flex justify-start gap-2">
                                    <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center animate-pulse">
                                        <Bot className="w-4 h-4 text-blue-500" />
                                    </div>
                                    <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-2xl rounded-tl-none border border-slate-200 dark:border-slate-700">
                                        <Loader2 className="w-4 h-4 text-blue-500 animate-spin" />
                                    </div>
                                </div>
                            )}
                            {!historyData?.data?.length && !isLoading && (
                                <div className="text-center py-8">
                                    <Bot className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                                    <p className="text-slate-500 text-sm">Hello! I am your AI System Architect. How can I help you today?</p>
                                </div>
                            )}
                        </div>

                        {/* Input */}
                        <form onSubmit={handleSend} className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
                            <div className="relative flex items-center">
                                <input
                                    type="text"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder="Type your message..."
                                    className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-3 pl-4 pr-12 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all dark:text-white"
                                />
                                <button
                                    type="submit"
                                    disabled={isLoading || !message.trim()}
                                    className="absolute right-2 p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                            <p className="text-center text-[10px] text-slate-400 mt-2">Powered by System Architect AI Engine</p>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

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
        </div>
    );
}
