/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON parsing middleware
  app.use(express.json());

  // API Route: GW1 Hall of Monuments query proxy to bypass CORS
  app.get("/api/hom", async (req, res) => {
    const { name } = req.query;
    if (!name || typeof name !== "string") {
      return res.status(400).json({ error: "Character name is required" });
    }

    try {
      // Normalise name casing like character-search.js:
      const formattedName = name.trim().toLowerCase().replace(/\b([a-z])/gi, (e) => e.toUpperCase());
      const url = `https://hom.guildwars2.com/character/${encodeURIComponent(formattedName)}`;
      
      const response = await fetch(url, {
        headers: {
          "Accept": "application/json",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
        }
      });

      if (!response.ok) {
        if (response.status === 400) {
          return res.status(400).json({
            error: "A karakter nem található! Kérjük, ellenőrizd a név helyesírását és győződj meg róla, hogy összekötötted a Guild Wars 1 fiókodat a Hall of Monuments-szel."
          });
        }
        return res.status(response.status).json({ 
          error: `ArenaNet API returned status ${response.status}. Ellenőrizd a nevet!` 
        });
      }

      const data = await response.json();
      if (!data.legacy_bits) {
        return res.status(400).json({
          error: "Nem található Hall of Monuments adat ehhez a karakterhez."
        });
      }

      // Decoder Class derived from ArenaNet YUI implementation
      class Base64Codec {
        static base64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
        static BASE64_BITS = 6;
        
        str: string;
        gval: number = 0;
        gused: number = Base64Codec.BASE64_BITS;
        gnext: number = 0;

        constructor(str: string) {
          this.str = str || "";
        }

        get(bits: number): number {
          let s = 0;
          let r = this.gval;
          let e = this.gused;
          let n = Base64Codec.BASE64_BITS - e;
          let u = bits;
          
          while (n < u) {
            if (n) {
              s += ((r >>> e) << (u - n)) >>> 0;
              u -= n;
            }
            if (this.gnext >= this.str.length) {
              r = 0;
            } else {
              r = Base64Codec.base64.indexOf(this.str.charAt(this.gnext));
              this.gnext += 1;
            }
            e = 0;
            n = Base64Codec.BASE64_BITS;
          }
          
          if (u) {
            s += (((r >>> e) % (1 << u)) << (u - n)) >>> 0;
            e += u;
          }
          
          this.gval = r;
          this.gused = e;
          
          return s & ((1 << bits) - 1);
        }
      }

      const resilienceKeys = [
        'Elite Canthan Armor', 'Elite Exotic Armor', 'Elite Kurzick Armor', 'Elite Luxon Armor',
        'Imperial Ascended Armor', 'Ancient Armor', 'Elite Sunspear Armor', 'Vabbian Armor',
        'Primeval Armor', 'Asuran Armor', 'Norn Armor', 'Silver Eagle Armor', 'Monument Armor',
        'Obsidian Armor', 'Granite Citadel Elite Armor', 'Granite Citadel Exclusive Armor',
        'Granite Citadel Ascended Armor', "Marhan's Grotto Elite Armor",
        "Marhan's Grotto Exclusive Armor", "Marhan's Grotto Ascended Armor"
      ];

      const fellowshipKeys = [
        'Zenmai', 'Norgu', 'Goren', 'Zhed Shadowhoof', 'General Morgahn', 'Margrid the Sly',
        'Tahlkora', 'Razah', 'Master of Whispers', 'Koss', 'Dunkoro', 'Melonni',
        'Acolyte Jin', 'Acolyte Sousuke', 'Vekk', 'Livia', 'Hayda', 'Ogden Stonehealer',
        'Pyre Fierceshot', 'Jora', 'Kahmu', 'Xandra', 'Anton', 'Gwen', 'Animal Companion',
        'Black Moa', 'Imperial Phoenix', 'Black Widow Spider', 'Olias', 'M.O.X.'
      ];

      const honorKeys = [
        'Eternal Champion', 'Eternal Commander', 'Eternal Skillz', 'Eternal Gladiator',
        'Eternal Hero', 'Eternal Lightbringer', 'Eternal Bookah', 'Eternal Delver',
        'Eternal Slayer', 'Eternal Ebon Vanguard Agent', 'Eternal Defender of Ascalon ',
        'Eternal Tyrian Cartographer ', 'Eternal Guardian of Tyria', 'Eternal Protector of Tyria',
        'Eternal Tyrian Skill Hunter', 'Eternal Tyrian Vanquisher', 'Eternal Canthan Cartographer ',
        'Eternal Guardian of Cantha', 'Eternal Protector of Cantha', 'Eternal Canthan Skill Hunter',
        'Eternal Canthan Vanquisher', 'Eternal Savior of the Kurzicks', 'Eternal Savior of the Luxons',
        'Eternal Elonian Cartographer ', 'Eternal Guardian of Elona', 'Eternal Protector of Elona',
        'Eternal Elonian Skill Hunter', 'Eternal Elonian Vanquisher', 'Eternal Ale-Hound',
        'Eternal Party Animal', 'Eternal Master of the North', 'Eternal Legendary Cartographer ',
        'Eternal Legendary Guardian', 'Eternal Legendary Skill Hunter', 'Eternal Legendary Vanquisher',
        'Eternal Fortune', 'Eternal Sweet Tooth', 'Eternal Spearmarshal', 'Eternal Survivor',
        '', // empty index
        'Eternal Treasure Hunter', 'Eternal Misfortune', 'Eternal Source of Wisdom',
        'Eternal Hero of Tyria', 'Eternal Hero of Cantha', 'Eternal Hero of Elona',
        "Eternal Conqueror of Sorrow's Furnace", 'Eternal Conqueror of the Deep',
        "Eternal Conqueror of Urgoz's Warren", 'Eternal Conqueror of the Fissure of Woe',
        'Eternal Conqueror of the Underworld', 'Eternal Conqueror of the Domain of Anguish',
        'Eternal Zaishen Supporter', 'Eternal Codex Disciple'
      ];

      const valorKeys = [
        'Destroyer Axe', 'Destroyer Bow', 'Destroyer Daggers', 'Destroyer Focus', 'Destroyer Maul',
        'Destroyer Scepter', 'Destroyer Scythe', 'Destroyer Shield', 'Destroyer Spear', 'Destroyer Staff', 'Destroyer Sword',
        'Tormented Axe', 'Tormented Bow', 'Tormented Daggers', 'Tormented Focus', 'Tormented Maul',
        'Tormented Scepter', 'Tormented Scythe', 'Tormented Shield', 'Tormented Spear', 'Tormented Staff', 'Tormented Sword',
        'Oppressor Axe', 'Oppressor Bow', 'Oppressor Daggers', 'Oppressor Focus', 'Oppressor Maul',
        'Oppressor Scepter', 'Oppressor Scythe', 'Oppressor Shield', 'Oppressor Spear', 'Oppressor Staff', 'Oppressor Sword'
      ];

      const checkRules = {
        fellowship: {
          rare: ["Black Moa", "Imperial Phoenix", "Black Widow Spider"],
          pet: ["Animal Companion"]
        },
        honor: {
          codex_commander: ["Eternal Commander", "Eternal Codex Disciple"],
          pvp: ["Eternal Hero", "Eternal Champion", "Eternal Gladiator", "Eternal Zaishen Supporter"]
        },
        resilience: {
          vabbian: ["Vabbian Armor"],
          obsidian: ["Obsidian Armor"],
          kurzick_luxon: ["Elite Luxon Armor", "Elite Kurzick Armor"]
        },
        valor: {
          destroyer: [
            "Destroyer Axe", "Destroyer Bow", "Destroyer Daggers", "Destroyer Focus", "Destroyer Maul",
            "Destroyer Scepter", "Destroyer Scythe", "Destroyer Shield", "Destroyer Spear", "Destroyer Staff", "Destroyer Sword"
          ],
          tormented: [
            "Tormented Axe", "Tormented Bow", "Tormented Daggers", "Tormented Focus", "Tormented Maul",
            "Tormented Scepter", "Tormented Scythe", "Tormented Shield", "Tormented Spear", "Tormented Staff", "Tormented Sword"
          ],
          oppressor: [
            "Oppressor Axe", "Oppressor Bow", "Oppressor Daggers", "Oppressor Focus", "Oppressor Maul",
            "Oppressor Scepter", "Oppressor Scythe", "Oppressor Shield", "Oppressor Spear", "Oppressor Staff", "Oppressor Sword"
          ]
        }
      };

      const s = new Base64Codec(data.legacy_bits);
      
      const resilience: { [key: string]: number } = {};
      let bitIdx = 0;
      for (const key of resilienceKeys) {
        if (key.length) resilience[key] = s.get(1);
        else s.get(1);
        bitIdx++;
      }
      s.get(32 - bitIdx);

      const fellowship: { [key: string]: number } = {};
      bitIdx = 0;
      for (const key of fellowshipKeys) {
        if (key.length) fellowship[key] = s.get(1);
        else s.get(1);
        bitIdx++;
      }
      s.get(32 - bitIdx);

      const honor: { [key: string]: number } = {};
      bitIdx = 0;
      for (const key of honorKeys) {
        if (key.length) honor[key] = s.get(1);
        else s.get(1);
        bitIdx++;
      }
      s.get(64 - bitIdx);

      const valor: { [key: string]: number } = {};
      bitIdx = 0;
      for (const key of valorKeys) {
        if (key.length) valor[key] = s.get(1);
        else s.get(1);
        bitIdx++;
      }
      s.get(64 - bitIdx);

      const devotion = {
        common: s.get(7),
        uncommon: s.get(7),
        rare: s.get(7),
        unique: s.get(7)
      };

      // 1. Devotion Points
      const devCount = devotion.common + devotion.uncommon + devotion.rare + devotion.unique;
      let devPoints = 0;
      if (devCount >= 1) devPoints += 1;
      if (devotion.rare >= 1) devPoints += 1;
      if (devotion.unique >= 1) devPoints += 1;
      if (devCount >= 20) devPoints += 2;
      if (devCount >= 30) devPoints += 1;
      if (devCount >= 40) devPoints += 1;
      if (devCount >= 50) devPoints += 1;

      // 2. Fellowship Points
      let heroes = 0, pets = 0, rarePet = 0;
      for (const key in fellowship) {
        if (fellowship[key]) {
          if (checkRules.fellowship.pet.indexOf(key) !== -1) {
            pets++;
          } else if (checkRules.fellowship.rare.indexOf(key) !== -1) {
            rarePet = 1;
            pets++;
          } else {
            heroes++;
          }
        }
      }
      const felCount = heroes + pets;
      let felPoints = 0;
      if (heroes >= 1) felPoints += 1;
      if (pets >= 1) felPoints += 1;
      if (rarePet >= 1) felPoints += 1;
      if (felCount >= 5) felPoints += 2;
      if (felCount >= 10) felPoints += 1;
      if (felCount >= 20) felPoints += 1;
      if (felCount >= 30) felPoints += 1;

      // 3. Honor Points
      let codexCommander = 0, pvp = 0, honCount = 0;
      for (const key in honor) {
        if (honor[key]) {
          if (checkRules.honor.codex_commander.indexOf(key) !== -1) {
            codexCommander = 1;
            pvp++;
          } else if (checkRules.honor.pvp.indexOf(key) !== -1) {
            pvp++;
          }
          honCount++;
        }
      }
      let honPoints = 3; // base 3
      if (honCount >= 1) honPoints += 2;
      if (pvp >= 1) honPoints += 3;
      if (honCount >= 5) honPoints += 3;
      if (honCount >= 10) honPoints += 1;
      if (honCount >= 15) honPoints += 1;
      if (honCount >= 20) honPoints += 1;
      if (honCount >= 25) honPoints += 1;
      if (honCount >= 30) honPoints += 1;
      if (honCount >= 35) honPoints += 1;
      if (honCount >= 40) honPoints += 1;

      // 4. Resilience Points
      let resCount = 0, vabbian = 0, obsidian = 0, kurzick_luxon = 0;
      for (const key in resilience) {
        if (resilience[key]) {
          resCount++;
          if (checkRules.resilience.vabbian.indexOf(key) !== -1) vabbian = 1;
          else if (checkRules.resilience.obsidian.indexOf(key) !== -1) obsidian = 1;
          else if (checkRules.resilience.kurzick_luxon.indexOf(key) !== -1) kurzick_luxon = 1;
        }
      }
      let resPoints = 0;
      if (resCount >= 1) resPoints += 1;
      if (resCount >= 3) resPoints += 1;
      if (resCount >= 5) resPoints += 2;
      if (resCount >= 7) resPoints += 1;
      if (kurzick_luxon) resPoints += 1;
      if (vabbian) resPoints += 1;
      if (obsidian) resPoints += 1;

      // 5. Valor Points
      let valCount = 0, destroyer = 0, tormented = 0, oppressor = 0;
      for (const key in valor) {
        if (valor[key]) {
          if (checkRules.valor.destroyer.indexOf(key) !== -1) destroyer++;
          else if (checkRules.valor.tormented.indexOf(key) !== -1) tormented++;
          else if (checkRules.valor.oppressor.indexOf(key) !== -1) oppressor++;
        }
      }
      valCount = destroyer + tormented + oppressor;
      let valPoints = 0;
      if (valCount >= 1) valPoints += 1;
      if (destroyer >= 1) valPoints += 1;
      if (tormented >= 1) valPoints += 1;
      if (oppressor >= 1) valPoints += 1;
      if (valCount >= 5) valPoints += 1;
      if (valCount >= 11) valPoints += 2;
      if (valCount >= 15) valPoints += 1;

      const totalPoints = devPoints + felPoints + honPoints + resPoints + valPoints;

      return res.json({
        total: totalPoints,
        points: totalPoints,
        devotion: devPoints,
        fellowship: felPoints,
        resilience: resPoints,
        valor: valPoints,
        honor: honPoints,
        monuments: {
          devotion: { points: devPoints },
          fellowship: { points: felPoints },
          resilience: { points: resPoints },
          valor: { points: valPoints },
          honor: { points: honPoints }
        },
        raw: {
          resilience,
          fellowship,
          honor,
          valor,
          devotion
        }
      });
    } catch (error: any) {
      console.error("Error fetching from ArenaNet HoM API:", error);
      return res.status(500).json({ 
        error: error.message || "Nem sikerült csatlakozni az ArenaNet HoM szerverhez." 
      });
    }
  });

  // API Route: GW2 v2 API proxy to bypass CORS
  app.get("/api/gw2/*", async (req, res) => {
    const targetPath = req.url.replace(/^\/api\/gw2\//, "");
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ error: "Authorization header is required" });
    }

    try {
      const url = `https://api.guildwars2.com/${targetPath}`;

      const response = await fetch(url, {
        headers: {
          "Authorization": authHeader,
          "Accept": "application/json"
        }
      });

      if (!response.ok) {
        const errorText = await response.text();
        try {
          const errorJson = JSON.parse(errorText);
          return res.status(response.status).json(errorJson);
        } catch {
          return res.status(response.status).json({ error: errorText || `ArenaNet returned status ${response.status}` });
        }
      }

      const data = await response.json();
      return res.json(data);
    } catch (error: any) {
      console.error("Error fetching from GW2 API proxy:", error);
      return res.status(500).json({ 
        error: error.message || "Nem sikerült csatlakozni a Guild Wars 2 API szerverhez." 
      });
    }
  });

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Enable Vite middleware for development or Static Assets for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[GW Hall of Monuments Hub] Server listening on http://localhost:${PORT}`);
  });
}

startServer();
