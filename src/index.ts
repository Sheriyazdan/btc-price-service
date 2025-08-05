import { env } from "./config/env.js";
import { createServer } from "./server/index.js";
import { fetchBTCPrice } from "./utils/fetchPrice.js";

const { fastify, updatePrice } = createServer();

async function init() {
  const price = await fetchBTCPrice();
  updatePrice(price);

  setInterval(async () => {
    const updated = await fetchBTCPrice();
    updatePrice(updated);
  }, env.UPDATE_INTERVAL);

  fastify.listen({ port: env.PORT, host: "0.0.0.0" }, (err, address) => {
    if (err) {
      console.error(err);
      process.exit(1);
    }
    console.log(`🚀 Server is running at ${address}`);
  });
}

init();
