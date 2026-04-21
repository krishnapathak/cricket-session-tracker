import {
  BALL_TARGET_PER_DISCIPLINE,
  type Player,
  type PlayerSessionStats,
  type Session,
} from "@/lib/types";
import {
  getAllRounderScore,
  getBattingNetScore,
  getBowlingEventPoints,
  getConductPenaltyPoints,
  getDismissalPenaltyPoints,
} from "@/lib/scoring";

export function computePlayerSessionStats(
  session: Session,
  playerId: string,
): PlayerSessionStats {
  const playerDeliveries = session.deliveries.filter(
    (delivery) => delivery.bowlerId === playerId,
  );
  const goodBalls = playerDeliveries.filter(
    (delivery) =>
      delivery.outcome === "good" ||
      delivery.outcome === "wicket_good_ball" ||
      delivery.outcome === "wicket",
  ).length;
  const wickets = playerDeliveries.filter(
    (delivery) =>
      delivery.outcome === "wicket_good_ball" ||
      delivery.outcome === "wicket_bad_ball" ||
      delivery.outcome === "wicket",
  ).length;
  const badBalls = playerDeliveries.filter(
    (delivery) =>
      delivery.outcome === "bad" || delivery.outcome === "wicket_bad_ball",
  ).length;
  const ballsBowled = playerDeliveries.length;
  const bowlingPoints = playerDeliveries.reduce(
    (sum, delivery) => sum + getBowlingEventPoints(delivery.outcome),
    0,
  );
  const goodBallPercentage = ballsBowled > 0 ? (goodBalls / ballsBowled) * 100 : 0;
  const strikeRateBallsPerWicket = wickets > 0 ? ballsBowled / wickets : null;

  const battingEvents = session.battingEvents.filter(
    (event) => event.batterId === playerId,
  );
  const runs = battingEvents.reduce((sum, event) => sum + event.runs, 0);
  const dismissals = session.dismissalEvents.filter(
    (event) => event.batterId === playerId,
  ).length;
  const dismissalPenalty = getDismissalPenaltyPoints(dismissals);
  const netBattingScore = getBattingNetScore(runs, dismissals);
  const ballsFaced = battingEvents.length;

  const argumentsCount = session.conductEvents.filter(
    (event) => event.playerId === playerId,
  ).length;
  const conductPenalty = getConductPenaltyPoints(argumentsCount);

  const allRounderScore = getAllRounderScore(
    bowlingPoints,
    netBattingScore,
    conductPenalty,
  );

  return {
    playerId,
    batting: {
      runs,
      dismissals,
      dismissalPenalty,
      netBattingScore,
      ballsFaced,
    },
    bowling: {
      goodBalls,
      badBalls,
      wickets,
      ballsBowled,
      bowlingPoints,
      goodBallPercentage,
      strikeRateBallsPerWicket,
    },
    conduct: {
      arguments: argumentsCount,
      conductPenalty,
    },
    allRounderScore,
  };
}

export function computeLeaderboard(session: Session, players: Player[]) {
  return players
    .filter((player) => session.participantIds.includes(player.id))
    .map((player) => ({
      player,
      stats: computePlayerSessionStats(session, player.id),
    }))
    .sort((a, b) => b.stats.allRounderScore - a.stats.allRounderScore);
}

export function getProgressSummary(session: Session, playerId: string) {
  const battingBalls = session.battingEvents.filter(
    (event) => event.batterId === playerId,
  ).length;
  const bowlingBalls = session.deliveries.filter(
    (event) => event.bowlerId === playerId,
  ).length;

  return {
    battingBalls,
    bowlingBalls,
    battingOvers: battingBalls / 6,
    bowlingOvers: bowlingBalls / 6,
    battingTargetBalls: BALL_TARGET_PER_DISCIPLINE,
    bowlingTargetBalls: BALL_TARGET_PER_DISCIPLINE,
  };
}
