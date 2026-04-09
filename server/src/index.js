const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const { env } = require("./lib/env");
const { connectMongo } = require("./lib/db");

const productsRouter = require("./routes/products");
const adminRouter = require("./routes/admin");
const { runIngest } = require("./ingest/runIngest");

async function main() {
  await connectMongo();

  const app = express();
  app.disable("x-powered-by");

  app.use(morgan("dev"));
  app.use(express.json({ limit: "1mb" }));

  app.use(
    cors({
      origin: (origin, cb) => {
        if (!origin) return cb(null, true);
        if (origin === env.appOrigin) return cb(null, true);
        return cb(null, true); // dev-friendly; tighten later
      },
      credentials: true,
    })
  );

  app.get("/api/health", (_req, res) => res.json({ status: "ok", name: "gunjosa" }));
  app.use("/api/products", productsRouter);
  app.use("/api/admin", adminRouter);

  app.use((err, _req, res, _next) => {
    // eslint-disable-next-line no-console
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  });

  const server = app.listen(env.port, () => {
    // eslint-disable-next-line no-console
    console.log(`Gunjosa API listening on http://localhost:${env.port}`);
  });

  const shouldIngest = env.nodeEnv !== "production" && process.env.RUN_INGEST_ON_BOOT === "1";
  if (shouldIngest) {
    runIngest().catch((e) => {
      // eslint-disable-next-line no-console
      console.warn("Ingest on boot failed:", e?.message || e);
    });
  }

  return server;
}

main().catch((e) => {
  // eslint-disable-next-line no-console
  console.error(e);
  process.exit(1);
});

