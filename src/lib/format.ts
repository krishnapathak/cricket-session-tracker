export function formatOversFromBalls(balls: number): string {
  const overs = Math.floor(balls / 6);
  const remainingBalls = balls % 6;
  return `${overs}.${remainingBalls}`;
}

export function formatPercentage(value: number): string {
  return `${value.toFixed(1)}%`;
}

export function formatStrikeRate(value: number | null): string {
  if (value === null) return "-";
  return value.toFixed(2);
}
