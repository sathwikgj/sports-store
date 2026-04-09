const express = require("express");
const { runIngest } = require("../ingest/runIngest");

const router = express.Router();

// Demo endpoint. Later we can secure this with auth.
router.post("/ingest", async (_req, res) => {
  const results = await runIngest();
  res.json({ ok: true, results });
});

module.exports = router;

