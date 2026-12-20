"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, CalendarDays, LoaderCircle, MessageCircle, Send, X } from "lucide-react";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

const QUICK_QUESTIONS = [
  "How do I join ASME?",
  "What are the membership benefits?",
  "What workshops are available?",
  "How can I volunteer?",
];

export function FAQChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      content: "Hi! I’m the ASME VIT Chennai AI assistant. Ask me about the chapter, events, workshops, engineering, or anything you’d like to understand.",
    },
  ]);
  const [nextId, setNextId] = useState(2);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const canSend = useMemo(() => input.trim().length > 0 && !isLoading, [input, isLoading]);

  useEffect(() => {
    if (isOpen) messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isOpen, isLoading]);

  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 120);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  const sendMessage = async (value = input) => {
    const question = value.trim();
    if (!question || isLoading) return;

    const userMessage: Message = { id: nextId, role: "user", content: question };
    const history = [...messages, userMessage];
    setMessages(history);
    setNextId((id) => id + 1);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history.slice(-12).map(({ role, content }) => ({ role, content })),
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || "The assistant is temporarily unavailable.");

      setMessages((current) => [
        ...current,
        { id: nextId + 1, role: "assistant", content: data.answer },
      ]);
      setNextId((id) => id + 1);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          id: nextId + 1,
          role: "assistant",
          content: error instanceof Error
            ? error.message
            : "I couldn't answer that just now. Please try again.",
        },
      ]);
      setNextId((id) => id + 1);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.section
            role="dialog"
            aria-label="ASME VIT Chennai AI chat assistant"
            aria-modal="false"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed bottom-24 right-4 z-[100] flex h-[min(560px,calc(100dvh-7rem))] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-blue-400/20 bg-slate-950/95 text-slate-100 shadow-[0_24px_90px_rgba(0,0,0,.55)] backdrop-blur-2xl sm:right-6"
          >
            <header className="flex shrink-0 items-center justify-between border-b border-white/10 bg-gradient-to-r from-blue-950/90 to-slate-900/90 px-4 py-3.5">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-cyan-300/20 bg-blue-500/15">
                  <Bot className="h-5 w-5 text-cyan-300" />
                </span>
                <div>
                  <p className="asme-chat-text text-sm font-semibold">ASME AI Assistant</p>
                  <p className="asme-chat-text text-[11px] text-slate-400">Powered by Groq · Llama</p>
                </div>
              </div>
              <button type="button" onClick={() => setIsOpen(false)} aria-label="Close chat" className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </header>

            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain p-4" aria-live="polite">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`asme-chat-message max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-3 text-[13px] leading-relaxed ${message.role === "user" ? "rounded-br-md bg-gradient-to-br from-blue-600 to-cyan-600 text-white" : "rounded-bl-md border border-white/[0.07] bg-white/[0.06] text-slate-200"}`}>
                    {message.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-white/[0.07] bg-white/[0.06] px-3.5 py-3 text-xs text-slate-400">
                    <LoaderCircle className="h-4 w-4 animate-spin text-cyan-300" />
                    Thinking...
                  </div>
                </div>
              )}
              {messages.length === 1 && (
                <div className="pt-2">
                  <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-slate-500">Try asking</p>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_QUESTIONS.map((question) => (
                      <button key={question} type="button" onClick={() => sendMessage(question)} disabled={isLoading} className="rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-3 py-2 text-left text-xs text-blue-100 transition hover:border-cyan-300/50 hover:bg-blue-500/20 disabled:opacity-50">
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="shrink-0 border-t border-white/10 bg-slate-950/80 p-3">
              <form onSubmit={(event) => { event.preventDefault(); void sendMessage(); }} className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Ask anything..."
                  aria-label="Type your question"
                  autoComplete="off"
                  disabled={isLoading}
                  className="h-11 min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[0.06] px-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/10 disabled:opacity-60"
                />
                <button type="submit" disabled={!canSend} aria-label="Send message" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-900/30 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40">
                  <Send className="h-4 w-4" />
                </button>
              </form>
              <div className="mt-2 flex items-center justify-between px-1 text-[10px] text-slate-500">
                <span>AI answers · Verify important chapter details</span>
                <Link href="/contact" onClick={() => setIsOpen(false)} className="inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-200">
                  <CalendarDays className="h-3 w-3" /> Contact chapter
                </Link>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen((open) => !open)}
        className="fixed bottom-6 right-4 z-[100] grid h-14 w-14 place-items-center rounded-full border border-white/20 bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-[0_10px_35px_rgba(0,115,255,.35)] transition hover:shadow-[0_12px_42px_rgba(0,170,255,.48)] sm:right-6"
        aria-label={isOpen ? "Close ASME assistant" : "Open ASME assistant"}
        aria-expanded={isOpen}
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </motion.button>
    </>
  );
}
