import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";

import { authOptions } from "@/lib/auth";
import { getDepositAddress, getNetworksForCurrency } from "@/lib/deposit";
import { prisma } from "@/lib/prisma";

const createSchema = z.object({
  currency: z.enum(["BTC", "USDT"]),
  network: z.enum(["BTC", "TRC20", "ERC20"]),
  amountUsd: z.number().int().min(10).max(250000),
});

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const items = await prisma.deposit.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    take: 25,
  });

  return NextResponse.json({ deposits: items });
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const { currency, network, amountUsd } = parsed.data;

  const allowedNetworks = getNetworksForCurrency(currency);
  if (!allowedNetworks.includes(network)) {
    return NextResponse.json({ error: "Invalid network" }, { status: 400 });
  }

  const address = getDepositAddress(currency, network);
  if (!address) {
    return NextResponse.json({ error: "No address" }, { status: 400 });
  }

  const deposit = await prisma.deposit.create({
    data: {
      userId: session.user.id,
      currency,
      network,
      address,
      amountUsd,
      status: "PENDING",
    },
  });

  return NextResponse.json({ deposit });
}
