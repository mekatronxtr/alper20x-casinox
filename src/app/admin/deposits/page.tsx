import { AdminGuardPage } from "@/components/admin/AdminGuard";
import { BackButton } from "@/components/BackButton";
import { Shell } from "@/components/Shell";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { AdminDepositsClient } from "@/components/admin/AdminDepositsClient";

export default async function AdminDepositsPage() {
  const guard = await requireAdmin();
  if (!guard.ok) return <AdminGuardPage status={guard.status} />;

  const deposits = await prisma.deposit.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  return (
    <Shell>
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-2xl font-extrabold tracking-tight text-white">
            Admin • Deposits
          </div>
          <div className="mt-1 text-sm text-white/60">Status yönetimi</div>
        </div>
        <BackButton />
      </div>

      <div className="mt-6">
        <AdminDepositsClient initialDeposits={deposits} />
      </div>
    </Shell>
  );
}
