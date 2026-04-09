async function fetchJson(url) {
  const res = await fetch(url, { headers: { "User-Agent": "gunjosa/1.0" } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return await res.json();
}

function classifyFromText(text) {
  const t = (text || "").toLowerCase();
  if (t.includes("cricket")) return { sport: "cricket", category: "bat" };
  if (t.includes("baseball")) return { sport: "baseball", category: "bat" };
  if (t.includes("bat")) return { category: "bat" };
  return {};
}

async function fromDummyJson() {
  // DummyJSON doesn't have dedicated sports inventory, but it's a good “external API” placeholder.
  const queries = ["cricket bat", "baseball bat", "bat"];
  const out = [];
  const now = new Date();

  for (const q of queries) {
    let data;
    try {
      data = await fetchJson(`https://dummyjson.com/products/search?q=${encodeURIComponent(q)}&limit=30`);
    } catch {
      continue;
    }
    for (const p of data?.products || []) {
      const name = `${p.title}`.trim();
      if (!name) continue;

      const { sport, category } = classifyFromText(`${p.title} ${p.description} ${q}`);
      out.push({
        name,
        brand: p.brand || undefined,
        sport,
        category,
        description: p.description || undefined,
        priceCents: Math.round(Number(p.price || 0) * 100),
        currency: "USD",
        rating: typeof p.rating === "number" ? p.rating : undefined,
        inStock: typeof p.stock === "number" ? p.stock > 0 : true,
        images: Array.isArray(p.images) ? p.images : p.thumbnail ? [p.thumbnail] : [],
        tags: Array.isArray(p.tags) ? p.tags : [],
        source: {
          provider: "dummyjson",
          externalId: String(p.id),
          url: `https://dummyjson.com/products/${p.id}`,
          fetchedAt: now,
        },
      });
    }
  }

  return out;
}

module.exports = { fromDummyJson };

