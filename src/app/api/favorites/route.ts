import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const toggleSchema = z.object({ slug: z.string().min(1) });

export async function GET(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ slugs: [] }, { status: 200 });
  }

  const url = new URL(req.url);
  const slug = url.searchParams.get("slug");

  if (slug) {
    const fav = await prisma.favorite.findUnique({
      where: {
        userId_gameSlug: {
          userId: session.user.id,
          gameSlug: slug,
        },
      },
    });
    return NextResponse.json({ isFavorite: Boolean(fav) });
  }

  const favorites = await prisma.favorite.findMany({
    where: { userId: session.user.id },
    select: { gameSlug: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ slugs: favorites.map((f) => f.gameSlug) });
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = toggleSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const { slug } = parsed.data;

  const existing = await prisma.favorite.findUnique({
    where: {
      userId_gameSlug: {
        userId: session.user.id,
        gameSlug: slug,
      },
    },
  });

  if (existing) {
    await prisma.favorite.delete({ where: { id: existing.id } });
    return NextResponse.json({ isFavorite: false });
  }

  await prisma.favorite.create({
    data: {
      userId: session.user.id,
      gameSlug: slug,
    },
  });

  return NextResponse.json({ isFavorite: true });
}
