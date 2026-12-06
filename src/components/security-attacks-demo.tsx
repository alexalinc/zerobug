"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import {
  Ban,
  Check,
  ChevronRight,
  Lock,
  Pause,
  Play,
  ShieldCheck,
  ShieldX,
} from "lucide-react";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { cn } from "@/lib/utils";

type AttackPhase = "vulnerable" | "fixed";

type SecurityAttack = {
  id: string;
  attack: string;
  fix: string;
  vulnerableLines: string[];
  fixedLines: string[];
  vulnerableResult: string;
  fixedResult: string;
};

const ATTACKS: SecurityAttack[] = [
  {
    id: "sqli",
    attack: "SQL injection",
    fix: "Parameterized queries",
    vulnerableLines: [
      "GET /users?id=1' OR '1'='1",
      "query = \"SELECT * FROM users WHERE id = \" + id",
      "→ dumps entire users table",
    ],
    fixedLines: [
      "GET /users?id=1' OR '1'='1",
      "db.query(\"SELECT * FROM users WHERE id = ?\", [id])",
      "→ input treated as data, not SQL",
    ],
    vulnerableResult: "Breach — all rows returned",
    fixedResult: "Blocked — no match / invalid id",
  },
  {
    id: "xss",
    attack: "XSS",
    fix: "Escape what you display",
    vulnerableLines: [
      "comment = \"<script>steal(cookie)</script>\"",
      "html.innerHTML = comment",
      "→ script runs in every visitor's browser",
    ],
    fixedLines: [
      "comment = \"<script>steal(cookie)</script>\"",
      "textContent = escapeHtml(comment)",
      "→ rendered as harmless text",
    ],
    vulnerableResult: "Breach — session cookie stolen",
    fixedResult: "Blocked — markup escaped",
  },
  {
    id: "csrf",
    attack: "CSRF",
    fix: "CSRF token + SameSite cookies",
    vulnerableLines: [
      "evil.site → POST bank.com/transfer",
      "browser sends session cookie automatically",
      "→ transfer executes as the logged-in user",
    ],
    fixedLines: [
      "evil.site → POST bank.com/transfer",
      "missing CSRF token · SameSite=Lax cookie",
      "→ cross-site request rejected",
    ],
    vulnerableResult: "Breach — forged action accepted",
    fixedResult: "Blocked — token / SameSite fail",
  },
  {
    id: "idor",
    attack: "IDOR",
    fix: "Check the owner, every request",
    vulnerableLines: [
      "GET /api/invoices/4821",
      "return db.invoices.find(4821)",
      "→ any logged-in user can read any invoice",
    ],
    fixedLines: [
      "GET /api/invoices/4821",
      "assert(invoice.ownerId === session.userId)",
      "→ access denied for foreign records",
    ],
    vulnerableResult: "Breach — other user's data leaked",
    fixedResult: "Blocked — ownership enforced",
  },
  {
    id: "brute",
    attack: "Brute force",
    fix: "Rate limit + lockout",
    vulnerableLines: [
      "for password in wordlist: POST /login",
      "attempt #1847 → 401",
      "attempt #1848 → 200 (password found)",
    ],
    fixedLines: [
      "for password in wordlist: POST /login",
      "attempt #6 → 429 Too Many Requests",
      "account locked for 15 minutes",
    ],
    vulnerableResult: "Breach — password cracked",
    fixedResult: "Blocked — rate limit + lockout",
  },
  {
    id: "stuffing",
    attack: "Credential stuffing",
    fix: "Unique passwords + 2FA",
    vulnerableLines: [
      "leak.json → email/password pairs",
      "POST /login { email, password } × 50k",
      "→ reused passwords open real accounts",
    ],
    fixedLines: [
      "leak.json → email/password pairs",
      "password ok, but 2FA challenge required",
      "→ stuffing fails without second factor",
    ],
    vulnerableResult: "Breach — reused creds work",
    fixedResult: "Blocked — 2FA required",
  },
  {
    id: "phishing",
    attack: "Phishing",
    fix: "Passkeys + check the URL",
    vulnerableLines: [
      "email → zer0bug-secure.com/login",
      "user types password on lookalike site",
      "→ credentials harvested",
    ],
    fixedLines: [
      "email → zer0bug-secure.com/login",
      "passkey bound to zerobug.ro origin",
      "→ authenticates only on the real domain",
    ],
    vulnerableResult: "Breach — password phished",
    fixedResult: "Blocked — passkey origin check",
  },
  {
    id: "mitm",
    attack: "Man-in-the-middle",
    fix: "HTTPS",
    vulnerableLines: [
      "http://app.example/login",
      "proxy reads password in cleartext",
      "→ credentials + session visible on the wire",
    ],
    fixedLines: [
      "https://app.example/login",
      "TLS encrypts the full request body",
      "→ interceptor sees ciphertext only",
    ],
    vulnerableResult: "Breach — traffic readable",
    fixedResult: "Blocked — TLS in transit",
  },
  {
    id: "session",
    attack: "Session hijacking",
    fix: "HttpOnly + Secure cookies",
    vulnerableLines: [
      "document.cookie → \"session=abc123\"",
      "xss payload exfiltrates the value",
      "→ attacker replays the session",
    ],
    fixedLines: [
      "document.cookie → (HttpOnly cookies hidden)",
      "Secure flag → cookie only over HTTPS",
      "→ JS cannot read the session token",
    ],
    vulnerableResult: "Breach — session stolen via JS",
    fixedResult: "Blocked — HttpOnly + Secure",
  },
  {
    id: "ddos",
    attack: "DDoS",
    fix: "Rate limiting + CDN",
    vulnerableLines: [
      "botnet → 120k req/s to origin",
      "origin CPU/RAM saturated",
      "→ site unavailable for real users",
    ],
    fixedLines: [
      "botnet → 120k req/s at the edge",
      "CDN absorbs flood · rate limits IP bursts",
      "→ origin stays healthy",
    ],
    vulnerableResult: "Breach — service offline",
    fixedResult: "Blocked — edge rate limit + CDN",
  },
];

const PHASE_MS = 3200;
const BETWEEN_MS = 700;

function phaseDuration(phase: AttackPhase) {
  return phase === "vulnerable" ? PHASE_MS : PHASE_MS + BETWEEN_MS;
}

function PhaseProgress({
  phase,
  playing,
}: {
  phase: AttackPhase;
  playing: boolean;
}) {
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);
  const resumeFromRef = useRef(0);

  useEffect(() => {
    if (!playing) {
      resumeFromRef.current = progressRef.current;
      return;
    }

    const duration = phaseDuration(phase);
    const remaining = Math.max(0.001, 1 - resumeFromRef.current);
    const startedAt = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const ratio = Math.min(1, (now - startedAt) / (duration * remaining));
      const next = Math.min(1, resumeFromRef.current + remaining * ratio);
      progressRef.current = next;
      setProgress(next);
      if (next < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [phase, playing]);

  return (
    <div className="mt-3 flex items-center gap-2 px-2">
      <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/5">
        <div
          className={cn(
            "h-full rounded-full",
            phase === "vulnerable"
              ? "bg-rose-400/80"
              : "bg-[color:var(--brand)]",
          )}
          style={{ width: `${progress * 100}%` }}
        />
      </div>
      <span className="shrink-0 text-[11px] uppercase tracking-wider text-zinc-500">
        {phase === "vulnerable" ? "Attack" : "Fix"}
      </span>
    </div>
  );
}

function SimulationPanel({
  attack,
  phase,
}: {
  attack: SecurityAttack;
  phase: AttackPhase;
}) {
  const isVulnerable = phase === "vulnerable";
  const lines = isVulnerable ? attack.vulnerableLines : attack.fixedLines;
  const result = isVulnerable ? attack.vulnerableResult : attack.fixedResult;

  return (
    <div className="flex h-full min-h-[340px] flex-col bg-[#0b0d10] md:min-h-[400px]">
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <span className="truncate font-mono text-xs text-zinc-400">
          sim/{attack.id}.log
        </span>
        <span
          className={cn(
            "ml-auto inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-medium tracking-wide uppercase ring-1",
            isVulnerable
              ? "bg-rose-500/15 text-rose-300 ring-rose-400/25"
              : "bg-[color:var(--brand)]/15 text-[color:var(--brand)] ring-[color:var(--brand)]/30",
          )}
        >
          {isVulnerable ? (
            <ShieldX className="h-3 w-3" />
          ) : (
            <ShieldCheck className="h-3 w-3" />
          )}
          {isVulnerable ? "Attack lands" : "Fix holds"}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-4 py-5">
        <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">
          {isVulnerable ? "Pass 1 — without the fix" : "Pass 2 — with the fix"}
        </p>

        <div className="space-y-2 font-mono text-[12px] leading-6 sm:text-[13px] sm:leading-7">
          {lines.map((line, i) => (
            <motion.div
              key={line}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.12 + i * 0.22, duration: 0.3 }}
              className="flex gap-3"
            >
              <span className="w-4 shrink-0 select-none text-zinc-600">›</span>
              <span
                className={cn(
                  "min-w-0 break-all",
                  i === lines.length - 1
                    ? isVulnerable
                      ? "text-rose-300"
                      : "text-[color:var(--brand)]"
                    : "text-zinc-300",
                )}
              >
                {line}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="mt-auto pt-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.85, duration: 0.3 }}
            className={cn(
              "flex items-start gap-3 rounded-2xl border px-4 py-3",
              isVulnerable
                ? "border-rose-500/25 bg-rose-500/10"
                : "border-[color:var(--brand)]/25 bg-[color:var(--brand)]/10",
            )}
          >
            <span
              className={cn(
                "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full",
                isVulnerable
                  ? "bg-rose-500/20 text-rose-300"
                  : "bg-[color:var(--brand)]/20 text-[color:var(--brand)]",
              )}
            >
              {isVulnerable ? (
                <Ban className="h-3.5 w-3.5" />
              ) : (
                <Lock className="h-3.5 w-3.5" />
              )}
            </span>
            <div>
              <p
                className={cn(
                  "text-sm font-medium",
                  isVulnerable ? "text-rose-200" : "text-[color:var(--brand)]",
                )}
              >
                {result}
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                {isVulnerable
                  ? `${attack.attack} succeeds when defenses are missing.`
                  : `${attack.fix} stops the same attempt.`}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export function SecurityAttacksDemo() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.25, once: false });
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<AttackPhase>("vulnerable");
  const [playing, setPlaying] = useState(true);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const active = ATTACKS[index] ?? ATTACKS[0];
  const phaseStartedAt = useRef(0);
  const phaseRemainingMs = useRef(PHASE_MS);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const goTo = useCallback(
    (nextIndex: number) => {
      clearTimer();
      phaseRemainingMs.current = PHASE_MS;
      setIndex(((nextIndex % ATTACKS.length) + ATTACKS.length) % ATTACKS.length);
      setPhase("vulnerable");
    },
    [clearTimer],
  );

  useEffect(() => {
    phaseRemainingMs.current = phaseDuration(phase);
  }, [phase, index]);

  useEffect(() => {
    if (!inView || !playing) {
      if (timerRef.current && phaseStartedAt.current) {
        const elapsed = performance.now() - phaseStartedAt.current;
        phaseRemainingMs.current = Math.max(
          200,
          phaseRemainingMs.current - elapsed,
        );
      }
      clearTimer();
      return;
    }

    clearTimer();
    phaseStartedAt.current = performance.now();
    const wait = phaseRemainingMs.current;
    timerRef.current = setTimeout(() => {
      if (phase === "vulnerable") {
        setPhase("fixed");
        return;
      }
      setIndex((current) => (current + 1) % ATTACKS.length);
      setPhase("vulnerable");
    }, wait);

    return clearTimer;
  }, [clearTimer, inView, phase, playing, index]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-zinc-950 py-20 text-white md:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(34,197,94,0.08),_transparent_55%)]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium tracking-wide text-[color:var(--brand)]">
            Securitate în practică
          </p>
          <TextGenerateEffect
            as="h2"
            words="10 atacuri. De fiecare dată, fix-ul le oprește."
            className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl"
            duration={0.35}
          />
          <TextGenerateEffect
            words="Fiecare scenariu rulează de două ori: întâi atacul reușește, apoi aceeași încercare e blocată. În listă — rezolvările."
            className="mx-auto mt-4 text-zinc-400"
            duration={0.3}
          />
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-stretch">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/50 p-2 shadow-[0_0_0_1px_rgba(255,255,255,0.03)] md:p-3">
            <div className="mb-2 flex items-center justify-between gap-3 px-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-white">
                  {active.attack}
                </p>
                <p className="truncate text-xs text-zinc-500">
                  → {active.fix}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
                  aria-label={playing ? "Pause demo" : "Play demo"}
                >
                  {playing ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="h-3.5 w-3.5" />
                  )}
                </button>
                <span className="font-mono text-[11px] text-zinc-500">
                  {String(index + 1).padStart(2, "0")}/{ATTACKS.length}
                </span>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${active.id}-${phase}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28 }}
                >
                  <SimulationPanel attack={active} phase={phase} />
                </motion.div>
              </AnimatePresence>
            </div>

            <PhaseProgress
              key={`${active.id}-${phase}`}
              phase={phase}
              playing={playing && inView}
            />
          </div>

          <aside className="flex flex-col rounded-3xl border border-white/10 bg-zinc-900/40 p-3 md:p-4">
            <div className="mb-3 flex items-center justify-between px-2">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-zinc-500">
                Rezolvări
              </p>
              <p className="text-[11px] text-zinc-600">click to jump</p>
            </div>

            <ul className="flex flex-1 flex-col gap-1.5 overflow-y-auto">
              {ATTACKS.map((item, i) => {
                const isActive = i === index;
                const isDone = phase === "fixed" && isActive;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setPlaying(true);
                        goTo(i);
                      }}
                      className={cn(
                        "group flex w-full items-start gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors",
                        isActive
                          ? "bg-white/[0.06] ring-1 ring-white/10"
                          : "hover:bg-white/[0.03]",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-mono",
                          isDone
                            ? "bg-[color:var(--brand)]/20 text-[color:var(--brand)]"
                            : isActive
                              ? "bg-rose-500/15 text-rose-300"
                              : "bg-white/5 text-zinc-500",
                        )}
                      >
                        {isDone ? (
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        ) : (
                          String(i + 1).padStart(2, "0")
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm text-zinc-200">
                          {item.attack}
                        </span>
                        <span
                          className={cn(
                            "mt-0.5 block text-xs",
                            isActive
                              ? "text-[color:var(--brand)]"
                              : "text-zinc-500 group-hover:text-zinc-400",
                          )}
                        >
                          {item.fix}
                        </span>
                      </span>
                      <ChevronRight
                        className={cn(
                          "mt-1 h-4 w-4 shrink-0 transition-opacity",
                          isActive ? "opacity-70" : "opacity-0 group-hover:opacity-40",
                        )}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
