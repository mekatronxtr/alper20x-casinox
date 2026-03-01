import { LoginForm } from "@/components/LoginForm";
import { Shell } from "@/components/Shell";

export default function LoginPage() {
  return (
    <Shell>
      <div className="mx-auto w-full max-w-md">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_0_0_1px_rgba(244,114,182,0.12),0_0_52px_rgba(157,78,255,0.18)] backdrop-blur">
          <div className="text-xl font-extrabold tracking-tight text-white">
            Giriş Yap
          </div>
          <div className="mt-2 text-sm text-white/60">
            Hesabına gir ve VIP paneli aç.
          </div>
          <div className="mt-6">
            <LoginForm />
          </div>
        </div>
      </div>
    </Shell>
  );
}
