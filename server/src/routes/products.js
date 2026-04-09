const express = require("express");
const Product = require("../models/Product");

const router = express.Router();

router.get("/", async (req, res) => {
  const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
  const category = typeof req.query.category === "string" ? req.query.category.trim() : "";
  const sport = typeof req.query.sport === "string" ? req.query.sport.trim() : "";
  const brand = typeof req.query.brand === "string" ? req.query.brand.trim() : "";

  const limit = Math.min(60, Math.max(1, Number(req.query.limit || 24)));
  const page = Math.max(1, Number(req.query.page || 1));
  const skip = (page - 1) * limit;

  const filter = {};
  if (q) filter.$text = { $search: q };
  if (category) filter.category = category;
  if (sport) filter.sport = sport;
  if (brand) filter.brand = brand;

  const [items, total] = await Promise.all([
    Product.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean().exec(),
    Product.countDocuments(filter).exec(),
  ]);

  res.json({ items, page, limit, total });
});

router.get("/:id", async (req, res) => {
  const product = await Product.findById(req.params.id).lean().exec();
  if (!product) return res.status(404).json({ error: "Product not found" });
  return res.json(product);
});

module.exports = router;

