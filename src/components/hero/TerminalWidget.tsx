'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ArrowRight, Loader2, Maximize2 } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

// Types for chat messages
interface Message {
    role: 'user' | 'assistant' | 'system';
    content: string;
}

// Data capture state
interface UserData {
    name?: string;
    email?: string;
    industry?: string;
    problem?: string;
}

export default function TerminalWidget() {
    const [isExpanded, setIsExpanded] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [messages, setMessages] = useState<Message[]>([]);
    const [isTyping, setIsTyping] = useState(false);
    const [userData, setUserData] = useState<UserData>({});
    const scrollRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Auto-scroll to bottom of chat
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    // Focus input on expansion
    useEffect(() => {
        if (isExpanded && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isExpanded]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputValue.trim() || isTyping) return;

        const userMsg = inputValue.trim();
        setInputValue('');

        // Initial expansion logic
        if (!isExpanded) {
            setIsExpanded(true);
            setMessages([
                { role: 'user', content: userMsg }
            ]);
        } else {
            setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
        }

        setIsTyping(true);

        try {
            // Call API endpoint
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: userMsg,
                    history: messages, // Send history for context
                    userData: userData // Send captured data state
                }),
            });

            if (!response.ok) throw new Error('Network response was not ok');

            const data = await response.json();

            // Artificial delay for "processing" feel only if response is super fast
            // but typewriter effect handles most of the pacing

            setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);

            // Update captured data if the AI extracted anything new
            if (data.extractedData) {
                setUserData(prev => ({ ...prev, ...data.extractedData }));
            }

        } catch (error) {
            console.error('Chat error:', error);
            setMessages(prev => [...prev, { role: 'assistant', content: "SYSTEM_ERROR: Connection interrupted. Please retrying transmission." }]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <motion.div
            layout
            className={cn(
                "relative z-40 w-full mx-auto transition-all duration-500 ease-out",
                isExpanded ? "max-w-3xl" : "max-w-2xl"
            )}
        >
            <motion.div
                layout
                className={cn(
                    "relative overflow-hidden bg-[#0c0c0c]/90 backdrop-blur-xl border border-white/10 shadow-2xl",
                    isExpanded ? "rounded-xl h-[500px] flex flex-col" : "rounded-full h-14 md:h-16"
                )}
            >
                {/* ── Terminal Chrome (Only visible when expanded) ── */}
                <AnimatePresence>
                    {isExpanded && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/5"
                        >
                            <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                            </div>
                            <div className="font-mono text-[10px] text-white/30 uppercase tracking-widest">
                                nexus@support:~
                            </div>
                            <div className="w-10 flex justify-end">
                                <Maximize2 size={12} className="text-white/20" />
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* ── Chat Container (Only visible when expanded) ── */}
                {isExpanded && (
                    <div
                        ref={scrollRef}
                        className="flex-1 overflow-y-auto p-4 space-y-6 font-mono text-sm scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent"
                    >
                        <div className="text-white/30 text-xs mb-4">
                            Last login: {new Date().toLocaleTimeString()} on ttys001
                        </div>

                        {messages.map((msg, idx) => (
                            <div key={idx} className={cn("flex flex-col gap-1", msg.role === 'user' ? "items-end" : "items-start")}>
                                <div className={cn(
                                    "max-w-[85%]",
                                    msg.role === 'user' ? "text-white/80" : "text-[var(--glow-green-bright)]"
                                )}>
                                    <span className="opacity-50 mr-2 text-xs uppercase tracking-wider">
                                        {msg.role === 'user' ? 'USER' : 'NEXUS'}
                                        {msg.role === 'assistant' && ':'}
                                    </span>
                                    {msg.role === 'user' && <span className="mr-2 text-accent">&gt;</span>}
                                    {msg.role === 'assistant' ? (
                                        <TypewriterMessage content={msg.content} />
                                    ) : (
                                        msg.content
                                    )}
                                </div>
                            </div>
                        ))}

                        {isTyping && (
                            <div className="flex items-center gap-2 text-[var(--glow-green-bright)]">
                                <span className="opacity-50 text-xs uppercase tracking-wider">NEXUS:</span>
                                <span className="animate-pulse">_</span>
                            </div>
                        )}
                    </div>
                )}

                {/* ── Input Area ── */}
                <form
                    onSubmit={handleSubmit}
                    className={cn(
                        "w-full transition-all duration-500",
                        isExpanded ? "p-4 border-t border-white/10 bg-black/40" : "h-full flex items-center px-4 md:px-6"
                    )}
                >
                    <div className="flex items-center w-full gap-3">
                        {!isExpanded && (
                            <Terminal className="text-[var(--glow-green-bright)] w-5 h-5 shrink-0 animate-pulse" />
                        )}
                        {isExpanded && (
                            <span className="text-[var(--glow-green-bright)] font-mono animate-pulse">&gt;</span>
                        )}

                        <input
                            ref={inputRef}
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder={isExpanded ? "" : "Ask the AI to optimize your business..."}
                            className={cn(
                                "flex-1 bg-transparent border-none outline-none font-mono text-white placeholder:text-white/30",
                                isExpanded ? "text-sm" : "text-sm md:text-base h-full"
                            )}
                            autoComplete="off"
                            disabled={isTyping}
                        />

                        <button
                            type="submit"
                            disabled={!inputValue.trim() || isTyping}
                            className={cn(
                                "transition-all duration-300 flex items-center justify-center",
                                isExpanded ? "p-2 rounded hover:bg-white/10 text-white/50 hover:text-white" : "p-2 rounded-full bg-white/5 hover:bg-[var(--glow-green-bright)] hover:text-black text-white"
                            )}
                        >
                            {isTyping ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={isExpanded ? 16 : 18} />}
                        </button>
                    </div>

                    {/* Helper hints (Only visible when NOT expanded) */}
                    {!isExpanded && (
                        <div className="absolute top-full left-0 w-full mt-4 flex justify-center gap-4 text-xs font-mono text-white/30 opacity-0 lg:opacity-100 transition-opacity duration-500 delay-100">
                            <span>Try: &quot;Automate lead gen&quot;</span>
                            <span>&quot;Cut support costs&quot;</span>
                        </div>
                    )}
                </form>

                {/* ── Background Scanline Effect ── */}
                <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))]" style={{ backgroundSize: "100% 2px, 3px 100%" }} />
            </motion.div>
        </motion.div>
    );
}

// Typewriter effect component for assistant messages
const TypewriterMessage = ({ content }: { content: string }) => {
    const [displayedContent, setDisplayedContent] = useState('');

    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            setDisplayedContent((_prev) => content.slice(0, index + 1));
            index++;
            if (index > content.length) clearInterval(interval);
        }, 15); // Faster typing speed (15ms)

        return () => clearInterval(interval);
    }, [content]);

    return <span>{displayedContent}</span>;
};
