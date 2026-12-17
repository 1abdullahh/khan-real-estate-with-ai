import React, { useEffect, useRef, useState } from 'react';
import { MessageSquare, Send, X, Building2 } from 'lucide-react';
import { COMPANY_CONFIG, buildWhatsAppUrl } from '../config/company';
import { sendChatMessage } from '../services/chatService';

const GREETING = {
  from: 'agent',
  text: 'Assalam-o-Alaikum! I can help you find plots, homes and commercial property. What are you looking for?',
};
const SUGGESTIONS = ['Plots in DHA Lahore', 'Houses in Bahria Town', 'Commercial property'];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([GREETING]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, busy, open]);

  const send = async (value) => {
    const text = value.trim();
    if (!text || busy) return;
    setMessages((m) => [...m, { from: 'user', text }]);
    setInput('');
    setBusy(true);
    try {
      const reply = await sendChatMessage(text);
      setMessages((m) => [...m, { from: 'agent', text: reply }]);
    } catch (error) {
      console.error(error);
      setMessages((m) => [
        ...m,
        { from: 'agent', failed: true, text: 'Your message could not be answered. Try again, or reach us on WhatsApp.' },
      ]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {open && (
        <div
          role="dialog"
          aria-label={`${COMPANY_CONFIG.name} chat`}
          onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
          className="shadow-floating flex h-[min(34rem,calc(100dvh-6.5rem))] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-[#E5E5E0] bg-white"
        >
          <div className="flex items-center gap-3 border-b-2 border-[#C5A059] bg-[#141414] px-4 py-3.5 text-white">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#C5A059]">
              <Building2 className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-display text-sm font-bold">{COMPANY_CONFIG.name}</p>
              <p className="text-xs text-white/60">Property assistant</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-full p-2 text-white/70 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#C5A059]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div ref={listRef} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto bg-[#F8F7F4] p-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed break-words whitespace-pre-wrap ${
                    msg.from === 'user'
                      ? 'rounded-br-sm bg-[#141414] text-white'
                      : 'rounded-bl-sm border border-[#E5E5E0] bg-white text-[#141414]'
                  }`}
                >
                  {msg.text}
                  {msg.failed && (
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 block font-semibold text-[#9E7B36] underline"
                    >
                      Open WhatsApp
                    </a>
                  )}
                </div>
              </div>
            ))}
            {busy && <p className="text-xs text-[#6E6E6A]">Typing…</p>}
            {messages.length === 1 && (
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="rounded-full border border-[#C5A059]/60 bg-white px-3.5 py-1.5 text-xs font-medium hover:bg-[#C5A059]/10"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-[#E5E5E0] bg-white p-3"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Your message"
              placeholder="Type your message"
              className="min-w-0 flex-1 rounded-full border border-[#E5E5E0] bg-[#F8F7F4] px-4 py-2.5 text-base focus:border-[#C5A059] focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              aria-label="Send message"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#141414] text-[#C5A059] disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="shadow-floating flex items-center gap-2 rounded-full border border-[#C5A059] bg-[#141414] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#2A2A2A]"
        >
          <MessageSquare className="h-4 w-4 text-[#C5A059]" />
          Chat with agent
        </button>
      )}
    </div>
  );
}
