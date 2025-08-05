import Fastify from "fastify";

import { PriceData } from "../types/price.js";

export function createServer() {
  const fastify = Fastify();
  let currentPrice: PriceData | null = null;

  fastify.get("/price", async (_, reply) => {
    if (!currentPrice) {
      return reply.code(503).send({ error: "Price not available" });
    }
    return currentPrice;
  });

  function updatePrice(newPrice: PriceData | null) {
    if (newPrice) currentPrice = newPrice;
  }

  return { fastify, updatePrice };
}
