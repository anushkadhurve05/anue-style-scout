import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { sendChatMessage } from "@/lib/chat.functions";
import { Star } from "./Logo";

type Msg = { role: "assistant" | "user" | "error"; text: string };

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "assistant", text: "Welcome to ANUE. How may I assist you today?" },
  ]);
  const [sessionId, setSessionId] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const send = useServerFn(sendChatMessage);
  const m = useMutation({ mutationFn: send });

  useEffect(() => {
    let id = sessionStorage.getItem("anue-chat-session");
    if (!id) {
      id = crypto.randomUUID();
      sessionStorage.setItem("anue-chat-session", id);
    }
    setSessionId(id);
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [msgs, m.isPending, open]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || m.isPending || !sessionId) return;
    setMsgs((v) => [...v, { role: "user", text }]);
    setInput("");
    m.mutate(
      { data: { sessionId, message: text } },
      {
        onSuccess: (r) => setMsgs((v) => [...v, r.ok ? { role: "assistant", text: r.reply } : { role: "error", text: r.error }]),
        onError: () =>
          setMsgs((v) => [...v, { role: "error", text: "We couldn't reach the assistant. Nothing has been submitted." }]),
      },
    );
  };

  return (
    <>
      {open && (
        <section
          role="dialog"
          aria-label="ANUE shopping assistant"
          className="fixed inset-x-3 bottom-24 z-50 flex max-h-[min(36rem,calc(100dvh-8rem))] flex-col border border-border bg-card shadow-[0_24px_60px_-20px_color-mix(in_oklab,var(--espresso)_35%,transparent)] sm:inset-x-auto sm:right-6 sm:w-[24rem]"
        >
          <header className="flex items-center justify-between border-b border-border px-5 py-4">
            <div>
              <p className="font-serif text-xl">ANUE Concierge</p>
              <p className="eyebrow text-[0.58rem] text-muted-foreground">Product · Availability · Orders</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close assistant" className="p-1 hover:text-gold">
              <X className="h-5 w-5" strokeWidth={1.4} />
            </button>
          </header>
          <div ref={listRef} className="flex flex-1 flex-col gap-3 overflow-y-auto px-5 py-4" aria-live="polite">
            {msgs.map((msg, i) => (
              <p
                key={i}
                className={`max-w-[85%] whitespace-pre-wrap px-4 py-2.5 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "self-end bg-espresso text-ivory"
                    : msg.role === "error"
                      ? "self-start border border-destructive/40 bg-background text-destructive"
                      : "self-start bg-background text-foreground"
                }`}
              >
                {msg.text}
              </p>
            ))}
            {m.isPending && <p className="self-start px-4 py-2 text-sm italic text-muted-foreground">Typing…</p>}
          </div>
          <form onSubmit={submit} className="flex items-center gap-2 border-t border-border px-4 py-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={1000}
              placeholder="Ask about a product or order…"
              aria-label="Message"
              className="min-w-0 flex-1 bg-transparent py-2 text-sm outline-hidden placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              disabled={m.isPending || !input.trim()}
              aria-label="Send message"
              className="p-2 text-espresso transition-colors hover:text-gold disabled:opacity-40"
            >
              <Send className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </form>
        </section>
      )}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close shopping assistant" : "Open shopping assistant"}
        aria-expanded={open}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-espresso text-ivory shadow-lg transition-transform hover:scale-105"
      >
        {open ? <X className="h-5 w-5" strokeWidth={1.4} /> : <Star className="h-5 w-5 text-gold" />}
      </button>
    </>
  );
}
