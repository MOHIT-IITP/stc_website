"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Copy,
  Fingerprint,
  MapPin,
  ShieldAlert,
  Sparkles,
  Terminal,
  Trophy,
  Users,
  Gem,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import Image from "next/image";

type TechHuntExperienceProps = {
  route?: string;
};

type VerifyResponse = {
  success: boolean;
  status?:
  | "waiting"
  | "question_unlocked"
  | "level_completed"
  | "completed"
  | "cooldown"
  | "wrong_route"
  | "duplicate"
  | "event_inactive"
  | "not_all_verified"
  | "incorrect_answer"
  | "error";
  message?: string;
  teamName?: string;
  currentLevel?: number;
  totalLevels?: number;
  verifiedCount?: number;
  totalMembers?: number;
  clue?: string;
  nextClue?: string;
  questionUnlocked?: boolean;
  question?: string;
  imageUrl?: string | null;
  cooldownUntil?: string;
  retryAfterSeconds?: number;
  completedAt?: string;
  members?: Array<{
    name: string;
    email: string;
    verified: boolean;
  }>;
};

const LANDING_RULES = [
  "Team size: 2-4 members",
  "Every member must verify",
  "Wrong route attempts trigger cooldown",
  "Teams must stay together",
  "Misconduct may disqualify the team",
  "Organizers' decisions are final",
];

const EVENT_FLOW = [
  "Receive clue",
  "Find location",
  "Find hidden QR",
  "All teammates verify",
  "Final verifier unlocks challenge",
  "Solve question",
  "Correct answer unlocks next clue",
];

const SECRET_COPY =
  "The portal is sealed. Strike the emblem block to reveal the hidden entry.";

// ---- Xenith / Minecraft theme tokens -------------------------------------
const PIXEL = "var(--font-xenith-pixel), ui-monospace, monospace";
const UI = "var(--font-xenith-ui), ui-monospace, monospace";

const PANEL =
  "relative rounded-[2px] border-2 border-[#22385f] bg-[#081123]/95 shadow-[inset_0_1px_0_rgba(185,244,255,0.10),inset_0_-3px_0_rgba(0,0,0,0.5),0_20px_50px_rgba(1,6,18,0.6)]";

const MC_BTN =
  "rounded-[2px] border-2 border-[#1b3459] shadow-[inset_0_2px_0_rgba(255,255,255,0.22),inset_0_-3px_0_rgba(0,0,0,0.35)] transition-colors duration-150 ease-in-out active:translate-y-[1px]";

const PANEL_BG =
  "bg-[radial-gradient(circle_at_50%_-20%,rgba(127,227,255,0.22),transparent_45%),radial-gradient(circle_at_85%_10%,rgba(94,242,196,0.10),transparent_38%),radial-gradient(circle_at_10%_70%,rgba(79,140,230,0.14),transparent_45%),linear-gradient(180deg,#050a1c_0%,#071129_55%,#03060f_100%)]";

const PIXEL_GRID =
  "bg-[linear-gradient(rgba(127,227,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(127,227,255,0.045)_1px,transparent_1px)] [background-size:52px_52px]";

function AuroraBackdrop() {
  return (
    <>
      <div
        className={`pointer-events-none absolute inset-0 ${PANEL_BG}`}
        aria-hidden
      />
      <div
        className={`pointer-events-none absolute inset-0 opacity-70 ${PIXEL_GRID}`}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_at_top,rgba(94,242,196,0.18),transparent_60%)]"
        aria-hidden
      />
      {/* floating voxel shards */}
      <div
        className="pointer-events-none absolute left-[6%] top-[22%] h-14 w-14 rotate-12 border border-[#7fe3ff]/20 bg-[#7fe3ff]/5 shadow-[inset_0_0_18px_rgba(127,227,255,0.12)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-[9%] top-[16%] h-10 w-10 -rotate-6 border border-[#b9f4ff]/15 bg-[#b9f4ff]/5"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-[20%] top-[52%] h-16 w-16 rotate-6 border border-[#7fe3ff]/10 bg-[#7fe3ff]/[0.03]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-[18%] left-[16%] h-8 w-8 rotate-12 border border-[#b9f4ff]/10 bg-[#b9f4ff]/[0.04]"
        aria-hidden
      />
    </>
  );
}

function TechHuntNavbar({
  isCheckpointMode,
  checkpointLabel,
  isSyncing,
  onRefresh,
  isRefreshing,
}: {
  isCheckpointMode: boolean;
  checkpointLabel: string;
  isSyncing?: boolean;
  onRefresh?: () => void;
  isRefreshing?: boolean;
}) {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#16294a] bg-[#040918]/90 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-2 px-3 sm:h-16 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center sm:h-10 sm:w-10">
            <Image
              src="/xenith-2.0/xenith-logo.webp"
              alt="xenith logo"
              height={50}
              width={50}
            />
          </span>
          <div className="min-w-0">
            <p
              className="truncate text-[11px] uppercase leading-none tracking-[0.2em] text-[#eaf9ff] [text-shadow:0_0_10px_rgba(127,227,255,0.45)] sm:text-[13px]"
              style={{ fontFamily: PIXEL }}
            >
              Xenith
            </p>
            <p
              className="mt-1 truncate text-[8px] uppercase tracking-[0.32em] text-[#6583b0] sm:text-[9px]"
              style={{ fontFamily: UI }}
            >
              Treasure Hunt
            </p>
          </div>
        </div>

        <nav className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          {isCheckpointMode ? (
            <Badge className="hidden border-2 border-[#2c4d7d] bg-[#0a1428] text-[9px] tracking-[0.16em] text-[#9fe8ff] hover:bg-[#0a1428] sm:inline-flex" style={{ fontFamily: UI }}>
              {checkpointLabel}
            </Badge>
          ) : (
            <Button
              asChild
              variant="outline"
              className={`${MC_BTN} h-8 min-w-[68px] border-[#2c4d7d] bg-[#0a1428]/70 px-2.5 text-[9px] uppercase tracking-[0.14em] text-[#b9e8ff] hover:bg-[#122444] sm:h-9 sm:px-3`}
              style={{ fontFamily: UI }}
            >
              <Link href="#rules">Rules</Link>
            </Button>
          )}

          {isCheckpointMode && onRefresh ? (
            <Button
              type="button"
              onClick={onRefresh}
              disabled={isRefreshing}
              title="Refresh team status"
              className={`${MC_BTN} h-8 gap-1.5 border-[#2c4d7d] bg-[#0a1428] px-2.5 text-[9px] uppercase tracking-[0.12em] text-[#b9e8ff] hover:bg-[#122444] disabled:opacity-50 sm:h-9 sm:px-3`}
              style={{ fontFamily: UI }}
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`}
              />
              <span className="hidden sm:inline">
                {isRefreshing ? "Syncing" : "Refresh"}
              </span>
            </Button>
          ) : null}

          <Button
            asChild
            className={`${MC_BTN} h-8 min-w-[78px] bg-[#3fa9d6] px-2.5 text-[9px] uppercase tracking-[0.12em] text-[#03131f] hover:bg-[#63c8ef] sm:h-9 sm:px-3`}
            style={{ fontFamily: UI }}
          >
            <Link
              href={isCheckpointMode ? "/tech-hunt" : "#portal"}
            >
              {isCheckpointMode ? "Landing" : "Enter Portal"}
            </Link>
          </Button>

          {isSyncing && (
            <Badge className="ml-2 hidden border-2 border-[#1e6f57] bg-[#0c2a23] text-[8px] tracking-[0.2em] text-[#5ef2c4] hover:bg-[#0c2a23] md:inline-flex" style={{ fontFamily: UI }}>
              SYNC
            </Badge>
          )}
        </nav>
      </div>
    </header>
  );
}

function linkify(text?: string): React.ReactNode {
  if (!text) return null;
  const urlRegex = /(https?:\/\/[^\s)]+)/g;
  const nodes: Array<string | React.ReactNode> = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = urlRegex.exec(text)) !== null) {
    const idx = match.index;
    if (idx > lastIndex) nodes.push(text.slice(lastIndex, idx));
    const url = match[0];
    nodes.push(
      <a
        key={idx}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#7fe3ff] underline decoration-[#7fe3ff]/40 underline-offset-4"
      >
        {url}
      </a>,
    );
    lastIndex = idx + url.length;
  }

  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}

export default function TechHuntExperience({ route }: TechHuntExperienceProps) {
  const isCheckpointMode = Boolean(route);
  const normalizedRoute = (route || "").trim().toLowerCase();
  const emailStorageKey = normalizedRoute
    ? `techHuntEmail:${normalizedRoute}`
    : "techHuntEmail";
  const emailLockedStorageKey = normalizedRoute
    ? `techHuntEmailLocked:${normalizedRoute}`
    : "techHuntEmailLocked";
  const [secretClicks, setSecretClicks] = useState(0);
  const [email, setEmail] = useState("");
  const [rememberedEmail, setRememberedEmail] = useState("");
  const [locked, setLocked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<VerifyResponse | null>(null);
  const [challengeAnswer, setChallengeAnswer] = useState("");
  const [answerLoading, setAnswerLoading] = useState(false);
  const [answerError, setAnswerError] = useState<string | null>(null);
  const [cooldownSeconds, setCooldownSeconds] = useState(0);
  const [syncing, setSyncing] = useState(false);
  const syncProgress = useCallback(
    async (syncEmail: string) => {
      if (!route || !syncEmail) return;

      setSyncing(true);
      try {
        const res = await fetch(
          `/api/tech-hunt/verify?route=${encodeURIComponent(route)}&email=${encodeURIComponent(syncEmail)}&t=${Date.now()}`,
          { cache: "no-store" },
        );
        const data = (await res.json()) as VerifyResponse;
        if (res.ok) {
          setResponse(data);
          if (!data.questionUnlocked) {
            setAnswerError(null);
          }
        } else if (res.status === 404) {
          window.localStorage.removeItem(emailStorageKey);
          window.localStorage.removeItem(emailLockedStorageKey);
          setLocked(false);
          setRememberedEmail("");
          setResponse(data);
        }
      } catch {
        // ignore sync failures; the user can refresh manually
      } finally {
        setSyncing(false);
      }
    },
    [emailLockedStorageKey, emailStorageKey, route],
  );

  useEffect(() => {
    if (!isCheckpointMode) return;

    // reset per-route UI state before loading route-scoped persisted values
    setEmail("");
    setRememberedEmail("");
    setLocked(false);
    setResponse(null);

    const stored = window.localStorage.getItem(emailStorageKey) || "";
    const lockedStored =
      window.localStorage.getItem(emailLockedStorageKey) === "true";
    if (stored) {
      setEmail(stored);
      setRememberedEmail(stored);
      if (lockedStored) setLocked(true);
      void syncProgress(stored);
    } else if (lockedStored) {
      // inconsistent state: lock existed but no email saved — clear it
      window.localStorage.removeItem(emailLockedStorageKey);
      setLocked(false);
    }
  }, [isCheckpointMode, emailLockedStorageKey, emailStorageKey, route, syncProgress]);

  useEffect(() => {
    if (!response?.cooldownUntil) {
      setCooldownSeconds(0);
      return;
    }

    const updateCooldown = () => {
      const remaining = Math.max(
        0,
        Math.ceil(
          (new Date(response.cooldownUntil as string).getTime() - Date.now()) /
          1000,
        ),
      );
      setCooldownSeconds(remaining);
    };

    updateCooldown();
    const timer = window.setInterval(updateCooldown, 1000);
    return () => window.clearInterval(timer);
  }, [response?.cooldownUntil]);

  const revealRegistration = secretClicks >= 3;

  const checkpointLabel = useMemo(() => {
    if (!route) return "Signal awaiting";
    return route.replace(/-/g, " ").toUpperCase();
  }, [route]);

  const handleRefresh = useCallback(() => {
    const refreshEmail = rememberedEmail || email.trim();
    if (!refreshEmail) return;
    void syncProgress(refreshEmail);
  }, [email, rememberedEmail, syncProgress]);

  const handleVerify = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!route || !email.trim()) return;

    if (
      locked &&
      rememberedEmail &&
      email.trim().toLowerCase() !== rememberedEmail
    ) {
      setResponse({
        success: false,
        status: "error",
        message: `This device is locked to ${rememberedEmail}.`,
      });
      return;
    }

    setLoading(true);
    setResponse(null);
    setAnswerError(null);

    try {
      const res = await fetch("/api/tech-hunt/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ route, email: email.trim() }),
      });

      const data = (await res.json()) as VerifyResponse;
      setResponse(data);

      if (res.ok && data.success) {
        const normalized = email.trim().toLowerCase();
        window.localStorage.setItem(emailStorageKey, normalized);
        // lock this device for this checkpoint only
        window.localStorage.setItem(emailLockedStorageKey, "true");
        setRememberedEmail(normalized);
        setLocked(true);
        void syncProgress(normalized);
      }
    } catch {
      setResponse({
        success: false,
        status: "error",
        message: "Unable to reach the hunt server. Try again in a moment.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitAnswer = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    if (!route || !challengeAnswer.trim()) return;

    const answerEmail = rememberedEmail || email.trim();
    if (!answerEmail) return;

    setAnswerLoading(true);
    setAnswerError(null);

    try {
      const res = await fetch("/api/tech-hunt/submit-answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          route,
          email: answerEmail,
          answer: challengeAnswer.trim(),
        }),
      });

      const data = (await res.json()) as VerifyResponse;

      if (res.ok && data.success) {
        setResponse(data);
        setChallengeAnswer("");
        setAnswerError(null);
        void syncProgress(answerEmail);
      } else if (data.status === "incorrect_answer") {
        setAnswerError(data.message || "Incorrect answer. Try again.");
      } else {
        setResponse({
          ...data,
          status: data.status || "error",
        });
      }
    } catch {
      setAnswerError("Unable to submit answer. Try again in a moment.");
    } finally {
      setAnswerLoading(false);
    }
  };

  if (!isCheckpointMode) {
    return (
      <main className="relative min-h-screen overflow-hidden bg-[#050a1c] text-[#e6f6ff]">
        <AuroraBackdrop />

        <TechHuntNavbar
          isCheckpointMode={isCheckpointMode}
          checkpointLabel={checkpointLabel}
          isSyncing={false}
        />

        <div className="relative mx-auto max-w-7xl px-5 pb-24 pt-20 sm:px-6 md:px-16 md:pt-28">
          <section className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            <div>


              <h1 className="mt-1">
                <span className="sr-only">Xenith — The Frozen Treasure Hunt</span>
                <Image
                  src="/xenith-2.0/xenith-2.0.webp"
                  alt="Xenith"
                  width={1805}
                  height={979}
                  priority
                  className="h-auto w-full max-w-[320px] drop-shadow-[0_0_34px_rgba(127,227,255,0.35)] sm:max-w-[440px] md:max-w-[500px]"
                />
              </h1>

              <p
                className="mt-5 text-[9px] uppercase tracking-[0.42em] text-[#7fe3ff] sm:text-[11px]"
                style={{ fontFamily: PIXEL }}
              >
                The Frozen Treasure Hunt
              </p>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#93aacb] sm:text-lg">
                A Minecraft-inspired QR treasure hunt for teams carving their
                way across a frozen campus. Decode riddles, mine for hidden
                checkpoints, verify together, and reach the portal before every
                other squad.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <Button
                  asChild
                  className={`${MC_BTN} h-13 rounded-[2px] bg-[#3fa9d6] px-8 text-[14px] uppercase tracking-[0.24em] text-[#03131f] hover:bg-[#63c8ef]`}
                  style={{ fontFamily: UI }}
                >
                  <Link href="#how-it-works">
                    Enter The Hunt
                    <ArrowRight className="ml-3 h-4 w-4" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className={`${MC_BTN} h-13 rounded-[2px] border-[#2c4d7d] bg-[#0a1428]/70 px-8 text-[10px] uppercase tracking-[0.24em] text-[#b9e8ff] hover:opacity-90`}
                  style={{ fontFamily: UI }}
                >
                  <Link href="#rules">Read Rules</Link>
                </Button>
              </div>

            </div>

            <div id="portal" className={`${PANEL} scroll-mt-24 p-6 md:p-8`}>
              {/* Minecraft-style corner studs */}
              <span className="absolute -left-[3px] -top-[3px] h-2 w-2 bg-[#7fe3ff]/70" aria-hidden />
              <span className="absolute -right-[3px] -top-[3px] h-2 w-2 bg-[#7fe3ff]/70" aria-hidden />
              <span className="absolute -bottom-[3px] -left-[3px] h-2 w-2 bg-[#7fe3ff]/40" aria-hidden />
              <span className="absolute -bottom-[3px] -right-[3px] h-2 w-2 bg-[#7fe3ff]/40" aria-hidden />

              <div className="mb-5 flex items-center gap-2 text-[#7fe3ff]">
                <Terminal className="h-4 w-4" />
                <span
                  className="text-[8px] uppercase tracking-[0.26em] text-[#6f8cba]"
                  style={{ fontFamily: UI }}
                >
                  Hidden entry console
                </span>
              </div>

              <h2
                className="text-2xl uppercase text-[#eaf9ff] sm:text-3xl"
                style={{ fontFamily: PIXEL }}
              >
                Access Node
              </h2>

              <div className="mt-7 border-2 border-[#1b2f52] bg-[#040a18] p-5 shadow-[inset_0_0_30px_rgba(127,227,255,0.06)]">
                <div className="flex items-center gap-2 text-[#7fe3ff]">
                  <ChevronRight className="h-4 w-4" />
                  <span
                    className="text-[9px] uppercase tracking-[0.22em]"
                    style={{ fontFamily: UI }}
                  >
                    signal.log
                  </span>
                </div>

                <p className="mt-5 leading-7 text-[#8fa6c9]">{SECRET_COPY}</p>

                <div className="mt-6 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSecretClicks((value) => value + 1)}
                    className={`${MC_BTN} inline-flex items-center gap-3 border-[#2c4d7d] bg-[#0a1428] px-4 py-2.5 text-[9px] uppercase tracking-[0.2em] text-[#9fe8ff] hover:bg-[#122444]`}
                    style={{ fontFamily: UI }}
                  >
                    <Fingerprint className="h-4 w-4" />
                    Tap Emblem {secretClicks}/3
                  </button>

                  <div className="flex gap-1" aria-hidden>
                    {[0, 1, 2].map((slot) => (
                      <span
                        key={slot}
                        className={`h-2.5 w-2.5 border border-[#2c4d7d] ${secretClicks > slot
                          ? "bg-[#5ef2c4] shadow-[0_0_8px_#5ef2c4]"
                          : "bg-[#0a1428]"
                          }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 border-2 border-dashed border-[#22385f] bg-[#061024]/60 p-5">
                <p className="text-sm leading-relaxed text-[#7f96b9]">
                  The hidden portal should not be obvious. Discover it, then
                  continue.
                </p>

                {revealRegistration ? (
                  <Button
                    asChild
                    className={`${MC_BTN} mt-5 h-12 w-full rounded-[2px] bg-[#5ef2c4] text-[10px] uppercase tracking-[0.16em] text-[#04231b] hover:bg-[#86ffd8]`}
                    style={{ fontFamily: UI }}
                  >
                    <Link href="/registration">
                      Open Hidden Registration Portal
                    </Link>
                  </Button>
                ) : (
                  <p
                    className="mt-5 text-[9px] uppercase tracking-[0.2em] text-[#5d7aa8]"
                    style={{ fontFamily: UI }}
                  >
                    Awaiting signal pattern...
                  </p>
                )}
              </div>
            </div>
          </section>

          <section id="rules" className="mt-28 md:mt-32">
            <div className="mb-12 flex items-end justify-between gap-6">
              <div>
                <span
                  className="text-[9px] uppercase tracking-[0.28em] text-[#5d7aa8]"
                  style={{ fontFamily: UI }}
                >
                  Section_01
                </span>

                <h2
                  className="mt-3 break-words text-lg uppercase leading-tight tracking-tight text-[#eaf9ff] sm:text-2xl md:text-4xl"
                  style={{ fontFamily: PIXEL }}
                >
                  Rules Of Engagement
                </h2>
              </div>

              <div className="hidden h-px flex-1 bg-linear-to-r from-[#22385f] to-transparent md:block" />
            </div>

            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {LANDING_RULES.map((rule, index) => (
                <div
                  key={rule}
                  className="group relative border-2 border-[#1b2f52] bg-[#081123]/80 p-6 shadow-[inset_0_1px_0_rgba(185,244,255,0.08)] transition-colors duration-150 hover:border-[#3d6ea8] hover:bg-[#0b1730]/90"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="text-[9px] uppercase tracking-[0.22em] text-[#5d7aa8]"
                      style={{ fontFamily: UI }}
                    >
                      Protocol_{String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="h-2 w-2 bg-[#7fe3ff]/40 transition-colors group-hover:bg-[#7fe3ff]" />
                  </div>

                  <p className="mt-4 text-sm font-bold uppercase leading-relaxed text-[#c9ddf5]">
                    {rule}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section id="how-it-works" className="mt-28 md:mt-32">
            <div className="mb-12">
              <span
                className="text-[9px] uppercase tracking-[0.28em] text-[#5d7aa8]"
                style={{ fontFamily: UI }}
              >
                Section_02
              </span>

              <h2
                className="mt-3 break-words text-lg uppercase leading-tight tracking-tight text-[#eaf9ff] sm:text-2xl md:text-4xl"
                style={{ fontFamily: PIXEL }}
              >
                Gameplay Flow
              </h2>
            </div>

            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {EVENT_FLOW.map((step, index) => (
                <div
                  key={step}
                  className="group border-2 border-[#1b2f52] bg-[#081123]/80 p-6 shadow-[inset_0_1px_0_rgba(185,244,255,0.08)] transition-colors duration-150 hover:border-[#3d6ea8] hover:bg-[#0b1730]/90"
                >
                  <span
                    className="text-[9px] uppercase tracking-[0.22em] text-[#5d7aa8]"
                    style={{ fontFamily: UI }}
                  >
                    Step_{String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="mt-5 flex items-center gap-4">
                    <div className="grid h-10 w-10 shrink-0 place-items-center border-2 border-[#2c4d7d] bg-[#0a1428] text-[#7fe3ff] shadow-[inset_0_2px_0_rgba(185,244,255,0.15),inset_0_-3px_0_rgba(0,0,0,0.4)]">
                      <span style={{ fontFamily: PIXEL }}>{index + 1}</span>
                    </div>

                    <p className="text-base font-bold uppercase tracking-wide text-[#d9ecff]">
                      {step}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <footer className="mt-28 border-t-2 border-[#16294a] pt-8 md:mt-32">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p
                  className="text-[10px] uppercase tracking-[0.2em] text-[#7f96b9]"
                  style={{ fontFamily: UI }}
                >
                  Student Technical Council IIT Patna
                </p>

                <p
                  className="mt-2 text-[9px] uppercase tracking-[0.22em] text-[#7fe3ff]"
                  style={{ fontFamily: UI }}
                >
                  Support: stchybridiitp@gmail.com
                </p>
              </div>

              <div
                className="flex items-center gap-3 text-[9px] uppercase tracking-[0.22em] text-[#5d7aa8]"
                style={{ fontFamily: UI }}
              >
                <div className="h-2 w-2 animate-pulse bg-[#5ef2c4] shadow-[0_0_8px_#5ef2c4]" />
                Secure_Connection_Established
              </div>
            </div>
          </footer>
        </div >
      </main >
    );
  }

  const verifiedCount = response?.verifiedCount ?? 0;
  const totalMembers = response?.totalMembers ?? 0;
  const progressValue =
    totalMembers > 0 ? (verifiedCount / totalMembers) * 100 : 0;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050a1c] text-[#e6f6ff]">
      <AuroraBackdrop />

      <TechHuntNavbar
        isCheckpointMode={isCheckpointMode}
        checkpointLabel={checkpointLabel}
        isSyncing={syncing}
        onRefresh={handleRefresh}
        isRefreshing={syncing}
      />

      <div className="relative mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-2xl flex-col justify-center px-4 py-6 sm:min-h-[calc(100vh-4rem)] sm:px-6 lg:px-8">
        <div
          className="mb-4 flex items-center justify-between gap-2 text-[8px] uppercase tracking-[0.22em] text-[#7fe3ff]/90 sm:text-[9px] sm:tracking-[0.32em]"
          style={{ fontFamily: UI }}
        >
          <span className="inline-flex min-w-0 items-center gap-2 truncate pr-2">
            <Gem className="h-3.5 w-3.5 shrink-0 text-[#7fe3ff]" /> Xenith
            Treasure Hunt
          </span>
          <span className="shrink-0 text-[#5d7aa8]">{checkpointLabel}</span>
        </div>

        <Card className={`${PANEL} overflow-hidden`}>
          <div className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-transparent via-[#7fe3ff] to-transparent" />
          <CardHeader className="space-y-4 pb-3">
            <div className="flex items-center gap-2 text-[#7fe3ff]">
              <MapPin className="h-4 w-4" />
              <span
                className="text-[9px] uppercase tracking-[0.26em]"
                style={{ fontFamily: UI }}
              >
                Checkpoint detected
              </span>
            </div>
            <CardTitle
              className="break-words text-base uppercase leading-tight tracking-tight text-[#eaf9ff] sm:text-2xl md:text-3xl"
              style={{ fontFamily: PIXEL }}
            >
              Xenith Checkpoint
            </CardTitle>
            <p className="max-w-lg text-sm leading-6 text-[#93aacb] sm:text-base">
              Enter your registered email to verify at this checkpoint. The
              system will confirm your team, track progress, and unlock the next
              frozen clue when everyone is in sync.
            </p>
          </CardHeader>

          <CardContent className="space-y-5 pb-6">
            <form onSubmit={handleVerify} className="space-y-3">
              <label
                className="block text-sm font-medium text-[#b9e8ff]"
                htmlFor="tech-hunt-email"
              >
                Registered email
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Input
                  id="tech-hunt-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  disabled={locked}
                  placeholder="Enter your College email ID"
                  className="h-13 w-full rounded-[2px] border-2 border-[#22385f] bg-[#040a18] px-4 text-base text-[#e6f6ff] placeholder:text-[#4f678a] focus-visible:border-[#3d6ea8] focus-visible:ring-[#3d6ea8]/40"
                  autoComplete="email"
                />
                <Button
                  type="submit"
                  disabled={
                    loading ||
                    !email.trim() ||
                    (locked && email.trim().toLowerCase() !== rememberedEmail)
                  }
                  className={`${MC_BTN} h-13 shrink-0 rounded-[2px] bg-[#3fa9d6] px-7 text-[10px] uppercase tracking-[0.14em] text-[#03131f] hover:bg-[#63c8ef] disabled:opacity-50`}
                  style={{ fontFamily: UI }}
                >
                  {loading ? "Verifying..." : "Verify Identity"}
                </Button>
              </div>
            </form>

            {response?.teamName ? (
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#b9e8ff]">
                <span
                  className="uppercase tracking-[0.24em] text-[#5d7aa8]"
                  style={{ fontFamily: UI }}
                >
                  Matched team
                </span>
                <Badge className="rounded-[2px] border-2 border-[#2c4d7d] bg-[#0a1428] text-[10px] text-[#9fe8ff] hover:bg-[#0a1428]">
                  {response.teamName}
                </Badge>
              </div>
            ) : null}

            {rememberedEmail ? (
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#7f96b9]">
                <span
                  className="uppercase tracking-[0.24em] text-[#5d7aa8]"
                  style={{ fontFamily: UI }}
                >
                  Last email
                </span>
                <Badge
                  variant="secondary"
                  className="rounded-[2px] bg-[#0a1428] text-[#b9e8ff]"
                >
                  {rememberedEmail}
                </Badge>
              </div>
            ) : null}

            <div className="border-2 border-[#1b2f52] bg-[#040a18] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-[#b9e8ff]">
                <span>Verification status</span>
                <div className="flex items-center gap-2">
                  <span className="text-[#93aacb]">
                    {verifiedCount}/{totalMembers || "?"} verified
                  </span>
                  <button
                    type="button"
                    onClick={handleRefresh}
                    disabled={syncing || (!rememberedEmail && !email.trim())}
                    title="Refresh team status"
                    className={`${MC_BTN} inline-flex items-center gap-1.5 border-[#2c4d7d] bg-[#0a1428] px-2 py-1 text-[9px] uppercase tracking-[0.1em] text-[#b9e8ff] hover:bg-[#122444] disabled:cursor-not-allowed disabled:opacity-40`}
                    style={{ fontFamily: UI }}
                  >
                    <RefreshCw
                      className={`h-3 w-3 ${syncing ? "animate-spin" : ""}`}
                    />
                    {syncing ? "Syncing" : "Refresh"}
                  </button>
                </div>
              </div>
              <div className="mt-3 h-2 overflow-hidden border border-[#22385f] bg-[#0a1428]">
                <div
                  className="h-full bg-linear-to-r from-[#2f6f9e] via-[#5ec8f5] to-[#b9f4ff] transition-all"
                  style={{ width: `${Math.min(100, progressValue)}%` }}
                />
              </div>
            </div>

            {response?.members && response.members.length > 0 ? (
              <div className="space-y-3 border-2 border-[#1b2f52] bg-[#040a18] p-4">
                <div
                  className="flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-[#6f8cba]"
                  style={{ fontFamily: UI }}
                >
                  <Users className="h-3.5 w-3.5" />
                  <span>Team Members Status</span>
                </div>
                <div className="grid gap-2">
                  {response.members.map((m) => (
                    <div
                      key={m.email}
                      className="flex items-center justify-between border border-[#16294a] bg-[#081123] p-2.5 text-sm"
                    >
                      <div className="flex flex-col">
                        <span className="font-medium text-[#c9ddf5]">
                          {m.name}
                        </span>
                      </div>
                      {m.verified ? (
                        <Badge className="rounded-[2px] bg-[#0c2a23] text-[9px] text-[#5ef2c4] hover:bg-[#0c2a23]" style={{ fontFamily: UI }}>
                          Verified
                        </Badge>
                      ) : (
                        <Badge
                          variant="outline"
                          className="rounded-[2px] border-[#22385f] text-[9px] text-[#5d7aa8]"
                          style={{ fontFamily: UI }}
                        >
                          Pending
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {response?.questionUnlocked ? (
              <div className="relative overflow-hidden rounded-[2px] border-2 border-[#2d5c8c] bg-[radial-gradient(circle_at_50%_-10%,rgba(127,227,255,0.22),transparent_55%),linear-gradient(180deg,#071331_0%,#050b1c_100%)] p-4 shadow-[0_0_50px_rgba(127,227,255,0.16),inset_0_1px_0_rgba(185,244,255,0.14)] sm:p-5">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(185,244,255,0.16),transparent_40%)]" />
                <div className="relative space-y-4">
                  <div
                    className="flex items-center gap-2 text-[9px] uppercase tracking-[0.26em] text-[#7fe3ff]"
                    style={{ fontFamily: UI }}
                  >
                    <Sparkles className="h-4 w-4" />
                    Mission challenge unlocked
                  </div>
                  <div>
                    <p
                      className="text-lg uppercase text-[#eaf9ff] sm:text-xl"
                      style={{ fontFamily: PIXEL }}
                    >
                      Solve to claim the next clue
                    </p>
                    <p className="mt-2 text-sm text-[#93aacb]">
                      The answer stays server-side. Only the final verifier can
                      move this checkpoint forward.
                    </p>
                  </div>

                  <div className="border-2 border-[#22385f] bg-[#040a18]/80 p-4">
                    <p
                      className="text-[9px] uppercase tracking-[0.26em] text-[#6f8cba]"
                      style={{ fontFamily: UI }}
                    >
                      Challenge prompt
                    </p>
                    {/* normalize image path (strip leading public/ if present) */}
                    {(() => {
                      const raw = response?.imageUrl || null;
                      const imageSrc = raw
                        ? raw.startsWith("http")
                          ? raw
                          : raw.replace(/^\/?public\//, "/")
                        : null;

                      return (
                        <>
                          {imageSrc ? (
                            <div className="mt-3">
                              <Image
                                src={imageSrc}
                                height={200}
                                width={200}
                                alt="challenge"
                                className="max-h-64 w-auto rounded-[2px] border border-[#2d5c8c] [image-rendering:pixelated]"
                              />
                            </div>
                          ) : null}

                          <p className="mt-3 text-base leading-8 text-[#d9ecff] sm:text-lg">
                            {linkify(response?.question || "")}
                          </p>
                        </>
                      );
                    })()}

                    <form
                      onSubmit={handleSubmitAnswer}
                      className="mt-5 space-y-3"
                    >
                      <Input
                        id="tech-hunt-answer"
                        value={challengeAnswer}
                        onChange={(event) => {
                          setChallengeAnswer(event.target.value);
                          if (answerError) setAnswerError(null);
                        }}
                        placeholder="Enter answer"
                        autoComplete="off"
                        className="h-12 rounded-[2px] border-2 border-[#22385f] bg-[#040a18] text-base text-[#e6f6ff] placeholder:text-[#4f678a] focus-visible:border-[#3d6ea8] focus-visible:ring-[#3d6ea8]/40"
                      />
                      {answerError ? (
                        <p className="flex items-center gap-2 rounded-[2px] border border-[#7a2a3a] bg-[#2a0d15]/80 px-3 py-2 text-sm text-[#ffd4dc]">
                          <ShieldAlert className="h-4 w-4 shrink-0 text-[#ff7d96]" />
                          {answerError}
                        </p>
                      ) : null}
                      <Button
                        type="submit"
                        disabled={answerLoading || !challengeAnswer.trim()}
                        className={`${MC_BTN} h-12 w-full rounded-[2px] bg-[#5ef2c4] text-[10px] uppercase tracking-[0.16em] text-[#04231b] hover:bg-[#86ffd8] disabled:opacity-50`}
                        style={{ fontFamily: UI }}
                      >
                        {answerLoading ? "Submitting..." : "Submit answer"}
                        <ArrowRight className="ml-3 h-4 w-4" />
                      </Button>
                    </form>
                  </div>
                </div>
              </div>
            ) : null}

            {response?.status === "waiting" ? (
              <div className="rounded-[2px] border-2 border-[#2d5c8c] bg-[#0a1b33]/80 p-4 text-[#d9ecff]">
                <p className="flex items-center gap-2 font-medium">
                  <Clock3 className="h-4 w-4 text-[#7fe3ff]" /> Waiting for
                  remaining teammates...
                </p>
                <p className="mt-2 text-sm text-[#93aacb]">
                  Keep the team together. Once all members verify, the next clue
                  will unlock automatically. Current progress:{" "}
                  {response.verifiedCount}/{response.totalMembers}.
                </p>
              </div>
            ) : null}

            {response?.status === "cooldown" ? (
              <div className="rounded-[2px] border-2 border-[#7a5a22] bg-[#2a1f0b]/80 p-4 text-[#ffe1b0]">
                <p className="flex items-center gap-2 font-medium">
                  <ShieldAlert className="h-4 w-4 text-[#ffb65c]" /> Wrong path
                  detected.
                </p>
                <p className="mt-2 text-sm text-[#e8c99a]">
                  Return and decode carefully.
                </p>
                <div className="mt-3 text-lg font-semibold" style={{ fontFamily: UI }}>
                  Retry in 00:{String(cooldownSeconds).padStart(2, "0")}
                </div>
              </div>
            ) : null}

            {response?.status === "wrong_route" ? (
              <div className="rounded-[2px] border-2 border-[#7a2a3a] bg-[#2a0d15]/80 p-4 text-[#ffd4dc]">
                <p className="flex items-center gap-2 font-medium">
                  <ShieldAlert className="h-4 w-4 text-[#ff7d96]" /> Wrong path
                  detected.
                </p>
                <p className="mt-2 text-sm text-[#e8a9b7]">
                  Return and decode carefully.
                </p>
              </div>
            ) : null}

            {response?.status === "not_all_verified" ? (
              <div className="rounded-[2px] border-2 border-[#7a5a22] bg-[#2a1f0b]/80 p-4 text-[#ffe1b0]">
                <p className="flex items-center gap-2 font-medium">
                  <Users className="h-4 w-4 text-[#ffb65c]" /> Team checkpoint
                  not ready.
                </p>
                <p className="mt-2 text-sm text-[#e8c99a]">
                  {response.message ||
                    "Not all team members have verified on the current checkpoint. All members must verify before progression."}
                </p>
                <p className="mt-3 text-sm font-medium">
                  Current progress: {response.verifiedCount}/
                  {response.totalMembers} members verified
                </p>
              </div>
            ) : null}

            {response?.status === "duplicate" ? (
              <div className="rounded-[2px] border-2 border-[#1b2f52] bg-[#081123] p-4 text-[#b9e8ff]">
                <p className="flex items-center gap-2 font-medium">
                  <Fingerprint className="h-4 w-4 text-[#7fe3ff]" /> This member
                  has already verified this checkpoint.
                </p>
              </div>
            ) : null}

            {response?.status === "event_inactive" ? (
              <div className="rounded-[2px] border-2 border-[#1b2f52] bg-[#081123] p-4 text-[#b9e8ff]">
                <p className="flex items-center gap-2 font-medium">
                  <Terminal className="h-4 w-4 text-[#7fe3ff]" /> The hunt is not
                  active right now.
                </p>
              </div>
            ) : null}

            {response?.status === "level_completed" ||
              response?.status === "completed" ? (
              <div className="space-y-3 rounded-[2px] border-2 border-[#1e6f57] bg-[#0c2a23]/70 p-4 text-[#d4fff2]">
                <p className="flex items-center gap-2 text-lg font-semibold">
                  <CheckCircle2 className="h-5 w-5 text-[#5ef2c4]" />
                  {response.status === "completed"
                    ? "Treasure Hunt Completed"
                    : "Level Completed"}
                </p>
                {response.teamName ? (
                  <p className="text-sm text-[#a9e8d6]">
                    Team {response.teamName} is moving forward.
                  </p>
                ) : null}
                {response.verifiedCount !== undefined &&
                  response.totalMembers !== undefined ? (
                  <p className="text-sm text-[#a9e8d6]">
                    Verified {response.verifiedCount}/{response.totalMembers}{" "}
                    members at this level.
                  </p>
                ) : null}
                {response.clue || response.nextClue ? (
                  <div className="border-2 border-[#1e6f57] bg-[#040a18]/70 p-4">
                    <p
                      className="text-[9px] uppercase tracking-[0.26em] text-[#5ef2c4]/80"
                      style={{ fontFamily: UI }}
                    >
                      Next clue
                    </p>
                    <p className="mt-2 whitespace-pre-line text-base leading-8 text-[#d4fff2] sm:text-lg">
                      {response.clue || response.nextClue}
                    </p>
                  </div>
                ) : null}
                {response.completedAt ? (
                  <p className="text-xs text-[#8fd8c4]">
                    Completed at{" "}
                    {new Date(response.completedAt).toLocaleString()}
                  </p>
                ) : null}
              </div>
            ) : null}

            {response?.message && response.status === "error" ? (
              <div className="rounded-[2px] border-2 border-[#1b2f52] bg-[#081123] p-4 text-[#b9e8ff]">
                {response.message}
              </div>
            ) : null}

            <div className="grid gap-3 sm:grid-cols-2">
              <Card className="rounded-[2px] border-2 border-[#1b2f52] bg-[#081123]">
                <CardContent className="flex items-center gap-3 p-4">
                  <Trophy className="h-5 w-5 text-[#7fe3ff]" />
                  <div>
                    <p
                      className="text-[8px] uppercase tracking-[0.26em] text-[#5d7aa8]"
                      style={{ fontFamily: UI }}
                    >
                      Status
                    </p>
                    <p className="text-sm text-[#c9ddf5]">
                      {response?.status === "completed"
                        ? "Finished"
                        : response?.status === "question_unlocked"
                          ? "Challenge live"
                          : response?.status === "level_completed"
                            ? "Unlocked"
                            : response?.status === "waiting"
                              ? "In sync"
                              : "Ready"}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-[2px] border-2 border-[#1b2f52] bg-[#081123]">
                <CardContent className="flex items-center gap-3 p-4">
                  <Copy className="h-5 w-5 text-[#7fe3ff]" />
                  <div>
                    <p
                      className="text-[8px] uppercase tracking-[0.26em] text-[#5d7aa8]"
                      style={{ fontFamily: UI }}
                    >
                      Checkpoint
                    </p>
                    <p className="text-sm text-[#c9ddf5]">{checkpointLabel}</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div
              className="flex flex-col gap-1.5 text-[8px] uppercase tracking-[0.16em] text-[#5d7aa8] sm:flex-row sm:items-center sm:justify-between sm:gap-3"
              style={{ fontFamily: UI }}
            >
              <span>Backend remains the single source of truth.</span>
              <span className="sm:text-right">
                Do not leave the page unless the clue tells you to.
              </span>
            </div>
          </CardContent>
        </Card>

        <div
          className="mt-4 flex items-center justify-between text-[8px] uppercase tracking-[0.22em] text-[#5d7aa8]"
          style={{ fontFamily: UI }}
        >
          <Link
            href="/tech-hunt"
            className="inline-flex items-center gap-2 transition-colors duration-150 hover:text-[#7fe3ff]"
          >
            <ChevronRight className="h-3.5 w-3.5 rotate-180" /> Landing page
          </Link>
          <span className="inline-flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-[#7fe3ff]" /> Immersive but
            fast
          </span>
        </div>
      </div>
    </main>
  );
}
