import fetch from "node-fetch";

import { PriceData } from "../types/price.js";
import { BinanceBookTicker } from "../types/binance.js";
import { env } from "../config/env.js";
import { BINANCE_BOOK_TICKER_URL } from "./constants.js";

export async function fetchBTCPrice(): Promise<PriceData | null> {
  try {
    const res = await fetch(BINANCE_BOOK_TICKER_URL);

    if (!res.ok) {
      console.error("Binance API returned status:", res.status);
      return null;
    }

    const data = (await res.json()) as BinanceBookTicker;

    const ask = parseFloat(data.askPrice);
    const bid = parseFloat(data.bidPrice);

    const askWithFee = ask * (1 + env.FEE_PERCENTAGE / 100);
    const bidWithFee = bid * (1 - env.FEE_PERCENTAGE / 100);
    const average = (askWithFee + bidWithFee) / 2;

    return {
      raw: { ask, bid },
      withFee: { ask: askWithFee, bid: bidWithFee },
      average,
      timestamp: new Date().toISOString(),
    };
  } catch (err) {
    console.error(
      "Ошибка при получении данных Binance:",
      (err as Error).message
    );
    return null;
  }
}
