function curatedBats() {
  const now = new Date();
  return [
    {
      name: "Gray-Nicolls Predator 3.0 Cricket Bat",
      brand: "Gray-Nicolls",
      sport: "cricket",
      category: "bat",
      description:
        "Professional grade English willow bat tuned for balance, pickup, and full-face power. Built for competitive play.",
      priceCents: 2499900,
      currency: "INR",
      images: ["https://cricketerboutique.com/wp-content/uploads/2024/07/gray-nicolls-predator.jpg"],
      tags: ["english willow", "premium", "power"],
      source: { provider: "curated", externalId: "gn-predator-3-0", fetchedAt: now },
    },
    {
      name: "MRF Genius Bat (English Willow)",
      brand: "MRF",
      sport: "cricket",
      category: "bat",
      description:
        "Power-hitting profile with thick edges and a confident pickup. Inspired by pro-grade designs for aggressive strokeplay.",
      priceCents: 2499900,
      currency: "INR",
      images: ["https://pbs.twimg.com/media/Ffg-mUtUcAYXRni.jpg"],
      tags: ["english willow", "thick edges", "pro inspired"],
      source: { provider: "curated", externalId: "mrf-genius", fetchedAt: now },
    },
    {
      name: "CEAT Hitman Edition Cricket Bat",
      brand: "CEAT",
      sport: "cricket",
      category: "bat",
      description:
        "Built for clean, powerful contact with a sturdy spine and forgiving sweet spot. Designed for hard-hitters.",
      priceCents: 1899900,
      currency: "INR",
      images: ["https://images.indianexpress.com/2018/04/rohit-sharma-m.jpg?resize=450"],
      tags: ["hitman", "power", "durable"],
      source: { provider: "curated", externalId: "ceat-hitman", fetchedAt: now },
    },
    {
      name: "SS Ton Players Grade Cricket Bat",
      brand: "SS",
      sport: "cricket",
      category: "bat",
      description:
        "Players-grade profile with responsive ping and controlled pickup. A dependable choice for all-round batting styles.",
      priceCents: 1599900,
      currency: "INR",
      images: ["https://images.prodirectsport.com/ProductImages/Main/214558_Main_Thumb_0594860.jpg"],
      tags: ["players grade", "balanced", "responsive"],
      source: { provider: "curated", externalId: "ss-ton-players", fetchedAt: now },
    },
    {
      name: "Kookaburra Kahuna Pro Cricket Bat",
      brand: "Kookaburra",
      sport: "cricket",
      category: "bat",
      description:
        "Classic Kahuna shape with a generous hitting zone and confident edges. Made for commanding drives and pulls.",
      priceCents: 2199900,
      currency: "INR",
      images: ["https://5.imimg.com/data5/SELLER/Default/2021/5/VK/KX/ML/130011203/red-cherry-kookaburra-leather-cricket-ball-1000x1000.png"],
      tags: ["kahuna", "classic", "big sweet spot"],
      source: { provider: "curated", externalId: "kookaburra-kahuna-pro", fetchedAt: now },
    },
  ];
}

module.exports = { curatedBats };

