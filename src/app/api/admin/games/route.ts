import { NextResponse } from "next/server";
import { z } from "zod";

import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";

const createSchema = z.object({
  slug: z.string().min(2).max(64),
  title: z.string().min(2).max(80),
  category: z.string().min(2).max(20),
  coverUrl: z.string().min(2).max(200),
  provider: z.string().max(60).optional(),
  volatility: z.string().max(20).optional(),
  rtp: z.number().min(0).max(100).optional(),
  description: z.string().max(400).optional(),
  featured: z.boolean().optional(),
});

const deleteSchema = z.object({
  id: z.string().min(1),
});

const patchSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(2).max(64).optional(),
  title: z.string().min(2).max(80).optional(),
  category: z.string().min(2).max(20).optional(),
  coverUrl: z.string().min(2).max(200).optional(),
  provider: z.string().max(60).optional().nullable(),
  volatility: z.string().max(20).optional().nullable(),
  rtp: z.number().min(0).max(100).optional().nullable(),
  description: z.string().max(400).optional().nullable(),
  featured: z.boolean().optional(),
});

export async function GET() {
  const guard = await requireAdmin();
  if (!guard.ok) {
    return NextResponse.json({ error: "Forbidden" }, { status: guard.status });
  }

  const games = await prisma.game.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  return NextResponse.json({ games });
}

export async function POST(req: Request) {
  const guard = await requireAdmin();
  if (!guard.ok) {
    return NextResponse.json({ error: "Forbidden" }, { status: guard.status });
  }

  const body = await req.json().catch(() => null);
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const created = await prisma.game.create({
    data: {
      slug: parsed.data.slug,
      title: parsed.data.title,
      category: parsed.data.category,
      coverUrl: parsed.data.coverUrl,
      provider: parsed.data.provider,
      volatility: parsed.data.volatility,
      rtp: parsed.data.rtp,
      description: parsed.data.description,
      featured: parsed.data.featured ?? false,
    },
  });

  return NextResponse.json({ game: created });
}

export async function DELETE(req: Request) {
  const guard = await requireAdmin();
  if (!guard.ok) {
    return NextResponse.json({ error: "Forbidden" }, { status: guard.status });
  }

  const body = await req.json().catch(() => null);
  const parsed = deleteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  await prisma.game.delete({ where: { id: parsed.data.id } });
  return NextResponse.json({ ok: true });
}

export async function PATCH(req: Request) {
  const guard = await requireAdmin();
  if (!guard.ok) {
    return NextResponse.json({ error: "Forbidden" }, { status: guard.status });
  }

  const body = await req.json().catch(() => null);
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const { id, ...data } = parsed.data;

  const updated = await prisma.game.update({
    where: { id },
    data,
  });

  return NextResponse.json({ game: updated });
}
