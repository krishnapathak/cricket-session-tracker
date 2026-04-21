import {
  createBattingEvent,
  createConductEvent,
  createDelivery,
  createDismissalEvent,
} from "@/lib/scoring";
import type { BattingEvent, Delivery, Player, Session } from "@/lib/types";

export function createSession(players: Player[]): Session {
  const batterId = players[0]?.id;
  const bowlerId = players.find((player) => player.id !== batterId)?.id;

  return {
    id: crypto.randomUUID(),
    name: `Practice Session ${new Date().toLocaleDateString()}`,
    participantIds: players.map((player) => player.id),
    status: "in_progress",
    startedAt: new Date().toISOString(),
    activeBatterId: batterId,
    activeBowlerId: bowlerId ?? batterId,
    deliveries: [],
    battingEvents: [],
    dismissalEvents: [],
    conductEvents: [],
  };
}

export function withBowlingEvent(
  session: Session,
  args: { bowlerId: string; batterId: string; outcome: Delivery["outcome"] },
): Session {
  return {
    ...session,
    activeBowlerId: args.bowlerId,
    activeBatterId: args.batterId,
    deliveries: [
      ...session.deliveries,
      createDelivery({
        sessionId: session.id,
        bowlerId: args.bowlerId,
        batterId: args.batterId,
        outcome: args.outcome,
      }),
    ],
  };
}

export function withBattingRuns(
  session: Session,
  args: { batterId: string; runs: BattingEvent["runs"] },
): Session {
  return {
    ...session,
    activeBatterId: args.batterId,
    battingEvents: [
      ...session.battingEvents,
      createBattingEvent({
        sessionId: session.id,
        batterId: args.batterId,
        runs: args.runs,
      }),
    ],
  };
}

export function withDismissal(session: Session, batterId: string): Session {
  return {
    ...session,
    activeBatterId: batterId,
    dismissalEvents: [
      ...session.dismissalEvents,
      createDismissalEvent({ sessionId: session.id, batterId }),
    ],
  };
}

export function withConductPenalty(session: Session, playerId: string): Session {
  return {
    ...session,
    conductEvents: [
      ...session.conductEvents,
      createConductEvent({ sessionId: session.id, playerId }),
    ],
  };
}

export function completeSession(session: Session): Session {
  return {
    ...session,
    status: "completed",
    endedAt: new Date().toISOString(),
  };
}
