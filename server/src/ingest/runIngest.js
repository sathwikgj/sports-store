const Product = require("../models/Product");
const { connectMongo } = require("../lib/db");
const { normalizeProduct } = require("./normalize");
const { curatedBats } = require("./providers/curatedBats");
const { fromDummyJson } = require("./providers/dummyjson");
const { fromFakeStore } = require("./providers/fakestore");

async function upsertMany(rawProducts) {
  let upserted = 0;
  let skipped = 0;

  for (const raw of rawProducts) {
    let normalized;
    try {
      normalized = normalizeProduct(raw);
    } catch {
      skipped += 1;
      continue;
    }

    const filter = {
      "source.provider": normalized.source.provider,
      "source.externalId": normalized.source.externalId,
    };

    const update = { $set: normalized, $setOnInsert: { createdAt: new Date() } };
    const res = await Product.updateOne(filter, update, { upsert: true }).exec();
    if (res.upsertedCount || res.modifiedCount) upserted += 1;
  }

  return { upserted, skipped };
}

async function runIngest() {
  await connectMongo();

  const providers = [
    { name: "curated", fn: async () => curatedBats() },
    { name: "dummyjson", fn: async () => fromDummyJson() },
    { name: "fakestore", fn: async () => fromFakeStore() },
  ];

  const results = [];

  for (const p of providers) {
    let items = [];
    try {
      items = await p.fn();
    } catch (e) {
      results.push({ provider: p.name, ok: false, error: String(e?.message || e) });
      continue;
    }
    const { upserted, skipped } = await upsertMany(items);
    results.push({ provider: p.name, ok: true, received: items.length, upserted, skipped });
  }

  return results;
}

if (require.main === module) {
  runIngest()
    .then((results) => {
      // eslint-disable-next-line no-console
      console.log(JSON.stringify({ ok: true, results }, null, 2));
      process.exit(0);
    })
    .catch((err) => {
      // eslint-disable-next-line no-console
      console.error(err);
      process.exit(1);
    });
}

module.exports = { runIngest };

