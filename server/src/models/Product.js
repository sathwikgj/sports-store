const mongoose = require("mongoose");

const SourceSchema = new mongoose.Schema(
  {
    provider: { type: String, required: true, index: true },
    externalId: { type: String, required: true, index: true },
    url: { type: String },
    fetchedAt: { type: Date },
  },
  { _id: false }
);

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, index: true },
    brand: { type: String, index: true },
    sport: { type: String, index: true }, // cricket | baseball | ...
    category: { type: String, index: true }, // bat | ball | ...
    description: { type: String },
    priceCents: { type: Number, required: true, min: 0, index: true },
    currency: { type: String, default: "INR" },
    images: { type: [String], default: [] },
    rating: { type: Number, min: 0, max: 5 },
    inStock: { type: Boolean, default: true },
    source: { type: SourceSchema, required: true },
    tags: { type: [String], default: [] },
  },
  { timestamps: true }
);

ProductSchema.index({ "source.provider": 1, "source.externalId": 1 }, { unique: true });
ProductSchema.index({ name: "text", brand: "text", description: "text", category: "text", sport: "text" });

module.exports = mongoose.model("Product", ProductSchema);

