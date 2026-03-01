import { NextResponse } from "next/server";
import { z } from "zod";

import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";

const createSchema = z.object({
  slug: z.string().min(2).max(64),
  title: z.string().min(2).max(80),
  description: z.string().min(2).max(400),
  badge: z.string().max(40).optional(),
  terms: z.string().max(800).optional(),
  featured: z.boolean().optional(),
  requiredVipLevel: z.number().int().min(1).max(25).optional(),
});

const deleteSchema = z.object({
  id: z.string().min(1),
});

const patchSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(2).max(64).optional(),
  title: z.string().min(2).max(80).optional(),
  description: z.string().min(2).max(400).optional(),
  badge: z.string().max(40).optional().nullable(),
  terms: z.string().max(800).optional().nullable(),
  featured: z.boolean().optional(),
  requiredVipLevel: z.number().int().min(1).max(25).optional(),
});

export async function GET() {
  const guard = await requireAdmin();
  if (!guard.ok) {
    return NextResponse.json({ error: "Forbidden" }, { status: guard.status });
  }

  const promotions = await prisma.promotion.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  return NextResponse.json({ promotions });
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

  const created = await prisma.promotion.create({
    data: {
      slug: parsed.data.slug,
      title: parsed.data.title,
      description: parsed.data.description,
      badge: parsed.data.badge,
      terms: parsed.data.terms,
      featured: parsed.data.featured ?? false,
      requiredVipLevel: parsed.data.requiredVipLevel ?? 1,
    },
  });

  return NextResponse.json({ promotion: created });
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

  await prisma.promotion.delete({ where: { id: parsed.data.id } });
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

  const updated = await prisma.promotion.update({
    where: { id },
    data,
  });

  return NextResponse.json({ promotion: updated });
}
