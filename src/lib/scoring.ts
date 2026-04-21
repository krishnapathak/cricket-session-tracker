import {
  type BattingEvent,
  type BowlingZone,
  type ConductEvent,
  type Delivery,
  type DismissalEvent,
} from "@/lib/types";

export const GOOD_BALL_ZONES: BowlingZone[] = [
  "off_middle_stumps",
  "fourth_stump_line",
  "leg_stump_line",
];

const GOOD_BALL_POINTS = 1;
const GOOD_BALL_WICKET_POINTS = 2;
const BAD_BALL_WICKET_POINTS = 1;
const DISMISSAL_PENALTY = 5;
const ARGUMENT_PENALTY = 2;

export function isGoodBallZone(zone: BowlingZone): boolean {
  return GOOD_BALL_ZONES.includes(zone);
}

export function getBowlingEventPoints(outcome: Delivery["outcome"]): number {
  if (outcome === "good") return GOOD_BALL_POINTS;
  if (outcome === "wicket_good_ball" || outcome === "wicket") {
    return GOOD_BALL_WICKET_POINTS;
  }
  if (outcome === "wicket_bad_ball") return BAD_BALL_WICKET_POINTS;
  return 0;
}

export function getDismissalPenaltyPoints(count: number): number {
  return count * DISMISSAL_PENALTY;
}

export function getConductPenaltyPoints(argumentCount: number): number {
  return argumentCount * ARGUMENT_PENALTY;
}

export function getBattingNetScore(totalRuns: number, dismissals: number): number {
  return totalRuns - getDismissalPenaltyPoints(dismissals);
}

export function getAllRounderScore(
  bowlingPoints: number,
  battingNetScore: number,
  conductPenalty: number,
): number {
  return bowlingPoints + battingNetScore - conductPenalty;
}

export function createDelivery(args: {
  sessionId: string;
  bowlerId: string;
  batterId: string;
  outcome: Delivery["outcome"];
  zone?: BowlingZone;
}): Delivery {
  return {
    id: crypto.randomUUID(),
    sessionId: args.sessionId,
    bowlerId: args.bowlerId,
    batterId: args.batterId,
    outcome: args.outcome,
    zone: args.zone,
    timestamp: new Date().toISOString(),
  };
}

export function createBattingEvent(args: {
  sessionId: string;
  batterId: string;
  runs: BattingEvent["runs"];
}): BattingEvent {
  return {
    id: crypto.randomUUID(),
    sessionId: args.sessionId,
    batterId: args.batterId,
    runs: args.runs,
    timestamp: new Date().toISOString(),
  };
}

export function createDismissalEvent(args: {
  sessionId: string;
  batterId: string;
}): DismissalEvent {
  return {
    id: crypto.randomUUID(),
    sessionId: args.sessionId,
    batterId: args.batterId,
    penalty: DISMISSAL_PENALTY,
    timestamp: new Date().toISOString(),
  };
}

export function createConductEvent(args: {
  sessionId: string;
  playerId: string;
}): ConductEvent {
  return {
    id: crypto.randomUUID(),
    sessionId: args.sessionId,
    playerId: args.playerId,
    type: "argument",
    penalty: ARGUMENT_PENALTY,
    timestamp: new Date().toISOString(),
  };
}
