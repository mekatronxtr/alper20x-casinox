import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { computeVipStatus } from "@/lib/vip";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const agg = await prisma.deposit.aggregate({
    where: { userId: session.user.id, status: "COMPLETED" },
    _sum: { amountUsd: true },
  });

  const volume = agg._sum.amountUsd ?? 0;
  const points = volume;

  const vip = computeVipStatus(points);

  return NextResponse.json({ vip });
}
