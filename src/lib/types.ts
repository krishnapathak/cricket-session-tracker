export const BALLS_PER_OVER = 6;
export const OVERS_PER_DISCIPLINE = 10;
export const BALL_TARGET_PER_DISCIPLINE = BALLS_PER_OVER * OVERS_PER_DISCIPLINE;

export type BowlingOutcome =
  | "good"
  | "bad"
  | "wicket_good_ball"
  | "wicket_bad_ball"
  | "wicket";
export type ConductType = "argument";
export type SessionStatus = "in_progress" | "completed";

export type BowlingZone =
  | "off_middle_stumps"
  | "fourth_stump_line"
  | "leg_stump_line"
  | "wide_off"
  | "wide_leg"
  | "full_toss_miss"
  | "short_miss"
  | "other";

export type Player = {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
};

export type Delivery = {
  id: string;
  sessionId: string;
  bowlerId: string;
  batterId: string;
  outcome: BowlingOutcome;
  zone?: BowlingZone;
  timestamp: string;
};

export type BattingEvent = {
  id: string;
  sessionId: string;
  batterId: string;
  runs: 0 | 1 | 2 | 3 | 4 | 6;
  timestamp: string;
};

export type DismissalEvent = {
  id: string;
  sessionId: string;
  batterId: string;
  penalty: 5;
  timestamp: string;
};

export type ConductEvent = {
  id: string;
  sessionId: string;
  playerId: string;
  type: ConductType;
  penalty: 2;
  timestamp: string;
};

export type Session = {
  id: string;
  name: string;
  participantIds: string[];
  status: SessionStatus;
  startedAt: string;
  endedAt?: string;
  activeBatterId?: string;
  activeBowlerId?: string;
  deliveries: Delivery[];
  battingEvents: BattingEvent[];
  dismissalEvents: DismissalEvent[];
  conductEvents: ConductEvent[];
};

export type BattingStats = {
  runs: number;
  dismissals: number;
  dismissalPenalty: number;
  netBattingScore: number;
  ballsFaced: number;
};

export type BowlingStats = {
  goodBalls: number;
  badBalls: number;
  wickets: number;
  ballsBowled: number;
  bowlingPoints: number;
  goodBallPercentage: number;
  strikeRateBallsPerWicket: number | null;
};

export type ConductStats = {
  arguments: number;
  conductPenalty: number;
};

export type PlayerSessionStats = {
  playerId: string;
  batting: BattingStats;
  bowling: BowlingStats;
  conduct: ConductStats;
  allRounderScore: number;
};
