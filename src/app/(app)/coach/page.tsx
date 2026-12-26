"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const START_MESSAGE: ChatMessage = {
  role: "assistant",
  content:
    "Fala! Sou o coach do FitLife. Posso ajudar a organizar seu treino, revisar suas metas ou pensar em uma troca para alguma refeição. O que você quer ajustar hoje?",
};

const SUGGESTIONS = [
  "Como organizo meus treinos da semana?",
  "Sugira uma troca para o almoço de hoje",
  "Como encaixo cardio na minha rotina?",
];

export default function CoachPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([START_MESSAGE]);
  const [profile, setProfile] = useState<unknown>(null);
  const [meals, setMeals] = useState<unknown>(null);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const conversationEnd = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem("fitlife_profile");
      const savedMeals = localStorage.getItem("fitlife_meals");
      if (savedProfile) setProfile(JSON.parse(savedProfile));
      if (savedMeals) {
        const parsedMeals: unknown = JSON.parse(savedMeals);
        if (Array.isArray(parsedMeals)) {
          const completedMeals = parsedMeals.filter(
            (meal): meal is Record<string, unknown> =>
              typeof meal === "object" &&
              meal !== null &&
              "completed" in meal &&
              meal.completed === true
          );
          setMeals(completedMeals);
        }
      }
    } catch {
      setProfile(null);
      setMeals(null);
    }
  }, []);

  useEffect(() => {
    conversationEnd.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, sending]);

  const sendMessage = async (content: string) => {
    const trimmed = content.trim();
    if (!trimmed || sending) return;

    const nextMessages: ChatMessage[] = [...messages, { role: "user", content: trimmed }];
    setMessages(nextMessages);
    setDraft("");
    setError(null);
    setSending(true);

    try {
      const response = await fetch("/api/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.slice(-8),
          profile,
          meals,
        }),
      });
      const result: unknown = await response.json();
      const payload =
        typeof result === "object" && result !== null
          ? (result as { answer?: unknown; error?: unknown })
          : {};

      if (!response.ok || typeof payload.answer !== "string") {
        throw new Error(
          typeof payload.error === "string"
            ? payload.error
            : "Não consegui falar com o coach agora. Tente de novo."
        );
      }

      setMessages((current) => [...current, { role: "assistant", content: payload.answer as string }]);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Não consegui falar com o coach agora. Tente de novo."
      );
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(draft);
  };

  return (
    <div className="flex min-h-dvh w-full flex-col bg-surface text-on-surface">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-surface/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-md items-center gap-3 px-4">
          <Link
            href="/dashboard"
            aria-label="Voltar ao início"
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-container-high text-on-surface transition-colors hover:bg-surface-container-highest"
          >
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
          </Link>
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-ai/15 text-ai">
              <span className="material-symbols-outlined text-[22px]">neurology</span>
            </div>
            <div className="min-w-0">
              <h1 className="truncate font-display text-base font-bold">Coach FitLife</h1>
              <p className="truncate text-[11px] text-on-surface-variant">Treino e alimentação no seu ritmo</p>
            </div>
          </div>
          <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">IA</span>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-4 px-4 pb-28 pt-4">
        <section className="rounded-2xl border border-white/5 bg-surface-container p-4">
          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined mt-0.5 shrink-0 text-[20px] text-primary">auto_awesome</span>
            <div className="min-w-0">
              <h2 className="text-sm font-bold">Seu plano, suas escolhas</h2>
              <p className="mt-1 text-xs leading-relaxed text-on-surface-variant">
                O coach usa as respostas do onboarding e as refeições registradas neste aparelho para contextualizar as sugestões.
              </p>
            </div>
          </div>
        </section>

        <section
          aria-label="Conversa com o coach"
          aria-live="polite"
          className="flex min-h-[42dvh] flex-1 flex-col gap-3 overflow-y-auto rounded-2xl border border-white/5 bg-surface-container-low p-3"
        >
          {messages.map((message, index) => (
            <div
              key={`${message.role}-${index}`}
              className={`flex min-w-0 ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <p
                className={`max-w-[88%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-3 text-sm leading-relaxed ${
                  message.role === "user"
                    ? "rounded-br-md bg-primary text-on-primary"
                    : "rounded-bl-md bg-surface-container-high text-on-surface"
                }`}
              >
                {message.content}
              </p>
            </div>
          ))}
          {sending && (
            <div className="flex items-center gap-2 self-start rounded-2xl rounded-bl-md bg-surface-container-high px-3.5 py-3 text-xs text-on-surface-variant">
              <span className="size-3 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              O coach está pensando…
            </div>
          )}
          <div ref={conversationEnd} />
        </section>

        {error && (
          <p role="alert" className="rounded-xl border border-error/20 bg-error/10 px-3 py-2 text-xs text-error">
            {error}
          </p>
        )}

        <div className="flex flex-wrap gap-2">
          {SUGGESTIONS.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              disabled={sending}
              onClick={() => void sendMessage(suggestion)}
              className="min-h-11 max-w-full rounded-xl border border-white/10 bg-surface-container-high px-3 py-2 text-left text-xs font-medium text-on-surface transition-colors hover:bg-surface-container-highest disabled:opacity-50"
            >
              {suggestion}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex items-end gap-2 rounded-2xl border border-white/10 bg-surface-container p-2">
          <label className="sr-only" htmlFor="coach-message">Sua mensagem</label>
          <textarea
            id="coach-message"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={1200}
            rows={2}
            placeholder="Pergunte sobre seu treino ou alimentação…"
            className="min-h-11 min-w-0 flex-1 resize-none bg-transparent px-2 py-2 text-sm text-on-surface outline-none placeholder:text-on-surface-variant"
          />
          <button
            type="submit"
            disabled={!draft.trim() || sending}
            aria-label="Enviar mensagem"
            className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-on-primary transition-transform active:scale-95 disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-[20px]">send</span>
          </button>
        </form>
        <p className="px-1 text-center text-[10px] leading-relaxed text-on-surface-variant">
          Sugestões gerais de bem-estar e exercício. Os dados enviados ao coach incluem o perfil e o diário alimentar deste aparelho.
        </p>
      </main>
    </div>
  );
}
