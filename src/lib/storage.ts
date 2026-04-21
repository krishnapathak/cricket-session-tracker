import type { Player, Session } from "@/lib/types";

const STORAGE_VERSION = "v1";
const PLAYERS_KEY = `cst_players_${STORAGE_VERSION}`;
const ACTIVE_SESSION_KEY = `cst_active_session_${STORAGE_VERSION}`;
const SESSION_HISTORY_KEY = `cst_session_history_${STORAGE_VERSION}`;

function canUseStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function getParsed<T>(key: string, fallback: T): T {
  if (!canUseStorage()) return fallback;
  const raw = window.localStorage.getItem(key);
  if (!raw) return fallback;

  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function setStringified<T>(key: string, value: T): void {
  if (!canUseStorage()) return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function getPlayers(): Player[] {
  return getParsed<Player[]>(PLAYERS_KEY, []);
}

export function savePlayers(players: Player[]): void {
  setStringified(PLAYERS_KEY, players);
}

export function getActiveSession(): Session | null {
  return getParsed<Session | null>(ACTIVE_SESSION_KEY, null);
}

export function saveActiveSession(session: Session | null): void {
  if (!canUseStorage()) return;
  if (!session) {
    window.localStorage.removeItem(ACTIVE_SESSION_KEY);
    return;
  }

  setStringified(ACTIVE_SESSION_KEY, session);
}

export function getSessionHistory(): Session[] {
  return getParsed<Session[]>(SESSION_HISTORY_KEY, []);
}

export function pushSessionToHistory(session: Session): void {
  const history = getSessionHistory();
  setStringified(SESSION_HISTORY_KEY, [session, ...history]);
}
