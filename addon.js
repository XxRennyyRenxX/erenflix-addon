const { addonBuilder, serveHTTP } = require("stremio-addon-sdk");

const manifest = {
  id: "org.erenflix.addon",
  version: "1.0.1",
  name: "🔥 ErenFlix System",
  description: "Shows ErenFlix system user info + custom tiles",
  resources: ["catalog", "meta", "stream"],
  types: ["movie"],
  catalogs: [
    {
      type: "movie",
      id: "erenflix_board",
      name: "🔥 ErenFlix System Status"
    },
    {
      type: "movie",
      id: "erenflix_status",
      name: "ErenFlix Status"
    }
  ]
};

const builder = new addonBuilder(manifest);

// base path for assets when hosted on GitHub raw (you can change this)
const base = "https://raw.githubusercontent.com/XxRennyyRenxX/erenflix-addon/main/assets";

const tiles = [
  {
    id: "erenflix_user",
    name: "User: Starbabe",
    poster: base + "/erenflix_user.png",
    background: base + "/erenflix_user.png",
    description: "User information"
  },
  {
    id: "erenflix_plan",
    name: "Plan: Lifetime",
    poster: base + "/erenflix_plan.png",
    background: base + "/erenflix_plan.png",
    description: "Lifetime subscription active"
  },
  {
    id: "erenflix_expiry",
    name: "Expiry Date: 12/09/6070",
    poster: base + "/erenflix_expiry.png",
    background: base + "/erenflix_expiry.png",
    description: "Valid far into the future"
  },
  {
    id: "erenflix_vpn",
    name: "VPN Connected: London",
    poster: base + "/erenflix_vpn.png",
    background: base + "/erenflix_vpn.png",
    description: "Secure tunnel active"
  },
  {
    id: "erenflix_powered",
    name: "Powered by ErenFlix",
    poster: base + "/erenflix_powered.png",
    background: base + "/erenflix_powered.png",
    description: "System Powered by ErenFlix"
  }
];

builder.defineCatalogHandler(({ type, id }) => {
  if (type !== "movie") return Promise.resolve({ metas: [] });

  if (id === "erenflix_board" || id === "erenflix_status") {
    return Promise.resolve({
      metas: tiles.map(t => ({
        id: t.id,
        type: "movie",
        name: t.name,
        poster: t.poster,
        background: t.background,
        description: t.description
      }))
    });
  }

  return Promise.resolve({ metas: [] });
});

builder.defineMetaHandler(({ type, id }) => {
  const tile = tiles.find(t => t.id === id);
  if (!tile || type !== "movie") return Promise.resolve({ meta: {} });

  return Promise.resolve({
    meta: {
      id: tile.id,
      type: "movie",
      name: tile.name,
      poster: tile.poster,
      background: tile.background,
      description: tile.description,
      videos: []
    }
  });
});

builder.defineStreamHandler(() => {
  return Promise.resolve({ streams: [] });
});

const PORT = process.env.PORT || 7000;
serveHTTP(builder.getInterface(), { port: PORT });
console.log("🔥 ErenFlix running on http://localhost:" + PORT + "/manifest.json");
