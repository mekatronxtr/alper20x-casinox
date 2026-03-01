export type VipLevel = {
  level: number;
  name: string;
  minPoints: number;
  perks: string[];
};

export const vipLevels: VipLevel[] = [
  {
    level: 1,
    name: "Bronze",
    minPoints: 0,
    perks: ["Weekly rewards", "Basic cashback"],
  },
  {
    level: 2,
    name: "Silver",
    minPoints: 250,
    perks: ["Higher cashback", "Priority support"],
  },
  {
    level: 3,
    name: "Gold",
    minPoints: 1000,
    perks: ["VIP promos", "Faster withdrawals"],
  },
  {
    level: 4,
    name: "Platinum",
    minPoints: 5000,
    perks: ["Personal manager", "Exclusive drops"],
  },
];

export type VipStatus = {
  points: number;
  level: VipLevel;
  nextLevel: VipLevel | null;
  progressToNext: number; // 0..1
  pointsToNext: number; // 0 if max
};

export function computeVipStatus(points: number): VipStatus {
  const sorted = [...vipLevels].sort((a, b) => a.minPoints - b.minPoints);
  const current =
    [...sorted].reverse().find((l) => points >= l.minPoints) ?? sorted[0]!;

  const next = sorted.find((l) => l.minPoints > current.minPoints) ?? null;

  if (!next) {
    return {
      points,
      level: current,
      nextLevel: null,
      progressToNext: 1,
      pointsToNext: 0,
    };
  }

  const span = next.minPoints - current.minPoints;
  const into = Math.max(0, points - current.minPoints);
  const progress = span === 0 ? 1 : Math.min(1, into / span);

  return {
    points,
    level: current,
    nextLevel: next,
    progressToNext: progress,
    pointsToNext: Math.max(0, next.minPoints - points),
  };
}
