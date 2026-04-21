"use client";

import Link from "next/link";
import { ArrowRight, Play, Plus, Save, Users } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { SectionCard } from "@/components/section-card";
import { createSession } from "@/lib/session";
import { getActiveSession, getPlayers, saveActiveSession, savePlayers } from "@/lib/storage";
import type { Player } from "@/lib/types";

const PLAYER_LIMIT = 12;

export default function Home() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [newPlayerName, setNewPlayerName] = useState("");
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState("");

  useEffect(() => {
    const loadedPlayers = getPlayers();
    const session = getActiveSession();
    const timeoutId = globalThis.setTimeout(() => {
      setPlayers(loadedPlayers);
      setActiveSessionId(session?.id ?? null);
    }, 0);

    return () => globalThis.clearTimeout(timeoutId);
  }, []);

  const canStartSession = players.length >= 2;
  const playerCountLabel = useMemo(
    () => `${players.length}/${PLAYER_LIMIT} players`,
    [players.length],
  );

  function addPlayer() {
    const name = newPlayerName.trim();
    if (!name || players.length >= PLAYER_LIMIT) return;

    const now = new Date().toISOString();
    const next = [
      ...players,
      { id: crypto.randomUUID(), name, createdAt: now, updatedAt: now },
    ];

    savePlayers(next);
    setPlayers(next);
    setNewPlayerName("");
  }

  function removePlayer(playerId: string) {
    const next = players.filter((player) => player.id !== playerId);
    savePlayers(next);
    setPlayers(next);
  }

  function startEdit(player: Player) {
    setEditingId(player.id);
    setEditingName(player.name);
  }

  function saveEdit(playerId: string) {
    const name = editingName.trim();
    if (!name) return;

    const next = players.map((player) =>
      player.id === playerId
        ? { ...player, name, updatedAt: new Date().toISOString() }
        : player,
    );
    savePlayers(next);
    setPlayers(next);
    setEditingId(null);
    setEditingName("");
  }

  function startSession() {
    if (!canStartSession) return;
    const session = createSession(players);
    saveActiveSession(session);
    setActiveSessionId(session.id);
  }

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-4 px-4 py-6 sm:px-6">
      <header className="rounded-2xl border border-emerald-500/20 bg-gradient-to-r from-emerald-900/70 to-amber-600/20 p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200/75">
          Practice Dashboard
        </p>
        <h1 className="mt-1 text-2xl font-bold text-emerald-50">
          Cricket Session Tracker
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-emerald-100/75">
          Set up your squad, launch session mode, and score batting + bowling performance in real time.
        </p>
      </header>

      <SectionCard
        title="Player Management"
        subtitle="Add or edit players before starting session mode."
        rightSlot={
          <span className="rounded-full bg-emerald-400/20 px-2 py-1 text-xs text-emerald-100">
            {playerCountLabel}
          </span>
        }
      >
        <div className="mb-4 flex gap-2">
          <input
            value={newPlayerName}
            onChange={(event) => setNewPlayerName(event.target.value)}
            placeholder="Player name"
            className="flex-1 rounded-lg border border-emerald-400/20 bg-emerald-950/60 px-3 py-2 text-sm outline-none ring-emerald-400/40 focus:ring"
          />
          <button
            type="button"
            onClick={addPlayer}
            className="inline-flex items-center gap-1 rounded-lg bg-emerald-500 px-3 py-2 text-sm font-semibold text-emerald-950 hover:bg-emerald-400"
          >
            <Plus className="h-4 w-4" />
            Add
          </button>
        </div>

        <div className="space-y-2">
          {players.length === 0 ? (
            <p className="rounded-lg border border-emerald-400/20 bg-emerald-900/20 p-3 text-sm text-emerald-100/80">
              No players added yet.
            </p>
          ) : null}

          {players.map((player) => (
            <div
              key={player.id}
              className="flex items-center justify-between rounded-lg border border-emerald-500/20 bg-emerald-900/20 px-3 py-2"
            >
              {editingId === player.id ? (
                <input
                  value={editingName}
                  onChange={(event) => setEditingName(event.target.value)}
                  className="mr-2 flex-1 rounded-md border border-emerald-400/20 bg-emerald-950/60 px-2 py-1 text-sm outline-none ring-emerald-400/40 focus:ring"
                />
              ) : (
                <p className="text-sm font-medium text-emerald-50">{player.name}</p>
              )}

              <div className="flex gap-2 text-xs">
                {editingId === player.id ? (
                  <button
                    type="button"
                    onClick={() => saveEdit(player.id)}
                    className="inline-flex items-center gap-1 rounded-md bg-amber-400 px-2 py-1 font-semibold text-amber-950"
                  >
                    <Save className="h-3 w-3" />
                    Save
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => startEdit(player)}
                    className="rounded-md border border-emerald-400/30 px-2 py-1 font-semibold text-emerald-100"
                  >
                    Edit
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => removePlayer(player.id)}
                  className="rounded-md border border-red-400/40 px-2 py-1 font-semibold text-red-200"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="Setup Session"
        subtitle="All players currently added are included in the session."
      >
        <div className="grid gap-2 sm:grid-cols-2">
          <button
            type="button"
            disabled={!canStartSession}
            onClick={startSession}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-bold text-emerald-950 disabled:cursor-not-allowed disabled:bg-emerald-900/50 disabled:text-emerald-100/50"
          >
            <Play className="h-4 w-4" />
            Start New Session
          </button>
          <Link
            href="/session"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-950/40 px-4 py-3 text-sm font-semibold text-emerald-100"
          >
            Continue Session
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/report"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-400/30 bg-amber-900/20 px-4 py-3 text-sm font-semibold text-amber-100 sm:col-span-2"
          >
            <Users className="h-4 w-4" />
            Open Post-Session Reports
          </Link>
        </div>
        {canStartSession ? null : (
          <p className="mt-3 text-xs text-amber-100/80">
            Add at least 2 players to begin.
          </p>
        )}
        {activeSessionId ? (
          <p className="mt-3 text-xs text-emerald-100/75">
            Active session detected. Continue scoring any time.
          </p>
        ) : null}
      </SectionCard>
    </main>
  );
}
