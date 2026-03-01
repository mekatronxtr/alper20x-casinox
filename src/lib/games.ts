export type GameCategory = "SLOTS" | "LIVE";

export type Game = {
  slug: string;
  title: string;
  category: GameCategory;
  provider: string;
  imageSrc: string;
  volatility: "LOW" | "MEDIUM" | "HIGH";
  rtp: number;
  description: string;
  featured?: boolean;
};

export const games: Game[] = [
  {
    slug: "sweet-bonanza",
    title: "Sweet Bonanza",
    category: "SLOTS",
    provider: "Pragmatic Play",
    imageSrc: "/game-sweet.svg",
    volatility: "HIGH",
    rtp: 96.51,
    featured: true,
    description:
      "Tatlı temalı, yüksek tempolu slot hissi. (Yer tutucu demo içerik)",
  },
  {
    slug: "gates-of-olympus",
    title: "Gates of Olympus",
    category: "SLOTS",
    provider: "Pragmatic Play",
    imageSrc: "/game-olympus.svg",
    volatility: "HIGH",
    rtp: 96.5,
    featured: true,
    description:
      "Mitolojik, yıldırım efektli yüksek volatilite hissi. (Yer tutucu demo içerik)",
  },
  {
    slug: "neon-blackjack",
    title: "Neon Blackjack",
    category: "LIVE",
    provider: "Evolution",
    imageSrc: "/game-olympus.svg",
    volatility: "LOW",
    rtp: 99.5,
    description:
      "Canlı masa hissi. Rulet & blackjack temalı yer tutucu içerik.",
  },
  {
    slug: "roulette-royale",
    title: "Roulette Royale",
    category: "LIVE",
    provider: "Evolution",
    imageSrc: "/game-sweet.svg",
    volatility: "LOW",
    rtp: 97.3,
    description: "Canlı rulet vibe. (Yer tutucu demo içerik)",
  },
  {
    slug: "cyber-joker",
    title: "Cyber Joker",
    category: "SLOTS",
    provider: "Push Gaming",
    imageSrc: "/game-olympus.svg",
    volatility: "MEDIUM",
    rtp: 96.2,
    description: "Neon cyber tema slot. (Yer tutucu demo içerik)",
  },
  {
    slug: "midnight-spins",
    title: "Midnight Spins",
    category: "SLOTS",
    provider: "Play'n GO",
    imageSrc: "/game-sweet.svg",
    volatility: "MEDIUM",
    rtp: 96.1,
    description: "Karanlık tema, hızlı döngüler. (Yer tutucu demo içerik)",
  },
];

export function getGameBySlug(slug: string) {
  return games.find((g) => g.slug === slug) ?? null;
}
