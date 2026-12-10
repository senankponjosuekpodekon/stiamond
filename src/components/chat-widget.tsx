"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { MessageCircle, X, Send, Loader2 } from "lucide-react";
import { useLocale } from "next-intl";
import { cn } from "@/lib/utils";

const WHATSAPP_NUMBER = "2290162937964";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

type ChatMessage = {
  id: string;
  senderType: string;
  message: string;
  createdAt: string;
};

export function ChatWidget() {
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [started, setStarted] = useState(false);
  const [replyToken, setReplyToken] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasNewReply, setHasNewReply] = useState(false);
  const [cookieConsent, setCookieConsent] = useState<string | null>(null);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [whatsappNumber, setWhatsappNumber] = useState(WHATSAPP_NUMBER);

  useEffect(() => {
    fetch("/api/settings")
      .then((res) => res.json())
      .then((data) => {
        const raw = data.settings?.whatsapp_number;
        if (typeof raw === "string" && raw.trim()) {
          const digits = raw.replace(/[^\d]/g, "");
          if (digits) setWhatsappNumber(digits);
        }
      })
      .catch(() => {});
  }, []);

  // Restore session from localStorage and track cookie banner
  useEffect(() => {
    const saved = localStorage.getItem("stiamond-chat-token");
    if (saved) {
      setReplyToken(saved);
      setStarted(true);
    }
    const updateConsent = () => setCookieConsent(localStorage.getItem("stiamond-cookie-consent"));
    updateConsent();
    const onStorage = (e: StorageEvent) => {
      if (e.key === "stiamond-cookie-consent") updateConsent();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const pollMessages = useCallback(async () => {
    if (!replyToken) return;
    try {
      const res = await fetch(`/api/chat?token=${replyToken}`);
      if (!res.ok) return;
      const data = await res.json();
      if (data.replies) {
        const newReplies: ChatMessage[] = data.replies.map((r: ChatMessage) => ({
          id: r.id,
          senderType: r.senderType,
          message: r.message,
          createdAt: r.createdAt,
        }));
        setMessages((prev) => {
          const existingIds = new Set(prev.map((m) => m.id));
          const fresh = newReplies.filter((m) => !existingIds.has(m.id));
          if (fresh.some((m) => m.senderType === "admin")) {
            setHasNewReply(true);
          }
          return [...prev, ...fresh];
        });
      }
    } catch {
      // silent
    }
  }, [replyToken]);

  useEffect(() => {
    if (replyToken) {
      pollMessages();
      pollRef.current = setInterval(pollMessages, 5000);
    }
    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, [replyToken, pollMessages]);

  useEffect(() => {
    if (scrollRef.current) {
      const el = scrollRef.current;
      requestAnimationFrame(() => {
        el.scrollTo({ top: el.scrollHeight, behavior: "auto" });
      });
    }
  }, [messages]);

  useEffect(() => {
    if (open && scrollRef.current) {
      const el = scrollRef.current;
      requestAnimationFrame(() => {
        el.scrollTo({ top: el.scrollHeight, behavior: "auto" });
      });
    }
  }, [open]);

  useEffect(() => {
    if (open) setHasNewReply(false);
  }, [open]);

  const updateActivity = useCallback(async () => {
    if (!replyToken) return;
    try {
      await fetch("/api/chat/activity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: replyToken }),
      });
    } catch {
      // silent
    }
  }, [replyToken]);

  useEffect(() => {
    if (open && replyToken) {
      updateActivity();
      const id = setInterval(updateActivity, 5000);
      return () => clearInterval(id);
    }
  }, [open, replyToken, updateActivity]);

  const handleStartChat = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const formData = new FormData(e.currentTarget);
    const data = {
      firstName: formData.get("firstName") as string,
      lastName: formData.get("lastName") as string,
      email: formData.get("email") as string,
      company: (formData.get("company") as string) || "",
      projectType: "other",
      message: formData.get("message") as string,
      metadata: {
        pageUrl: window.location.href,
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        language: navigator.language,
        screen: `${window.screen.width}x${window.screen.height}`,
        deviceMemory: (navigator as Navigator & { deviceMemory?: number }).deviceMemory,
      },
    };

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to start chat");
      }
      const result = await res.json();
      setReplyToken(result.replyToken);
      setStarted(true);
      localStorage.setItem("stiamond-chat-token", result.replyToken);
      setMessages([
        {
          id: "initial",
          senderType: "client",
          message: data.message,
          createdAt: new Date().toISOString(),
        },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleSendReply = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || !replyToken) return;
    setLoading(true);
    setError("");

    const message = input.trim();
    setInput("");

    try {
      const res = await fetch(`/api/messages/${replyToken}/reply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to send");
      }
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          id: data.id,
          senderType: "client",
          message,
          createdAt: data.createdAt,
        },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setInput(message);
    } finally {
      setLoading(false);
    }
  };

  const waHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    locale === "fr"
      ? "Bonjour Stiamond, j'aimerais discuter de mon projet."
      : "Hello Stiamond, I'd like to discuss my project."
  )}`;

  return (
    <>
      {/* Floating WhatsApp button — always visible, hidden while the chat panel is open */}
      {!open && (
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className={`fixed ${cookieConsent ? (hasNewReply ? "bottom-44" : "bottom-[5.5rem]") : (hasNewReply ? "bottom-64" : "bottom-40")} right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl`}
        >
          <WhatsAppIcon className="h-7 w-7" />
        </a>
      )}

      {/* Toggle button */}
      <button
        onClick={() => setOpen(!open)}
        className={`fixed ${cookieConsent ? "bottom-6" : "bottom-24"} right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl`}
        aria-label="Chat"
      >
        {open ? (
          <X className="h-6 w-6" />
        ) : (
          <>
            <MessageCircle className="h-6 w-6" />
            {hasNewReply && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                !
              </span>
            )}
          </>
        )}
      </button>

      {/* New reply toast */}
      {hasNewReply && !open && (
        <button
          onClick={() => setOpen(true)}
          className={`fixed ${cookieConsent ? "bottom-24" : "bottom-40"} right-6 z-50 w-64 rounded-xl border border-border bg-background p-4 shadow-2xl transition-transform hover:scale-105`}
        >
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-white">
              <MessageCircle className="h-4 w-4" />
            </div>
            <div className="text-left">
              <p className="text-body-sm font-semibold">New message</p>
              <p className="text-caption text-muted-foreground">Click to open chat</p>
            </div>
          </div>
        </button>
      )}

      {/* Chat panel */}
      {open && (
        <div className={`fixed ${cookieConsent ? "bottom-24" : "bottom-40"} right-6 z-50 flex h-[28rem] w-[22rem] flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl`}>
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-border bg-primary px-4 py-3 text-white">
            <MessageCircle className="h-5 w-5" />
            <div>
              <div className="text-body-sm font-semibold">Stiamond Chat</div>
              <div className="text-caption opacity-80">
                {started ? "We typically reply within a few hours" : "Send us a message"}
              </div>
            </div>
          </div>

          {!started ? (
            /* Initial form */
            <div className="flex-1 overflow-y-auto p-4">
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                  locale === "fr"
                    ? "Bonjour Stiamond, j'aimerais discuter de mon projet."
                    : "Hello Stiamond, I'd like to discuss my project."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mb-4 flex w-full items-center justify-center gap-2 rounded-md bg-[#25D366] px-4 py-2.5 text-body-sm font-medium text-white transition-colors hover:bg-[#1ebd59]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                {locale === "fr" ? "Discuter sur WhatsApp — réponse rapide" : "Chat on WhatsApp — fast reply"}
              </a>
              <div className="mb-4 flex items-center gap-3">
                <div className="h-px flex-1 bg-border" />
                <span className="text-caption text-muted-foreground">
                  {locale === "fr" ? "ou par message ici" : "or leave a message here"}
                </span>
                <div className="h-px flex-1 bg-border" />
              </div>
              <form onSubmit={handleStartChat} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <input
                    name="firstName"
                    placeholder="First name"
                    required
                    className="flex h-9 w-full rounded-md border border-input bg-background px-3 text-body-sm"
                  />
                  <input
                    name="lastName"
                    placeholder="Last name"
                    required
                    className="flex h-9 w-full rounded-md border border-input bg-background px-3 text-body-sm"
                  />
                </div>
                <input
                  name="email"
                  type="email"
                  placeholder="Email"
                  required
                  className="flex h-9 w-full rounded-md border border-input bg-background px-3 text-body-sm"
                />
                <textarea
                  name="message"
                  placeholder="How can we help you?"
                  required
                  rows={4}
                  className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-body-sm resize-none"
                />
                {error && (
                  <p className="text-caption text-destructive">{error}</p>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-body-sm font-medium text-white transition-colors hover:bg-primary/90 disabled:opacity-50"
                >
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      Start conversation
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          ) : (
            /* Conversation view */
            <>
              <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      "flex",
                      msg.senderType === "client" ? "justify-end" : "justify-start"
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-[80%] rounded-lg px-3 py-2 text-body-sm",
                        msg.senderType === "client"
                          ? "bg-primary text-white"
                          : "bg-surface-1 text-foreground"
                      )}
                    >
                      {msg.senderType === "admin" && (
                        <div className="mb-0.5 text-caption font-medium opacity-70">
                          Stiamond Team
                        </div>
                      )}
                      <p className="whitespace-pre-wrap">{msg.message}</p>
                      <div className="mt-1 text-[10px] opacity-60">
                        {new Date(msg.createdAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </div>
                  </div>
                ))}
                {messages.length === 0 && (
                  <div className="flex h-full items-center justify-center text-center text-body-sm text-muted-foreground">
                    <div>
                      <MessageCircle className="mx-auto mb-2 h-8 w-8 opacity-30" />
                      <p>Waiting for a reply...</p>
                      <p className="mt-1 text-caption">We&apos;ll notify you here when we respond.</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Reply input */}
              <div className="border-t border-border p-3">
                {error && (
                  <p className="mb-2 text-caption text-destructive">{error}</p>
                )}
                <form onSubmit={handleSendReply} className="flex items-end gap-2">
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type a message..."
                    className="flex h-9 flex-1 rounded-md border border-input bg-background px-3 text-body-sm"
                  />
                  <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary text-white transition-colors hover:bg-primary/90 disabled:opacity-50"
                  >
                    {loading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                  </button>
                </form>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
