export interface PriceData {
  raw: {
    ask: number;
    bid: number;
  };
  withFee: {
    ask: number;
    bid: number;
  };
  average: number;
  timestamp: string;
}
