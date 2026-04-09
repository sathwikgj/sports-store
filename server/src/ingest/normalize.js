function toCents(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) return 0;
  return Math.max(0, Math.round(value * 100));
}

function safeString(x) {
  return typeof x === "string" ? x.trim() : "";
}

function normalizeTags(tags) {
  return (Array.isArray(tags) ? tags : [])
    .map((t) => safeString(t))
    .filter(Boolean)
    .slice(0, 20);
}

function normalizeProduct(input) {
  const name = safeString(input.name);
  if (!name) throw new Error("normalizeProduct: missing name");

  const provider = safeString(input.source?.provider);
  const externalId = safeString(input.source?.externalId);
  if (!provider || !externalId) throw new Error("normalizeProduct: missing source");

  return {
    name,
    brand: safeString(input.brand) || undefined,
    sport: safeString(input.sport) || undefined,
    category: safeString(input.category) || undefined,
    description: safeString(input.description) || undefined,
    priceCents: Number.isInteger(input.priceCents)
      ? Math.max(0, input.priceCents)
      : toCents(Number(input.price)),
    currency: safeString(input.currency) || "INR",
    images: (Array.isArray(input.images) ? input.images : [])
      .map((u) => safeString(u))
      .filter(Boolean)
      .slice(0, 8),
    rating: typeof input.rating === "number" ? input.rating : undefined,
    inStock: typeof input.inStock === "boolean" ? input.inStock : true,
    tags: normalizeTags(input.tags),
    source: {
      provider,
      externalId,
      url: safeString(input.source?.url) || undefined,
      fetchedAt: input.source?.fetchedAt instanceof Date ? input.source.fetchedAt : new Date(),
    },
  };
}

module.exports = { normalizeProduct };

