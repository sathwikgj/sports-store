async function fetchJson(url) {
  const res = await fetch(url, { headers: { "User-Agent": "gunjosa/1.0" } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return await res.json();
}

function looksLikeBat(text) {
  const t = (text || "").toLowerCase();
  return t.includes("bat") || t.includes("cricket") || t.includes("baseball");
}

async function fromFakeStore() {
  // Another external API placeholder (generic catalogue). We filter for bat-like keywords.
  const now = new Date();
  const items = await fetchJson("https://fakestoreapi.com/products");
  const out = [];

  for (const p of items || []) {
    const title = `${p.title || ""}`.trim();
    if (!looksLikeBat(`${title} ${p.description || ""}`)) continue;

    out.push({
      name: title,
      brand: undefined,
      sport: undefined,
      category: "bat",
      description: p.description || undefined,
      priceCents: Math.round(Number(p.price || 0) * 100),
      currency: "USD",
      rating: typeof p.rating?.rate === "number" ? p.rating.rate : undefined,
      inStock: typeof p.rating?.count === "number" ? p.rating.count > 0 : true,
      images: p.image ? [p.image] : [],
      tags: [p.category].filter(Boolean),
      source: {
        provider: "fakestore",
        externalId: String(p.id),
        url: `https://fakestoreapi.com/products/${p.id}`,
        fetchedAt: now,
      },
    });
  }

  return out;
}

module.exports = { fromFakeStore };

