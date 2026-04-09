import { useEffect, useMemo, useState } from "react";
import type { Product, ProductListResponse } from "./types";
import { formatMoney } from "./lib/money";

type Theme = "void" | "carbon";

const THEMES: Record<Theme, Record<string, string>> = {
  void: {
    "--bg": "222 35% 5%",
    "--panel": "222 26% 9%",
    "--text": "0 0% 98%",
    "--muted": "220 10% 72%",
    "--border": "220 12% 20%",
    "--accent": "355 100% 60%",
    "--accent2": "197 100% 60%",
  },
  carbon: {
    "--bg": "240 12% 4%",
    "--panel": "240 10% 10%",
    "--text": "0 0% 98%",
    "--muted": "240 6% 70%",
    "--border": "240 10% 20%",
    "--accent": "355 100% 55%",
    "--accent2": "170 100% 45%",
  },
};

function setThemeVars(theme: Theme) {
  const vars = THEMES[theme];
  for (const [k, v] of Object.entries(vars)) {
    document.documentElement.style.setProperty(k, v);
  }
}

function Logo() {
  return (
    <div className="flex items-center gap-3 select-none">
      <div className="relative">
        <div className="h-10 w-10 rounded-xl bg-panel shadow-glow border border-border grid place-items-center">
          <div className="h-5 w-5 rounded-md bg-[hsl(var(--accent))] shadow-neon" />
        </div>
      </div>
      <div className="leading-none">
        <div className="text-[18px] tracking-[0.3em] font-semibold text-muted">SPORTS STORE</div>
        <div className="text-[28px] font-semibold tracking-[0.22em]">
          <span className="text-[hsl(var(--accent))]">G</span>UNJ
          <span className="text-[hsl(var(--accent))]">O</span>SA
        </div>
      </div>
    </div>
  );
}

function Pill({ active, children, onClick }: { active?: boolean; children: string; onClick(): void }) {
  return (
    <button
      onClick={onClick}
      className={[
        "px-3 py-1.5 rounded-full text-sm border transition",
        active
          ? "bg-[hsl(var(--accent))] text-black border-transparent shadow-neon"
          : "bg-panel/40 text-muted border-border hover:text-text hover:bg-panel",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

function ProductCard({ p, onOpen }: { p: Product; onOpen(): void }) {
  const img = p.images?.[0];
  return (
    <button
      onClick={onOpen}
      className="group text-left rounded-2xl border border-border bg-panel/40 hover:bg-panel transition shadow-glow overflow-hidden"
    >
      <div className="relative aspect-[4/3] bg-black/20">
        {img ? (
          <img
            src={img}
            alt={p.name}
            className="h-full w-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.03] transition"
            loading="lazy"
          />
        ) : (
          <div className="h-full w-full grid place-items-center text-muted">No image</div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
          <div className="min-w-0">
            <div className="text-xs uppercase tracking-widest text-muted">
              {(p.sport || "sports") + " · " + (p.category || "gear")}
            </div>
            <div className="truncate text-base font-semibold">{p.name}</div>
          </div>
          <div className="shrink-0 rounded-xl px-3 py-1.5 bg-black/40 border border-white/10">
            <div className="text-sm font-semibold">{formatMoney(p.priceCents, p.currency)}</div>
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="text-sm text-muted truncate">{p.brand || "Mixed brands"}</div>
          <div className="text-xs text-muted">
            <span className="text-[hsl(var(--accent2))]">{p.source.provider}</span>
          </div>
        </div>
        <div className="mt-2 line-clamp-2 text-sm text-muted">{p.description || "Premium sports equipment."}</div>
      </div>
    </button>
  );
}

function Drawer({ open, product, onClose }: { open: boolean; product: Product | null; onClose(): void }) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open || !product) return null;
  const img = product.images?.[0];

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-full max-w-xl border-l border-border bg-[hsl(var(--bg))] shadow-glow">
        <div className="p-5 border-b border-border flex items-center justify-between">
          <div className="font-semibold tracking-wide">PRODUCT</div>
          <button
            onClick={onClose}
            className="rounded-xl border border-border bg-panel/40 hover:bg-panel px-3 py-1.5 text-sm"
          >
            Close
          </button>
        </div>
        <div className="p-5 space-y-4">
          <div className="rounded-2xl overflow-hidden border border-border bg-panel/30">
            <div className="aspect-[16/10] bg-black/20">
              {img ? (
                <img src={img} alt={product.name} className="h-full w-full object-cover" />
              ) : (
                <div className="h-full w-full grid place-items-center text-muted">No image</div>
              )}
            </div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-widest text-muted">
              {(product.sport || "sports") + " · " + (product.category || "gear")}
            </div>
            <div className="text-2xl font-semibold mt-1">{product.name}</div>
            <div className="mt-2 flex items-center gap-3">
              <div className="text-sm text-muted">{product.brand || "Mixed brands"}</div>
              <div className="h-1 w-1 rounded-full bg-border" />
              <div className="text-sm">{formatMoney(product.priceCents, product.currency)}</div>
            </div>
          </div>
          <div className="text-sm leading-relaxed text-muted">{product.description || "—"}</div>
          <div className="flex flex-wrap gap-2">
            {product.tags?.slice(0, 10).map((t) => (
              <span key={t} className="text-xs px-2 py-1 rounded-full border border-border bg-panel/40 text-muted">
                {t}
              </span>
            ))}
          </div>
          <div className="pt-2 flex items-center justify-between gap-2">
            <a
              href={product.source.url || "#"}
              target={product.source.url ? "_blank" : undefined}
              rel="noreferrer"
              className={[
                "rounded-xl px-4 py-2 text-sm border transition",
                product.source.url
                  ? "border-border bg-panel/40 hover:bg-panel"
                  : "border-border/50 bg-panel/20 text-muted cursor-not-allowed",
              ].join(" ")}
            >
              View source
            </a>
            <div className="text-xs text-muted">
              source: <span className="text-[hsl(var(--accent2))]">{product.source.provider}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="noise" />
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem("gunjosa_theme") as Theme) || "void");
  const [query, setQuery] = useState("");
  const [sport, setSport] = useState<string>("");
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Product | null>(null);

  useEffect(() => {
    setThemeVars(theme);
    localStorage.setItem("gunjosa_theme", theme);
  }, [theme]);

  const searchParams = useMemo(() => {
    const sp = new URLSearchParams();
    if (query.trim()) sp.set("q", query.trim());
    if (sport) sp.set("sport", sport);
    sp.set("limit", "24");
    return sp;
  }, [query, sport]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetch(`/api/products?${searchParams.toString()}`)
      .then((r) => r.json() as Promise<ProductListResponse>)
      .then((data) => {
        if (cancelled) return;
        setItems(data.items || []);
      })
      .catch(() => {
        if (cancelled) return;
        setItems([]);
      })
      .finally(() => {
        if (cancelled) return;
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [searchParams]);

  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full blur-3xl opacity-35 bg-[radial-gradient(circle_at_center,hsl(var(--accent))_0%,transparent_60%)]" />
        <div className="absolute -top-10 right-10 h-[420px] w-[420px] rounded-full blur-3xl opacity-25 bg-[radial-gradient(circle_at_center,hsl(var(--accent2))_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:64px_64px] opacity-[0.22]" />
        <div className="noise" />
      </div>

      <div className="max-w-6xl mx-auto px-5 py-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <Logo />
            <div className="flex items-center gap-3">
              <button
                onClick={() => setTheme((t) => (t === "void" ? "carbon" : "void"))}
                className="rounded-xl border border-border bg-panel/40 hover:bg-panel px-4 py-2 text-sm"
              >
                Theme: <span className="text-[hsl(var(--accent2))]">{theme}</span>
              </button>
              <button
                onClick={() =>
                  fetch("/api/admin/ingest", { method: "POST" })
                    .then(() => fetch(`/api/products?${searchParams.toString()}`))
                    .then((r) => r.json() as Promise<ProductListResponse>)
                    .then((d) => setItems(d.items || []))
                    .catch(() => undefined)
                }
                className="rounded-xl border border-border bg-[hsl(var(--accent))] text-black hover:opacity-90 px-4 py-2 text-sm shadow-neon"
              >
                Refresh products
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-panel/30 shadow-glow p-5">
            <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
              <div className="flex-1">
                <div className="text-xs uppercase tracking-[0.3em] text-muted">Discover</div>
                <div className="text-3xl font-semibold mt-1">
                  Bats from <span className="text-[hsl(var(--accent2))]">different brands</span> &{" "}
                  <span className="text-[hsl(var(--accent))]">stores</span>
                </div>
                <div className="text-sm text-muted mt-2">
                  Currently powered by external APIs + curated picks. Later we can swap to your own products API.
                </div>
              </div>
              <div className="md:w-[420px]">
                <div className="rounded-2xl border border-border bg-[hsl(var(--bg))] px-4 py-3">
                  <div className="text-xs text-muted">Search</div>
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Try: cricket bat, baseball bat, brand…"
                    className="mt-1 w-full bg-transparent outline-none text-base"
                  />
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Pill active={!sport} onClick={() => setSport("")}>
                    All
                  </Pill>
                  <Pill active={sport === "cricket"} onClick={() => setSport("cricket")}>
                    Cricket
                  </Pill>
                  <Pill active={sport === "baseball"} onClick={() => setSport("baseball")}>
                    Baseball
                  </Pill>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="text-sm text-muted">
              {loading ? "Loading…" : `Showing ${items.length} products`}
            </div>
            <div className="text-xs text-muted">
              API: <span className="text-[hsl(var(--accent2))]">/api/products</span>
            </div>
          </div>

          {items.length === 0 && !loading ? (
            <div className="rounded-3xl border border-border bg-panel/30 p-10 text-center text-muted">
              No products yet. Click <span className="text-text">Refresh products</span> to ingest from external APIs.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((p) => (
                <ProductCard key={p._id} p={p} onOpen={() => setSelected(p)} />
              ))}
            </div>
          )}
        </div>
      </div>

      <Drawer open={!!selected} product={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

