"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  Flag,
  ShieldAlert,
  Target,
  Trophy,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { Leaderboard } from "@/components/leaderboard";
import { SectionCard } from "@/components/section-card";
import { formatOversFromBalls } from "@/lib/format";
import {
  completeSession,
  withBattingRuns,
  withBowlingEvent,
  withConductPenalty,
  withDismissal,
} from "@/lib/session";
import { computeLeaderboard, getProgressSummary } from "@/lib/stats";
import {
  getActiveSession,
  getPlayers,
  pushSessionToHistory,
  saveActiveSession,
} from "@/lib/storage";
import type { BattingEvent, Delivery, Player, Session } from "@/lib/types";

const RUN_BUTTONS: BattingEvent["runs"][] = [0, 1, 2, 3, 4, 6];
const BOWLING_ACTIONS: Array<{ label: string; outcome: Delivery["outcome"] }> = [
  { label: "Good Ball (+1)", outcome: "good" },
  { label: "Bad Ball (0)", outcome: "bad" },
  { label: "Wicket on Good Ball (+2)", outcome: "wicket_good_ball" },
  { label: "Wicket on Bad Ball (+1)", outcome: "wicket_bad_ball" },
];

export default function SessionPage() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [session, setSession] = useState<Session | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const loadedPlayers = getPlayers();
    const loadedSession = getActiveSession();
    const timeoutId = globalThis.setTimeout(() => {
      setPlayers(loadedPlayers);
      setSession(loadedSession);
    }, 0);

    return () => globalThis.clearTimeout(timeoutId);
  }, []);

  const participantPlayers = useMemo(
    () =>
      players.filter((player) => session?.participantIds.includes(player.id) ?? false),
    [players, session],
  );
  const activeBatterId = session?.activeBatterId ?? participantPlayers[0]?.id;
  const activeBowlerId =
    session?.activeBowlerId ??
    participantPlayers.find((player) => player.id !== activeBatterId)?.id;

  const leaderboard = useMemo(() => {
    if (!session) return [];
    return computeLeaderboard(session, players);
  }, [players, session]);

  function updateSession(next: Session) {
    saveActiveSession(next);
    setSession(next);
  }

  function handleBowling(outcome: Delivery["outcome"]) {
    if (!session || !activeBatterId || !activeBowlerId) return;
    if (activeBatterId === activeBowlerId) {
      setMessage("Batter and bowler must be different players.");
      return;
    }
    setMessage(null);
    updateSession(
      withBowlingEvent(session, {
        outcome,
        batterId: activeBatterId,
        bowlerId: activeBowlerId,
      }),
    );
  }

  function handleRuns(runs: BattingEvent["runs"]) {
    if (!session || !activeBatterId) return;
    setMessage(null);
    updateSession(withBattingRuns(session, { batterId: activeBatterId, runs }));
  }

  function handleDismissal() {
    if (!session || !activeBatterId) return;
    setMessage(null);
    updateSession(withDismissal(session, activeBatterId));
  }

  function handleArgument() {
    if (!session || !activeBatterId) return;
    setMessage(null);
    updateSession(withConductPenalty(session, activeBatterId));
  }

  function endSession() {
    if (!session) return;
    const completed = completeSession(session);
    pushSessionToHistory(completed);
    saveActiveSession(null);
    setSession(null);
  }

  if (!session) {
    return (
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-4 px-4 py-6 sm:px-6">
        <SectionCard title="No Active Session" subtitle="Start one from setup first.">
          <div className="flex flex-wrap gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-emerald-950"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Setup
            </Link>
            <Link
              href="/report"
              className="rounded-lg border border-emerald-400/30 px-4 py-2 text-sm text-emerald-100"
            >
              View Reports
            </Link>
          </div>
        </SectionCard>
      </main>
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-4 px-4 py-6 sm:px-6">
      <header className="rounded-2xl border border-emerald-500/20 bg-emerald-900/40 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-emerald-200/80">
              Session Mode
            </p>
            <h1 className="text-xl font-bold text-emerald-50">{session.name}</h1>
          </div>
          <div className="flex gap-2">
            <Link
              href="/"
              className="rounded-lg border border-emerald-400/30 px-3 py-2 text-xs font-semibold text-emerald-100"
            >
              Setup
            </Link>
            <button
              type="button"
              onClick={endSession}
              className="rounded-lg bg-amber-400 px-3 py-2 text-xs font-bold text-amber-950"
            >
              End Session
            </button>
          </div>
        </div>
      </header>

      {message ? (
        <p className="inline-flex items-center gap-2 rounded-lg border border-red-400/40 bg-red-900/30 p-3 text-sm text-red-100">
          <AlertTriangle className="h-4 w-4" />
          {message}
        </p>
      ) : null}

      <SectionCard title="Active Players" subtitle="Choose who is batting and bowling.">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="space-y-1 text-sm">
            <span className="text-emerald-100/80">Batter</span>
            <select
              value={activeBatterId}
              onChange={(event) =>
                updateSession({ ...session, activeBatterId: event.target.value })
              }
              className="w-full rounded-lg border border-emerald-400/20 bg-emerald-950/60 px-3 py-2"
            >
              {participantPlayers.map((player) => (
                <option key={player.id} value={player.id}>
                  {player.name}
                </option>
              ))}
            </select>
          </label>
          <label className="space-y-1 text-sm">
            <span className="text-emerald-100/80">Bowler</span>
            <select
              value={activeBowlerId}
              onChange={(event) =>
                updateSession({ ...session, activeBowlerId: event.target.value })
              }
              className="w-full rounded-lg border border-emerald-400/20 bg-emerald-950/60 px-3 py-2"
            >
              {participantPlayers.map((player) => (
                <option key={player.id} value={player.id}>
                  {player.name}
                </option>
              ))}
            </select>
          </label>
        </div>
      </SectionCard>

      <SectionCard title="Bowling Actions" subtitle="Tap for each delivered ball.">
        <div className="grid gap-2 sm:grid-cols-2">
          {BOWLING_ACTIONS.map((action) => (
            <button
              key={action.outcome}
              type="button"
              onClick={() => handleBowling(action.outcome)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-3 py-3 text-sm font-bold text-emerald-950 hover:bg-emerald-400"
            >
              <Target className="h-4 w-4" />
              {action.label}
            </button>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Batting Actions" subtitle="Log runs and dismissal deductions.">
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {RUN_BUTTONS.map((runs) => (
            <button
              key={runs}
              type="button"
              onClick={() => handleRuns(runs)}
              className="rounded-xl bg-emerald-800/80 px-3 py-3 text-sm font-semibold text-emerald-50"
            >
              +{runs}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={handleDismissal}
          className="mt-3 inline-flex items-center gap-2 rounded-xl bg-red-500 px-4 py-2 text-sm font-bold text-red-50"
        >
          <Flag className="h-4 w-4" />
          Dismissal (-5)
        </button>
      </SectionCard>

      <SectionCard title="Conduct Rule" subtitle="Apply sportsmanship penalty instantly.">
        <button
          type="button"
          onClick={handleArgument}
          className="inline-flex items-center gap-2 rounded-xl border border-amber-400/40 bg-amber-700/20 px-4 py-2 text-sm font-semibold text-amber-100"
        >
          <ShieldAlert className="h-4 w-4" />
          Argument (-2 to active batter)
        </button>
      </SectionCard>

      <SectionCard
        title="Live Leaderboard"
        subtitle="All-rounder ranking updates after every event."
        rightSlot={<Trophy className="h-5 w-5 text-amber-300" />}
      >
        <Leaderboard rows={leaderboard} compact />
      </SectionCard>

      <SectionCard title="Progress Snapshot" subtitle="10 overs target for batting and bowling.">
        <div className="grid gap-2 sm:grid-cols-2">
          {participantPlayers.map((player) => {
            const progress = getProgressSummary(session, player.id);
            return (
              <article
                key={player.id}
                className="rounded-lg border border-emerald-400/20 bg-emerald-950/40 p-3 text-xs"
              >
                <div className="mb-1 flex items-center justify-between">
                  <p className="font-semibold text-emerald-50">{player.name}</p>
                  <Check className="h-4 w-4 text-emerald-300" />
                </div>
                <p className="text-emerald-100/80">
                  Batting: {formatOversFromBalls(progress.battingBalls)} / 10.0 overs
                </p>
                <p className="text-emerald-100/80">
                  Bowling: {formatOversFromBalls(progress.bowlingBalls)} / 10.0 overs
                </p>
              </article>
            );
          })}
        </div>
      </SectionCard>
    </main>
  );
}
