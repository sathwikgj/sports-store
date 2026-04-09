const mongoose = require("mongoose");
const { env } = require("./env");

let connected = false;

async function connectMongo() {
  if (connected) return;
  mongoose.set("strictQuery", true);
  await mongoose.connect(env.mongoUri, {
    autoIndex: env.nodeEnv !== "production",
  });
  connected = true;
}

module.exports = { connectMongo };

