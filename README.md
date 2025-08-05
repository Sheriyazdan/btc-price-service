## Getting Started

Follow the steps below to run the project locally:

### 1. Clone the repository

```bash
git clone https://github.com/Sheriyazdan/btc-price-service.git
cd btc-price-service
```

---

### 2. Create environment configuration

Copy the example environment file(env.example) and rename it to `.env`:

```bash
cp .env.example .env
```

Then, edit `.env` and set the required environment variables:

```env
PORT=3000
UPDATE_INTERVAL=10000
FEE_PERCENTAGE=0.01
```

All variables are **required**. The application will throw an error if any are missing or invalid.

---

### 3. Install dependencies

```bash
npm install
```

---

### 4. Run the project (development mode with hot reload)

```bash
npm run dev
```

This will start the Fastify server using `ts-node` with ESM support and auto-reload on changes via `nodemon`.

---

### 5. Build and run (production)

```bash
npm run build
npm start
```

---

### 6. Access the API

Once the server is running, open:

```
http://localhost:3000/price
```

You will receive a JSON response with the latest BTC price data including applied fee and average price.
