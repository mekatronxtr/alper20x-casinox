export type DepositCurrency = "BTC" | "USDT";
export type DepositNetwork = "BTC" | "TRC20" | "ERC20";

const ADDRESSES: Record<DepositCurrency, Partial<Record<DepositNetwork, string>>> = {
  BTC: {
    BTC: "bc1qexamplealper20xcasinoxbtcaddress000000000",
  },
  USDT: {
    TRC20: "TExampleAlper20xCasinoXUsdtTrc20Address00000",
    ERC20: "0xExampleAlper20xCasinoXUsdtErc20Address000000000000",
  },
};

export function getNetworksForCurrency(currency: DepositCurrency): DepositNetwork[] {
  if (currency === "BTC") return ["BTC"];
  return ["TRC20", "ERC20"];
}

export function getDepositAddress(currency: DepositCurrency, network: DepositNetwork) {
  return ADDRESSES[currency]?.[network] ?? null;
}
