"use client";

import Link from "next/link";
import { ArrowLeft, CalendarClock, FileText } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { Leaderboard } from "@/components/leaderboard";
import { SectionCard } from "@/components/section-card";
import { formatPercentage, formatStrikeRate } from "@/lib/format";
import { computeLeaderboard } from "@/lib/stats";
import { getPlayers, getSessionHistory } from "@/lib/storage";
import type { Player, Session } from "@/lib/types";

export default function ReportPage() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [history, setHistory] = useState<Session[]>([]);
  const [selectedSessionId, setSelectedSessionId] = useState<string>("");

  useEffect(() => {
    const loadedPlayers = getPlayers();
    const loadedHistory = getSessionHistory();
    const timeoutId = globalThis.setTimeout(() => {
      setPlayers(loadedPlayers);
      setHistory(loadedHistory);
      setSelectedSessionId(loadedHistory[0]?.id ?? "");
    }, 0);

    return () => globalThis.clearTimeout(timeoutId);
  }, []);

  const selectedSession = useMemo(
    () => history.find((session) => session.id === selectedSessionId) ?? null,
    [history, selectedSessionId],
  );

  const leaderboard = useMemo(() => {
    if (!selectedSession) return [];
    return computeLeaderboard(selectedSession, players);
  }, [players, selectedSession]);

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-4 px-4 py-6 sm:px-6">
      <header className="rounded-2xl border border-amber-400/20 bg-amber-700/10 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-amber-100/70">
              Post Session Summary
            </p>
            <h1 className="text-xl font-bold text-emerald-50">Session Reports</h1>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/30 px-3 py-2 text-xs font-semibold text-emerald-100"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Setup
          </Link>
        </div>
      </header>

      <SectionCard
        title="Select Session"
        subtitle="Review any completed practice session from local history."
      >
        {history.length === 0 ? (
          <p className="rounded-lg border border-emerald-400/20 bg-emerald-900/20 p-3 text-sm text-emerald-100/80">
            No completed sessions yet. End a live session to create a report.
          </p>
        ) : (
          <select
            value={selectedSessionId}
            onChange={(event) => setSelectedSessionId(event.target.value)}
            className="w-full rounded-lg border border-emerald-400/20 bg-emerald-950/60 px-3 py-2 text-sm"
          >
            {history.map((session) => (
              <option key={session.id} value={session.id}>
                {new Date(session.startedAt).toLocaleString()} - {session.name}
              </option>
            ))}
          </select>
        )}
      </SectionCard>

      {selectedSession ? (
        <>
          <SectionCard
            title="All-Rounder Ranking"
            subtitle="Combined batting, bowling, and conduct scoring."
          >
            <Leaderboard rows={leaderboard} />
          </SectionCard>

          <SectionCard title="Detailed Stats" subtitle="Bowling and batting breakdown by player.">
            <div className="space-y-2">
              {leaderboard.map(({ player, stats }) => (
                <article
                  key={player.id}
                  className="rounded-xl border border-emerald-400/20 bg-emerald-900/20 p-3"
                >
                  <p className="mb-2 text-sm font-semibold text-emerald-50">{player.name}</p>
                  <div className="grid gap-2 text-xs text-emerald-100/85 sm:grid-cols-3">
                    <span>Runs: {stats.batting.runs}</span>
                    <span>Net Bat: {stats.batting.netBattingScore}</span>
                    <span>Dismissals: {stats.batting.dismissals}</span>
                    <span>Good Balls: {stats.bowling.goodBalls}</span>
                    <span>Wickets: {stats.bowling.wickets}</span>
                    <span>Good %: {formatPercentage(stats.bowling.goodBallPercentage)}</span>
                    <span>
                      Bowling Strike Rate:{" "}
                      {formatStrikeRate(stats.bowling.strikeRateBallsPerWicket)}
                    </span>
                    <span>Arguments: {stats.conduct.arguments}</span>
                    <span>Total Score: {stats.allRounderScore}</span>
                  </div>
                </article>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Session Snapshot" subtitle="Session-level metadata.">
            <div className="grid gap-2 text-sm sm:grid-cols-2">
              <p className="inline-flex items-center gap-2 rounded-lg bg-emerald-900/30 p-3 text-emerald-100/80">
                <CalendarClock className="h-4 w-4" />
                Started: {new Date(selectedSession.startedAt).toLocaleString()}
              </p>
              <p className="inline-flex items-center gap-2 rounded-lg bg-emerald-900/30 p-3 text-emerald-100/80">
                <FileText className="h-4 w-4" />
                Completed: {new Date(selectedSession.endedAt ?? selectedSession.startedAt).toLocaleString()}
              </p>
            </div>
          </SectionCard>
        </>
      ) : null}
    </main>
  );
}
