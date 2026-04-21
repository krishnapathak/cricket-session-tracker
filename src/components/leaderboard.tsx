import { Medal } from "lucide-react";

import { formatPercentage, formatStrikeRate } from "@/lib/format";
import type { Player, PlayerSessionStats } from "@/lib/types";

type LeaderboardRow = {
  player: Player;
  stats: PlayerSessionStats;
};

type LeaderboardProps = {
  rows: LeaderboardRow[];
  compact?: boolean;
};

export function Leaderboard({ rows, compact = false }: LeaderboardProps) {
  if (!rows.length) {
    return (
      <div className="rounded-xl border border-emerald-400/20 bg-emerald-900/20 p-4 text-sm text-emerald-100/80">
        No leaderboard data yet.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {rows.map((row, index) => {
        const medalColor =
          index === 0
            ? "text-amber-300"
            : index === 1
              ? "text-slate-300"
              : index === 2
                ? "text-amber-600"
                : "text-emerald-300";

        return (
          <article
            key={row.player.id}
            className="rounded-xl border border-emerald-500/20 bg-emerald-900/30 p-3"
          >
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Medal className={`h-4 w-4 ${medalColor}`} />
                <p className="font-semibold text-emerald-50">
                  #{index + 1} {row.player.name}
                </p>
              </div>
              <p className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-semibold text-emerald-100">
                Score {row.stats.allRounderScore}
              </p>
            </div>

            <div
              className={`grid gap-2 text-xs text-emerald-100/85 ${compact ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-4"}`}
            >
              <span>Bat Net: {row.stats.batting.netBattingScore}</span>
              <span>Bowl Pts: {row.stats.bowling.bowlingPoints}</span>
              <span>Wickets: {row.stats.bowling.wickets}</span>
              <span>Good %: {formatPercentage(row.stats.bowling.goodBallPercentage)}</span>
              {!compact ? (
                <>
                  <span>Runs: {row.stats.batting.runs}</span>
                  <span>Dismissals: {row.stats.batting.dismissals}</span>
                  <span>Strike Rate: {formatStrikeRate(row.stats.bowling.strikeRateBallsPerWicket)}</span>
                  <span>Arguments: {row.stats.conduct.arguments}</span>
                </>
              ) : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}
