export type Promotion = {
  slug: string;
  title: string;
  badge: string;
  description: string;
  terms: string;
  requiredVipLevel: number;
};

export const promotions: Promotion[] = [
  {
    slug: "welcome-pack",
    title: "Hoş Geldin Paketi",
    badge: "VIP BRONZE",
    requiredVipLevel: 1,
    description: "%200’e kadar bonus + free spins (demo metin).",
    terms:
      "Demo şartlar: bonus sadece örnektir. Gerçek ortamda wagering/limit/süre detayları burada olur.",
  },
  {
    slug: "weekly-cashback",
    title: "Cashback",
    badge: "VIP SILVER",
    requiredVipLevel: 2,
    description: "Haftalık cashback + kayıplarda ekstra iade (demo metin).",
    terms:
      "Demo şartlar: cashback oranı, ödeme zamanı ve uygunluk kriterleri burada tanımlanır.",
  },
  {
    slug: "high-roller",
    title: "High Roller",
    badge: "VIP GOLD",
    requiredVipLevel: 3,
    description: "Özel limitler, öncelikli çekim ve VIP host (demo metin).",
    terms:
      "Demo şartlar: VIP host, limitler, eligibility ve özel turnuvalar burada listelenir.",
  },
];

export function getPromotionBySlug(slug: string) {
  return promotions.find((p) => p.slug === slug) ?? null;
}
