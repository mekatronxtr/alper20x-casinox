import { RegisterForm } from "@/components/RegisterForm";
import { Shell } from "@/components/Shell";

export default function RegisterPage() {
  return (
    <Shell>
      <div className="mx-auto w-full max-w-md">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_0_0_1px_rgba(244,114,182,0.12),0_0_52px_rgba(157,78,255,0.18)] backdrop-blur">
          <div className="text-xl font-extrabold tracking-tight text-white">
            Kayıt Ol
          </div>
          <div className="mt-2 text-sm text-white/60">
            İlk kayıt olan kullanıcı otomatik admin olur.
          </div>
          <div className="mt-6">
            <RegisterForm />
          </div>
        </div>
      </div>
    </Shell>
  );
}
