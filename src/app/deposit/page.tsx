import { BackButton } from "@/components/BackButton";
import { DepositClient } from "@/components/DepositClient";
import { Shell } from "@/components/Shell";

export default function DepositPage() {
  return (
    <Shell>
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-2xl font-extrabold tracking-tight text-white">
            Deposit
          </div>
          <div className="mt-1 text-sm text-white/60">
            Kripto ile para yatırma simülasyonu
          </div>
        </div>
        <BackButton />
      </div>

      <div className="mt-6">
        <DepositClient />
      </div>
    </Shell>
  );
}
