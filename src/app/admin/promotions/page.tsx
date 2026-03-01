import { AdminGuardPage } from "@/components/admin/AdminGuard";
import { BackButton } from "@/components/BackButton";
import { Shell } from "@/components/Shell";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { AdminPromotionsClient } from "@/components/admin/AdminPromotionsClient";

export default async function AdminPromotionsPage() {
  const guard = await requireAdmin();
  if (!guard.ok) return <AdminGuardPage status={guard.status} />;

  const promotions = await prisma.promotion.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  return (
    <Shell>
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-2xl font-extrabold tracking-tight text-white">
            Admin • Promotions
          </div>
          <div className="mt-1 text-sm text-white/60">DB promosyonlar</div>
        </div>
        <BackButton />
      </div>

      <div className="mt-6">
        <AdminPromotionsClient initialPromotions={promotions} />
      </div>
    </Shell>
  );
}
