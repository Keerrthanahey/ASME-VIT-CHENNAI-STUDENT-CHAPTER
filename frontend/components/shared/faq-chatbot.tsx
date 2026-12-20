"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, CalendarDays, MessageCircle, Send, X } from "lucide-react";
import { FAQ_DATA, SITE_CONFIG } from "@/lib/constants";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

const QUICK_QUESTIONS = [
  "How do I join ASME?",
  "What are the membership benefits?",
  "Are workshops free?",
  "How can I volunteer?",
];

const STOP_WORDS = new Set([
  "about", "what", "when", "where", "which", "would", "could", "should",
  "does", "have", "with", "from", "that", "this", "there", "their", "your",
  "please", "tell", "know", "want", "need", "how", "can", "the", "and",
  "for", "are", "is", "to", "do", "a", "an", "of", "in", "on", "me", "we",
]);

function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokens(value: string) {
  return normalize(value)
    .split(" ")
    .filter((word) => word.length > 2 && !STOP_WORDS.has(word));
}

function getAnswer(query: string): string {
  const normalized = normalize(query);
  const words = tokens(query);

  if (!normalized) return "Type a question and I’ll do my best to help.";

  if (/^(hi|hello|hey|good morning|good afternoon|good evening)$/.test(normalized)) {
    return "Hi! I’m the ASME VIT Chennai assistant. I can help with membership, workshops, events, volunteering and career-related chapter activities. What would you like to know?";
  }

  if (/(thank|thanks|thx)/.test(normalized)) {
    return "You’re welcome! Feel free to ask if you have another question about ASME VIT Chennai.";
  }

  if (/(contact|email|reach|phone|address|location)/.test(normalized)) {
    return `You can contact the chapter at ${SITE_CONFIG.email}. You can also visit the Contact page for the available contact and social links.`;
  }

  if (/(event|upcoming|calendar|competition|seminar|talk)/.test(normalized)) {
    return "The chapter conducts technical talks, workshops, industrial visits and competitions. Visit the Events page to explore the event information currently published on the website.";
  }

  if (/(workshop|training|cad|solidworks|catia|ansys|fea|cfd)/.test(normalized)) {
    const faq = FAQ_DATA.find((item) => item.id === "3");
    return `${faq?.answer ?? "The chapter conducts technical workshops and hands-on training."} You can find the published sessions on the Workshops page.`;
  }

  if (/(placement|job|career|internship|resume|interview|alumni)/.test(normalized)) {
    const faq = FAQ_DATA.find((item) => item.id === "5");
    return faq?.answer ?? "The chapter shares career development and industry exposure opportunities. Check the website for current updates.";
  }

  if (/(join|membership|member|register|registration|enrol|enroll)/.test(normalized)) {
    const membershipFaq = FAQ_DATA.filter((item) => item.category === "membership");
    const exact = membershipFaq.find((item) => /(benefit|advantage|include|perks)/.test(normalized) && item.id === "2");
    const join = membershipFaq.find((item) => item.id === "1");
    if (exact) return exact.answer;
    if (join) return join.answer;
  }

  if (/(volunteer|organis|organize|committee|help out)/.test(normalized)) {
    const faq = FAQ_DATA.find((item) => item.id === "4");
    if (faq) return faq.answer;
  }

  const ranked = FAQ_DATA.map((faq) => {
    const questionTokens = new Set(tokens(faq.question + " " + faq.category));
    const answerTokens = new Set(tokens(faq.answer));
    const overlap = words.reduce((score, word) => {
      if (questionTokens.has(word)) return score + 3;
      if (answerTokens.has(word)) return score + 1;
      return score;
    }, 0);
    const phraseBonus = normalize(faq.question).includes(normalized) ? 8 : 0;
    return { faq, score: overlap + phraseBonus };
  }).sort((a, b) => b.score - a.score);

  if (ranked[0]?.score && ranked[0].score >= 2) return ranked[0].faq.answer;

  return "I don’t have a confirmed answer for that yet. I can currently help with ASME membership, membership benefits, workshops, volunteering, events and career support. For anything else, please contact the chapter at " + SITE_CONFIG.email + ".";
}

export function FAQChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      content: "Hi! I’m the ASME VIT Chennai assistant. Ask me about membership, workshops, events or volunteering.",
    },
  ]);
  const [nextId, setNextId] = useState(2);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const canSend = useMemo(() => input.trim().length > 0, [input]);

  useEffect(() => {
    if (isOpen) messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 120);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  const sendMessage = (value = input) => {
    const question = value.trim();
    if (!question) return;

    const userId = nextId;
    const answerId = nextId + 1;
    setMessages((current) => [
      ...current,
      { id: userId, role: "user", content: question },
      { id: answerId, role: "assistant", content: getAnswer(question) },
    ]);
    setNextId(answerId + 1);
    setInput("");
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.section
            role="dialog"
            aria-label="ASME VIT Chennai chat assistant"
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
                  <p className="asme-chat-text text-sm font-semibold">ASME Assistant</p>
                  <p className="asme-chat-text text-[11px] text-slate-400">ASME VIT Chennai · FAQ support</p>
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
              {messages.length === 1 && (
                <div className="pt-2">
                  <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-slate-500">Suggested questions</p>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_QUESTIONS.map((question) => (
                      <button key={question} type="button" onClick={() => sendMessage(question)} className="rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-3 py-2 text-left text-xs text-blue-100 transition hover:border-cyan-300/50 hover:bg-blue-500/20">
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="shrink-0 border-t border-white/10 bg-slate-950/80 p-3">
              <form onSubmit={(event) => { event.preventDefault(); sendMessage(); }} className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Ask about ASME..."
                  aria-label="Type your question"
                  autoComplete="off"
                  className="h-11 min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[0.06] px-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/10"
                />
                <button type="submit" disabled={!canSend} aria-label="Send message" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-900/30 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40">
                  <Send className="h-4 w-4" />
                </button>
              </form>
              <div className="mt-2 flex items-center justify-between px-1 text-[10px] text-slate-500">
                <span>Chapter information assistant</span>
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
