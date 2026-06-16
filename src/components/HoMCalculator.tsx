/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { HoMState, HoMPoints } from "../types";
import { calculateHoMPoints, HOM_REWARDS, HoMReward } from "../data";
import { 
  Award, Shield, Swords, Heart, Sparkles, BookOpen, CheckCircle, 
  HelpCircle, ChevronRight, TrendingUp, Info, ShoppingBag, Map, RefreshCw,
  Search, Flame
} from "lucide-react";

const INITIAL_HOM_STATE: HoMState = {
  linkedAccount: false,
  allFiveMonuments: false,
  devotion: {
    commonMinis: 0,
    rareMini: false,
    uniqueMini: false,
  },
  fellowship: {
    regularPet: false,
    rarePet: false,
    statueCount: 0,
  },
  resilience: {
    kurzickOrLuxon: false,
    vabbian: false,
    obsidian: false,
    armorCount: 0,
  },
  valor: {
    destroyer: false,
    oppressor: false,
    tormented: false,
    weaponCount: 0,
  },
  honor: {
    campaigns: {
      prophecies: false,
      factions: false,
      nightfall: false,
      eyeOfTheNorth: false,
    },
    eliteMissions: {
      fow: false,
      uw: false,
      deep: false,
      urgoz: false,
      torment: false,
    },
    gwamm: false,
    pvpTitle: false,
    titleCount: 0,
  },
  unlockedFellowship: {},
  unlockedResilience: {},
  unlockedValor: {},
  unlockedHonor: {},
  unlockedDevotion: {},
};

export default function HoMCalculator() {
  const [state, setState] = useState<HoMState>(() => {
    try {
      const saved = localStorage.getItem("hom_state");
      return saved ? JSON.parse(saved) : INITIAL_HOM_STATE;
    } catch {
      return INITIAL_HOM_STATE;
    }
  });

  const [points, setPoints] = useState<HoMPoints>({
    devotion: 0,
    fellowship: 0,
    resilience: 0,
    valor: 0,
    honor: 0,
    account: 0,
    total: 0
  });

  const [activeTab, setActiveTab] = useState<"devotion" | "fellowship" | "resilience" | "valor" | "honor">("devotion");

  // API Search States for Guild Wars 1 Character Hall of Monuments
  const [searchName, setSearchName] = useState<string>("");
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [apiResult, setApiResult] = useState<any | null>(null);
  const [successBanner, setSuccessBanner] = useState<string | null>(null);
  const [showConfirmReset, setShowConfirmReset] = useState<boolean>(false);

  const handleQueryHoM = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchName.trim()) return;

    setApiLoading(true);
    setApiError(null);
    setApiResult(null);

    try {
      const res = await fetch(`/api/hom?name=${encodeURIComponent(searchName.trim())}`);
      if (!res.ok) {
        throw new Error("Nem sikerült lekérdezni a megflelő oldalt. Biztosan létezik a karakter és össze van kötve a HoM fiókkal?");
      }
      const data = await res.json();
      
      if (data.error) {
        throw new Error(data.error);
      }

      // Check format
      const hasPoints = data.points !== undefined || data.total !== undefined || data.monuments !== undefined;
      if (!data || !hasPoints) {
        throw new Error("Nem jött vissza értékelhető HoM adat vagy a karakter nem található!");
      }

      setApiResult(data);
    } catch (err: any) {
      setApiError(err.message || "Hiba történt az adatok lekérése során.");
    } finally {
      setApiLoading(false);
    }
  };

  const handleImportFromApi = () => {
    if (!apiResult) return;
    
    const dPts = apiResult.monuments?.devotion?.points ?? apiResult.devotion ?? 0;
    const fPts = apiResult.monuments?.fellowship?.points ?? apiResult.fellowship ?? 0;
    const rPts = apiResult.monuments?.resilience?.points ?? apiResult.resilience ?? 0;
    const vPts = apiResult.monuments?.valor?.points ?? apiResult.valor ?? 0;
    const hPts = apiResult.monuments?.honor?.points ?? apiResult.honor ?? 0;
    
    setState((prevState) => {
      const updatedState = { ...prevState };
      
      // 1. Devotion mapping (max 8)
      if (dPts >= 1) updatedState.devotion.commonMinis = dPts >= 8 ? 50 : dPts >= 6 ? 40 : dPts >= 5 ? 30 : dPts >= 2 ? 20 : 1;
      updatedState.devotion.rareMini = dPts >= 1;
      updatedState.devotion.uniqueMini = dPts >= 4;
      
      // 2. Fellowship mapping (max 8)
      updatedState.fellowship.regularPet = fPts >= 1;
      updatedState.fellowship.rarePet = fPts >= 2;
      if (fPts >= 3) {
        updatedState.fellowship.statueCount = fPts >= 8 ? 30 : fPts >= 6 ? 20 : fPts >= 4 ? 10 : 1;
      } else {
        updatedState.fellowship.statueCount = 0;
      }
      
      // 3. Resilience mapping (max 8)
      if (rPts >= 1) {
        updatedState.resilience.armorCount = rPts >= 4 ? 7 : rPts >= 3 ? 5 : rPts >= 2 ? 3 : 1;
      } else {
        updatedState.resilience.armorCount = 0;
      }
      updatedState.resilience.kurzickOrLuxon = rPts >= 1;
      updatedState.resilience.vabbian = rPts >= 3;
      updatedState.resilience.obsidian = rPts >= 6;
      
      // 4. Valor mapping (max 8)
      if (vPts >= 1) {
        updatedState.valor.weaponCount = vPts >= 4 ? 15 : vPts >= 3 ? 11 : vPts >= 2 ? 5 : 1;
      } else {
        updatedState.valor.weaponCount = 0;
      }
      updatedState.valor.oppressor = vPts >= 1;
      updatedState.valor.destroyer = vPts >= 3;
      updatedState.valor.tormented = vPts >= 6;
      
      // 5. Honor mapping (max 8)
      if (hPts >= 1) {
        updatedState.honor.campaigns.prophecies = true;
        updatedState.honor.titleCount = hPts >= 7 ? 30 : hPts >= 5 ? 20 : hPts >= 3 ? 10 : 1;
      } else {
        updatedState.honor.titleCount = 0;
      }
      updatedState.honor.campaigns.factions = hPts >= 2;
      updatedState.honor.campaigns.nightfall = hPts >= 3;
      updatedState.honor.campaigns.eyeOfTheNorth = hPts >= 4;
      updatedState.honor.eliteMissions.fow = hPts >= 5;
      updatedState.honor.eliteMissions.uw = hPts >= 6;
      updatedState.honor.gwamm = hPts >= 7;
      updatedState.honor.pvpTitle = hPts >= 8;
      
      // Base linkage
      updatedState.linkedAccount = true;
      if (dPts > 0 && fPts > 0 && rPts > 0 && vPts > 0 && hPts > 0) {
        updatedState.allFiveMonuments = true;
      }

      // IMPORT REAL DETAILED granular items in a backward-compatible format!
      if (apiResult.raw) {
        const raw = apiResult.raw;
        
        updatedState.unlockedResilience = {};
        if (raw.resilience) {
          Object.keys(raw.resilience).forEach(k => {
            updatedState.unlockedResilience![k] = raw.resilience[k] === 1;
          });
        }
        
        updatedState.unlockedFellowship = {};
        if (raw.fellowship) {
          Object.keys(raw.fellowship).forEach(k => {
            updatedState.unlockedFellowship![k] = raw.fellowship[k] === 1;
          });
        }

        updatedState.unlockedValor = {};
        if (raw.valor) {
          Object.keys(raw.valor).forEach(k => {
            updatedState.unlockedValor![k] = raw.valor[k] === 1;
          });
        }

        updatedState.unlockedHonor = {};
        if (raw.honor) {
          Object.keys(raw.honor).forEach(k => {
            updatedState.unlockedHonor![k] = raw.honor[k] === 1;
          });
        }
      }
      
      return updatedState;
    });

    setSuccessBanner("Guild Wars 1 karaktered pontjai és részletes fejleményei sikeresen beillesztve az kalkulátorba! Tervezd meg a további fejlesztéseket.");
    setTimeout(() => {
      setSuccessBanner(null);
    }, 8000);
  };

  // Keep state synced and compute live points
  useEffect(() => {
    localStorage.setItem("hom_state", JSON.stringify(state));
    const calculated = calculateHoMPoints(state);
    setPoints(calculated);
  }, [state]);

  const handleResetChecklist = () => {
    setShowConfirmReset(true);
  };

  const handleConfirmReset = () => {
    setState(INITIAL_HOM_STATE);
    setShowConfirmReset(false);
  };

  const handleCancelReset = () => {
    setShowConfirmReset(false);
  };

  const setNestedState = (category: string, key: string, value: any) => {
    setState((prev: any) => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value
      }
    }));
  };

  const handleCampaignToggle = (campaign: "prophecies" | "factions" | "nightfall" | "eyeOfTheNorth") => {
    setState((prev) => ({
      ...prev,
      honor: {
        ...prev.honor,
        campaigns: {
          ...prev.honor.campaigns,
          [campaign]: !prev.honor.campaigns[campaign]
        }
      }
    }));
  };

  const handleEliteToggle = (mission: "fow" | "uw" | "deep" | "urgoz" | "torment") => {
    setState((prev) => ({
      ...prev,
      honor: {
        ...prev.honor,
        eliteMissions: {
          ...prev.honor.eliteMissions,
          [mission]: !prev.honor.eliteMissions[mission]
        }
      }
    }));
  };

  const toggleFellowshipItem = (itemKey: string) => {
    setState((prev: any) => {
      const current = prev.unlockedFellowship || {};
      const nextUnlocked = { ...current, [itemKey]: !current[itemKey] };
      
      const heroesList = [
        'Zenmai', 'Norgu', 'Goren', 'Zhed Shadowhoof', 'General Morgahn', 'Margrid the Sly',
        'Tahlkora', 'Razah', 'Master of Whispers', 'Koss', 'Dunkoro', 'Melonni',
        'Acolyte Jin', 'Acolyte Sousuke', 'Vekk', 'Livia', 'Hayda', 'Ogden Stonehealer',
        'Pyre Fierceshot', 'Jora', 'Kahmu', 'Xandra', 'Anton', 'Gwen', 'Olias', 'M.O.X.'
      ];
      const rarePetsList = ['Black Moa', 'Imperial Phoenix', 'Black Widow Spider'];
      
      const countStatues = heroesList.filter(h => nextUnlocked[h]).length;
      const regularPet = !!nextUnlocked['Animal Companion'];
      const rarePet = rarePetsList.some(p => nextUnlocked[p]);
      
      return {
        ...prev,
        unlockedFellowship: nextUnlocked,
        fellowship: {
          ...prev.fellowship,
          statueCount: countStatues,
          regularPet,
          rarePet
        }
      };
    });
  };

  const toggleResilienceItem = (itemKey: string) => {
    setState((prev: any) => {
      const current = prev.unlockedResilience || {};
      const nextUnlocked = { ...current, [itemKey]: !current[itemKey] };
      
      const countArmors = Object.keys(nextUnlocked).filter(k => nextUnlocked[k]).length;
      const kurzickOrLuxon = !!(nextUnlocked['Elite Kurzick Armor'] || nextUnlocked['Elite Luxon Armor']);
      const vabbian = !!nextUnlocked['Vabbian Armor'];
      const obsidian = !!nextUnlocked['Obsidian Armor'];
      
      return {
        ...prev,
        unlockedResilience: nextUnlocked,
        resilience: {
          kurzickOrLuxon,
          vabbian,
          obsidian,
          armorCount: countArmors
        }
      };
    });
  };

  const toggleValorItem = (itemKey: string) => {
    setState((prev: any) => {
      const current = prev.unlockedValor || {};
      const nextUnlocked = { ...current, [itemKey]: !current[itemKey] };
      
      const countWeapons = Object.keys(nextUnlocked).filter(k => nextUnlocked[k]).length;
      const hasDestroyer = Object.keys(nextUnlocked).some(k => k.startsWith('Destroyer') && nextUnlocked[k]);
      const hasOppressor = Object.keys(nextUnlocked).some(k => k.startsWith('Oppressor') && nextUnlocked[k]);
      const hasTormented = Object.keys(nextUnlocked).some(k => k.startsWith('Tormented') && nextUnlocked[k]);
      
      return {
        ...prev,
        unlockedValor: nextUnlocked,
        valor: {
          destroyer: hasDestroyer,
          oppressor: hasOppressor,
          tormented: hasTormented,
          weaponCount: countWeapons
        }
      };
    });
  };

  const otherTitlesList = [
    'Eternal Lightbringer', 'Eternal Bookah', 'Eternal Delver', 'Eternal Slayer', 
    'Eternal Ebon Vanguard Agent', 'Eternal Defender of Ascalon ', 'Eternal Tyrian Cartographer ', 
    'Eternal Guardian of Tyria', 'Eternal Protector of Tyria', 'Eternal Tyrian Skill Hunter', 
    'Eternal Tyrian Vanquisher', 'Eternal Canthan Cartographer ', 'Eternal Guardian of Cantha', 
    'Eternal Protector of Cantha', 'Eternal Canthan Skill Hunter', 'Eternal Canthan Vanquisher', 
    'Eternal Savior of the Kurzicks', 'Eternal Savior of the Luxons', 'Eternal Elonian Cartographer ', 
    'Eternal Guardian of Elona', 'Eternal Protector of Elona', 'Eternal Elonian Skill Hunter', 
    'Eternal Elonian Vanquisher', 'Eternal Ale-Hound', 'Eternal Party Animal', 
    'Eternal Master of the North', 'Eternal Legendary Cartographer ', 'Eternal Legendary Guardian', 
    'Eternal Legendary Skill Hunter', 'Eternal Legendary Vanquisher', 'Eternal Fortune', 
    'Eternal Sweet Tooth', 'Eternal Spearmarshal', 'Eternal Survivor', 'Eternal Treasure Hunter', 
    'Eternal Misfortune', 'Eternal Source of Wisdom', 'Eternal Zaishen Supporter', 'Eternal Codex Disciple'
  ];

  const toggleHonorItem = (itemKey: string) => {
    setState((prev: any) => {
      const current = prev.unlockedHonor || {};
      const nextUnlocked = { ...current, [itemKey]: !current[itemKey] };
      
      const countTitles = otherTitlesList.filter(t => nextUnlocked[t]).length;
      
      return {
        ...prev,
        unlockedHonor: nextUnlocked,
        honor: {
          ...prev.honor,
          titleCount: countTitles
        }
      };
    });
  };

  // Recommendations generator
  interface Recommendation {
    id: string;
    monumentName: string;
    title: string;
    points: number;
    difficulty: "Nagyon Könnyű" | "Könnyű" | "Közepes" | "Nehéz" | "Extrém";
    difficultyColor: string;
    cost: "Ingyenes" | "Olcsó" | "Közepes" | "Drága" | "Extrém Drága";
    costColor: string;
    guide: string;
  }

  const getRecommendations = (): Recommendation[] => {
    const list: Recommendation[] = [];

    // 1. Account linking
    if (!state.linkedAccount && points.total < 50) {
      list.push({
        id: "link",
        monumentName: "Fiók",
        title: "Kapcsold össze a Guild Wars 1 és Guild Wars 2 fiókodat",
        points: 3,
        difficulty: "Nagyon Könnyű",
        difficultyColor: "text-emerald-400 font-bold",
        cost: "Ingyenes",
        costColor: "text-emerald-400 font-bold",
        guide: "Látogasd meg az account.arena.net oldalt, és kapcsold össze a régi és új játékosfiókodat! Dedikálj ezután egyetlen olcsó tárgyat a Hall of Monuments-ben, és azonnal megkapod ezt a hatalmas +3 pont bónuszt."
      });
    }

    // 2. All 5 monuments
    const hasAnyDev = state.devotion.commonMinis > 0 || state.devotion.rareMini || state.devotion.uniqueMini;
    const hasAnyFel = state.fellowship.regularPet || state.fellowship.rarePet || state.fellowship.statueCount > 0;
    const hasAnyRes = state.resilience.kurzickOrLuxon || state.resilience.vabbian || state.resilience.obsidian || state.resilience.armorCount > 0;
    const hasAnyVal = state.valor.destroyer || state.valor.oppressor || state.valor.tormented || state.valor.weaponCount > 0;
    const hasAnyHon = state.honor.gwamm || state.honor.pvpTitle || state.honor.titleCount > 0 || 
                      Object.values(state.honor.campaigns).some(Boolean) || Object.values(state.honor.eliteMissions).some(Boolean);

    const hasAll = hasAnyDev && hasAnyFel && hasAnyRes && hasAnyVal && hasAnyHon;
    if (!hasAll && points.total < 50) {
      list.push({
        id: "all_five",
        monumentName: "Fiók",
        title: "Dedikálj legalább 1 tárgyat mind az 5 Monument-ben",
        points: 2,
        difficulty: "Könnyű",
        difficultyColor: "text-emerald-400",
        cost: "Olcsó",
        costColor: "text-emerald-400",
        guide: "Ha mind az 5 különböző észlelési oltárban (Devotion, Fellowship, Resilience, Valor, Honor) feloldasz legalább egyetlen kis apróságot (például egy mini, egy pet, egy olcsó fegyver, egy alap elite páncél és egy befejezett kampány történet), a játék megjutalmaz még egy +2 pont bónusszal!"
      });
    }

    // 3. Devotion (Minis)
    if (points.devotion < 8) {
      if (state.devotion.commonMinis === 0) {
        list.push({
          id: "mini_first",
          monumentName: "Devotion",
          title: "Újonc Miniatűr Dedikálása (Bármilyen Mini)",
          points: 1,
          difficulty: "Nagyon Könnyű",
          difficultyColor: "text-emerald-400",
          cost: "Olcsó",
          costColor: "text-emerald-400",
          guide: "Szerezz be bármilyen egyszerű, fehér (common) minit Kamadan-ban más játékosoktól (kb. 1-2 Platinum áron) vagy nyiss ki egy születésnapi ajándékot (Birthday Present), majd dedikáld a Monument of Devotion-ben!"
        });
      }
      if (state.devotion.commonMinis > 0 && state.devotion.commonMinis < 20) {
        list.push({
          id: "mini_20",
          monumentName: "Devotion",
          title: "Gyűjts össze 20 db Miniatűrt",
          points: 1,
          difficulty: "Könnyű",
          difficultyColor: "text-yellow-400",
          cost: "Közepes",
          costColor: "text-yellow-400",
          guide: "Vásárolj fehér (common) miniket olcsó csomagokban Kamadan-ban (gyakran az aktív játékosok jelképes Platinumért vagy Ectoplasm-ért adnak sokat halomban, mert nekik már felesleges)."
        });
      }
      if (!state.devotion.rareMini) {
        list.push({
          id: "mini_rare",
          monumentName: "Devotion",
          title: "Arany (Rare) Miniatűr Dedikálása",
          points: 1,
          difficulty: "Könnyű",
          difficultyColor: "text-emerald-400",
          cost: "Olcsó",
          costColor: "text-emerald-400",
          guide: "Keress egy arany keretes arany minit (pl. Shiro, Lich, Prince Rurik). Ezeknek az ára más játékosoktól viszonylag alacsony, kb. 5-10 Platinum."
        });
      }
      if (!state.devotion.uniqueMini) {
        list.push({
          id: "mini_unique",
          monumentName: "Devotion",
          title: "Zöld (Unique) Miniatűr Dedikálása (Pl. Black Moa Chick)",
          points: 1,
          difficulty: "Közepes",
          difficultyColor: "text-yellow-400",
          cost: "Közepes",
          costColor: "text-yellow-400",
          guide: "A 'Black Moa Chick' (Fekete Moa Csibe) küldetéssorozattal teljesen ingyen megszerezhető GW1-ben! Vagy szerezhetsz zöld minit Birthday Present kártyákból is."
        });
      }
    }

    // 4. Fellowship (Pets / Heroes)
    if (points.fellowship < 8) {
      if (!state.fellowship.regularPet) {
        list.push({
          id: "pet_regular",
          monumentName: "Fellowship",
          title: "Dedikálj egy tetszőleges Rendes Háziállatot (Regular Pet)",
          points: 1,
          difficulty: "Nagyon Könnyű",
          difficultyColor: "text-emerald-400",
          cost: "Ingyenes",
          costColor: "text-emerald-400",
          guide: "Ha Ranger vagy (vagy felveszed a Ranger alosztályt secondary-nek), menj ki egy vadon lévő normál állathoz (pl. Lynx, Wolf, Melandru's Stalker), szelídítsd meg a 'Charm Animal' képességgel, húzd fel szinten 20-ra (pl. Zaishen Menagerie-ben gyorsan megy), és dedikáld!"
        });
      }
      if (!state.fellowship.rarePet) {
        list.push({
          id: "pet_rare",
          monumentName: "Fellowship",
          title: "Ritka Pet (Fekete Moa vagy Birodalmi Főnix) Megszelídítése",
          points: 1,
          difficulty: "Közepes",
          difficultyColor: "text-yellow-400",
          cost: "Ingyenes",
          costColor: "text-emerald-400",
          guide: "A Canthan Factions kampány végén, a császár tróntermében ingyen megszelídítheted az Imperial Phoenix-et, vagy elvégezheted a Black Moa küldetést Kurzick területen a Fekete Moa kedvéért!"
        });
      }
      if (state.fellowship.statueCount === 0) {
        list.push({
          id: "hero_first",
          monumentName: "Fellowship",
          title: "M.O.X. vagy bármelyik Hős Szobrának Dedikálása",
          points: 1,
          difficulty: "Nagyon Könnyű",
          difficultyColor: "text-emerald-400",
          cost: "Ingyenes",
          costColor: "text-emerald-400",
          guide: "Ha eléred a 10-es szintet bármelyik kampányban, menj el Eye of the North kapujába, ahol M.O.X., a Gólem hős azonnal és teljesen ingyen csatlakozik hozzád. Menj el vele a Hall of Monuments-be, és azonnal dedikálhatod őt!"
        });
      }
    }

    // 5. Resilience (Armors)
    if (points.resilience < 8) {
      if (state.resilience.armorCount === 0) {
        list.push({
          id: "armor_first",
          monumentName: "Resilience",
          title: "Vásárolj és Dedikálj egy tetszőleges Elite Páncélszettet",
          points: 1,
          difficulty: "Közepes",
          difficultyColor: "text-yellow-400",
          cost: "Közepes",
          costColor: "text-yellow-400",
          guide: "Bármelyik olcsó Elite páncélszett (pl. Elite Sunspear, Elite Kurzick/Luxon) megfelel a 1,5k / darab armor gyűjtőhelyeken. Szükséged lesz 50-70 Platinumra és kézműves anyagokra."
        });
      }
      if (!state.resilience.kurzickOrLuxon) {
        list.push({
          id: "armor_kurz",
          monumentName: "Resilience",
          title: "Vásárolj egy Elite Kurzick vagy Elite Luxon Oltárszettet",
          points: 1,
          difficulty: "Közepes",
          difficultyColor: "text-yellow-400",
          cost: "Drága",
          costColor: "text-amber-500",
          guide: "Keresd fel a Kurzick House zu Heltzer-t, vagy a Luxon Cavalon-t. Egy teljes Elite szett darabonként kb. 15 Platinumért és 10,005 Luxon/Kurzick faction pontért adható el."
        });
      }
      if (!state.resilience.vabbian) {
        list.push({
          id: "armor_vabbi",
          monumentName: "Resilience",
          title: "Vabbian Páncél Elkészítése",
          points: 1,
          difficulty: "Nehéz",
          difficultyColor: "text-amber-500",
          cost: "Extrém Drága",
          costColor: "text-rose-500",
          guide: "Vabbi-ban (Nightfall kampány végén) kézművesedheted. Rengeteg Rubints és zafírt (Ruby / Sapphire) és sok borostyánt igényel. Közel 200 Platinum értékű luxus páncél!"
        });
      }
    }

    // 6. Valor (Weapons)
    if (points.valor < 8) {
      if (state.valor.weaponCount === 0) {
        list.push({
          id: "weapon_first",
          monumentName: "Valor",
          title: "Sereghajtó Destroyer- vagy Oppressor Fegyver Dedikálása",
          points: 1,
          difficulty: "Közepes",
          difficultyColor: "text-yellow-400",
          cost: "Közepes",
          costColor: "text-yellow-400",
          guide: "Készíts egy fegyvert és dedikáld. A Destroyer a Shiverpeaks-beli Slaver's Exile bejárata előtt kézművesíthető, az Oppressor pedig a War in Kryta érmeiből ingyen farmolható."
        });
      }
      if (!state.valor.oppressor) {
        list.push({
          id: "weapon_opp",
          monumentName: "Valor",
          title: "Szerezz meg egy Oppressor fegyvert farmolással",
          points: 1,
          difficulty: "Közepes",
          difficultyColor: "text-yellow-400",
          cost: "Ingyenes",
          costColor: "text-emerald-400",
          guide: "Csináld a 'War in Kryta' vagy a 'Hearts of the North' napi feladatokat orgyilkosságokkal, hogy érmeket (Medals of Honor) kapj. 10 Medal-t és 250 War Supplies-t beváltva kapsz egy teljesen ingyenes Oppressor fegyvert oroszlánszív kapujában!"
        });
      }
      if (!state.valor.destroyer) {
        list.push({
          id: "weapon_dest",
          monumentName: "Valor",
          title: "Destroyer Weapon Craftolása",
          points: 1,
          difficulty: "Nehéz",
          difficultyColor: "text-amber-500",
          cost: "Drága",
          costColor: "text-amber-550",
          guide: "Eye of the North-ban, Balthazar oltára előtt kérheted a fegyverkovácsot. Szükséges darabok fegyverenként: 10 Gyémánt, 10 Onyx Shard és 250 Granite Slab, 100 Iron, meg kb. 5 Platinum."
        });
      }
    }

    // 7. Honor (Campaigns & Missions)
    if (points.honor < 8) {
      const campKeys: Array<"prophecies" | "factions" | "nightfall" | "eyeOfTheNorth"> = ["prophecies", "factions", "nightfall", "eyeOfTheNorth"];
      const missingCamp = campKeys.filter(k => !state.honor.campaigns[k]);
      if (missingCamp.length > 0) {
        list.push({
          id: "campaign_finish",
          monumentName: "Honor",
          title: `Végezd el valamelyik hiányzó GW1 kampányt (${missingCamp.length}db maradt)`,
          points: 1,
          difficulty: "Közepes",
          difficultyColor: "text-yellow-400",
          cost: "Ingyenes",
          costColor: "text-emerald-400",
          guide: `Kampányok amelyek még hiányoznak: ${missingCamp.map(c => c.toUpperCase()).join(", ")}. Befejezésük után nyiss ki szobrot a HoM-ban!`
        });
      }
    }

    // Sort by easiest difficulty first
    const difficultyWeight = { "Nagyon Könnyű": 1, "Könnyű": 2, "Közepes": 3, "Nehéz": 4, "Extrém": 5 };
    return list.sort((a, b) => difficultyWeight[a.difficulty] - difficultyWeight[b.difficulty]).slice(0, 5);
  };

  const currentRecs = getRecommendations();

  // Selected Monument Checklist items
  const renderTabChecklist = () => {
    switch (activeTab) {
      case "account":
        return (
          <div className="space-y-5">
            <h4 className="text-sm font-sans font-bold text-amber-500 flex items-center gap-2 border-b border-neutral-800 pb-2">
              <Award className="w-4 h-4" /> Alap és Észlelési Pontok (Account Base)
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3 bg-neutral-950/40 p-4 rounded-lg border border-neutral-800/40">
                <input
                  type="checkbox"
                  disabled
                  className="accent-amber-500 w-5 h-5 rounded mt-0.5 shrink-0 pointer-events-none opacity-80"
                  checked={state.linkedAccount}
                />
                <div>
                  <h5 className="font-semibold text-neutral-200 text-sm">Fiókok összekötve (Linked Accounts) • +3 Pont</h5>
                  <p className="text-xs text-neutral-500 mt-1">Összekötötted a Guild Wars 1 és Guild Wars 2 fiókjaidat az ArenaNet oldalán, és dedikáltál legalább egyetlen tárgyat.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-neutral-950/40 p-4 rounded-lg border border-neutral-800/40">
                <input
                  type="checkbox"
                  disabled
                  className="accent-amber-500 w-5 h-5 rounded mt-0.5 shrink-0 pointer-events-none opacity-80"
                  checked={state.allFiveMonuments}
                />
                <div>
                  <h5 className="font-semibold text-neutral-200 text-sm">Mind az 5 Monument tartalmaz dedikálást • +2 Pont</h5>
                  <p className="text-xs text-neutral-500 mt-1">Dedikáltál legalább egy-egy tárgyat mind az 5 különböző észlelési oltáron (Devotion, Fellowship, Resilience, Valor, Honor).</p>
                </div>
              </div>

              <div className="bg-neutral-950/20 p-4 rounded-lg border border-neutral-800/40 text-xs text-neutral-400 space-y-2">
                <span className="font-bold text-neutral-300 block mb-1">Hogyan működnek a Mérföldkő pontok?</span>
                <p>Ezen a fenti 5 bázisponton kívül az Account monument automatikusan ad további +1-1 pontot minden elért 5, 10, 15, 20, 25 teljes pont után. Ez a calculator automatikusan kiszámítja és hozzádja ezt is!</p>
              </div>
            </div>
          </div>
        );

      case "devotion":
        return (
          <div className="space-y-5">
            <h4 className="text-sm font-sans font-bold text-amber-500 flex items-center gap-2 border-b border-neutral-800 pb-2">
              <Sparkles className="w-4 h-4" /> Monument of Devotion (Miniatűrök)
            </h4>
            
            <div className="space-y-4">
              <div className="space-y-2 bg-neutral-950/40 p-4 rounded-lg border border-neutral-800/40">
                <span className="text-xs text-neutral-400 font-bold block mb-1">
                  Közönséges Miniatűrök Száma (Common Minis):
                </span>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="0"
                    max="50"
                    disabled
                    className="flex-1 accent-amber-500 h-2 bg-neutral-800 rounded-lg pointer-events-none opacity-60"
                    value={state.devotion.commonMinis}
                  />
                  <span className="text-sm font-bold font-mono text-amber-400 bg-neutral-900 border border-neutral-800 px-3 py-1 rounded w-16 text-center">
                    {state.devotion.commonMinis} / 50
                  </span>
                </div>
                <p className="text-[10px] text-neutral-500 mt-1">Mérföldkövek: 1 mini, 20 mini, 30 mini, 40 mini (+1 pt mindegyik), 50 mini (+2 pt).</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 bg-neutral-950/30 p-3.5 rounded-lg border border-neutral-800/40">
                  <input
                    type="checkbox"
                    disabled
                    className="accent-amber-500 w-4.5 h-4.5 rounded mt-0.5 shrink-0 pointer-events-none opacity-80"
                    checked={state.devotion.rareMini}
                  />
                  <div>
                    <h5 className="font-semibold text-neutral-200 text-xs">Arany (Rare) Miniatűr • +1 Pont</h5>
                    <p className="text-[10px] text-neutral-500 mt-0.5">Pl. Shiro, Prince Rurik, Lich...</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-neutral-950/30 p-3.5 rounded-lg border border-neutral-800/40">
                  <input
                    type="checkbox"
                    disabled
                    className="accent-amber-500 w-4.5 h-4.5 rounded mt-0.5 shrink-0 pointer-events-none opacity-80"
                    checked={state.devotion.uniqueMini}
                  />
                  <div>
                    <h5 className="font-semibold text-neutral-200 text-xs">Zöld (Unique) Miniatűr • +1 Pont</h5>
                    <p className="text-[10px] text-neutral-500 mt-0.5">Pl. Black Moa Chick, Imperial Phoenix...</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case "fellowship":
        return (
          <div className="space-y-5">
            <h4 className="text-sm font-sans font-bold text-amber-500 flex items-center gap-2 border-b border-neutral-800 pb-2">
              <Heart className="w-4 h-4" /> Monument of Fellowship (Háziállatok & Hősök)
            </h4>

            <div className="space-y-4">
              <div className="space-y-2 bg-neutral-950/40 p-4 rounded-lg border border-neutral-800/40">
                <span className="text-xs text-neutral-400 font-bold block mb-1">
                  Dedikált Hős és Hagyományos Szobrok Száma:
                </span>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="0"
                    max="30"
                    disabled
                    className="flex-1 accent-amber-500 h-2 bg-neutral-800 rounded-lg pointer-events-none opacity-60"
                    value={state.fellowship.statueCount}
                  />
                  <span className="text-sm font-bold font-mono text-amber-400 bg-neutral-900 border border-neutral-800 px-3 py-1 rounded w-16 text-center">
                    {state.fellowship.statueCount} / 30
                  </span>
                </div>
                <p className="text-[10px] text-neutral-500 mt-1">Hős szobrok mérföldkövei: 1-nél (+1 pt), 10-nél (+1 pt), 20-nál (+1 pt), 30-nál (+3 pt).</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 bg-neutral-950/30 p-3.5 rounded-lg border border-neutral-800/40">
                  <input
                    type="checkbox"
                    disabled
                    className="accent-amber-500 w-4.5 h-4.5 rounded mt-0.5 shrink-0 pointer-events-none opacity-80"
                    checked={state.fellowship.regularPet}
                  />
                  <div>
                    <h5 className="font-semibold text-neutral-200 text-xs">Sima Született Pet (Regular Animal) • +1 Pont</h5>
                    <p className="text-[10px] text-neutral-500 mt-0.5">Bármilyen lvl 20 tamed companion (pl. Lynx, Melandru's Stalker)</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-neutral-950/30 p-3.5 rounded-lg border border-neutral-800/40">
                  <input
                    type="checkbox"
                    disabled
                    className="accent-amber-500 w-4.5 h-4.5 rounded mt-0.5 shrink-0 pointer-events-none opacity-80"
                    checked={state.fellowship.rarePet}
                  />
                  <div>
                    <h5 className="font-semibold text-neutral-200 text-xs">Ritka (Rare) Háziállat • +1 Pont</h5>
                    <p className="text-[10px] text-neutral-500 mt-0.5">Black Moa, Imperial Phoenix, vagy Black Widow Spider</p>
                  </div>
                </div>
              </div>

              {/* Grand Detailed Manual Checklists */}
              <div className="border-t border-neutral-800/80 pt-5 mt-5 space-y-4">
                <h5 className="text-xs font-bold text-amber-500 uppercase tracking-wider flex items-center gap-2">
                  <Heart className="w-3.5 h-3.5 animate-pulse" />
                  Dedikált Hősök és Háziállatok Részletes Állapota:
                </h5>
                <p className="text-[10px] text-neutral-500">
                  Az alábbi listában láthatók a karaktered alapján feloldott és dedikált egyedi Hősök és Háziállatok állapota (csak megtekinthető, a karakter lekérdezésével szinkronizálódik).
                </p>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-2.5 max-h-[280px] overflow-y-auto pr-1">
                  {[
                    { key: "Animal Companion", label: "Animal Companion (Sima Pet)", isPet: true },
                    { key: "Black Moa", label: "Black Moa (Ritka Pet)", isPet: true },
                    { key: "Imperial Phoenix", label: "Imperial Phoenix (Ritka Pet)", isPet: true },
                    { key: "Black Widow Spider", label: "Black Widow Spider (Ritka Pet)", isPet: true },
                    { key: "M.O.X.", label: "M.O.X. (Gólem)", isPet: false },
                    { key: "Zenmai", label: "Zenmai (Assassin)", isPet: false },
                    { key: "Koss", label: "Koss (Warrior)", isPet: false },
                    { key: "Gwen", label: "Gwen (Mesmer)", isPet: false },
                    { key: "Livia", label: "Livia (Necro)", isPet: false },
                    { key: "Razah", label: "Razah (Ritualist)", isPet: false },
                    { key: "Norgu", label: "Norgu (Mesmer)", isPet: false },
                    { key: "Goren", label: "Goren (Warrior)", isPet: false },
                    { key: "Zhed Shadowhoof", label: "Zhed Shadowhoof", isPet: false },
                    { key: "General Morgahn", label: "General Morgahn", isPet: false },
                    { key: "Margrid the Sly", label: "Margrid the Sly", isPet: false },
                    { key: "Tahlkora", label: "Tahlkora (Monk)", isPet: false },
                    { key: "Master of Whispers", label: "Master of Whispers", isPet: false },
                    { key: "Dunkoro", label: "Dunkoro (Monk)", isPet: false },
                    { key: "Melonni", label: "Melonni (Dervish)", isPet: false },
                    { key: "Acolyte Jin", label: "Acolyte Jin (Ranger)", isPet: false },
                    { key: "Acolyte Sousuke", label: "Acolyte Sousuke (Eles)", isPet: false },
                    { key: "Vekk", label: "Vekk (Elementalist)", isPet: false },
                    { key: "Hayda", label: "Hayda (Paragon)", isPet: false },
                    { key: "Ogden Stonehealer", label: "Ogden", isPet: false },
                    { key: "Pyre Fierceshot", label: "Pyre (Ranger)", isPet: false },
                    { key: "Jora", label: "Jora (Warrior)", isPet: false },
                    { key: "Kahmu", label: "Kahmu (Dervish)", isPet: false },
                    { key: "Xandra", label: "Xandra (Ritualist)", isPet: false },
                    { key: "Anton", label: "Anton (Assassin)", isPet: false },
                    { key: "Olias", label: "Olias (Necro)", isPet: false },
                  ].map((item) => {
                    const isChecked = !!(state.unlockedFellowship?.[item.key]);
                    return (
                      <div
                        key={item.key}
                        className={`text-[10px] text-left p-2 rounded-lg border transition-all flex items-center justify-between gap-1.5 ${
                          isChecked
                            ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-300 font-bold"
                            : "bg-neutral-950/40 border-neutral-800/60 text-neutral-400"
                        }`}
                      >
                        <span className="truncate">{item.label}</span>
                        <input
                          type="checkbox"
                          disabled
                          checked={isChecked}
                          className="accent-emerald-500 shrink-0 w-3 h-3 pointer-events-none opacity-80"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        );

      case "resilience":
        return (
          <div className="space-y-5">
            <h4 className="text-sm font-sans font-bold text-amber-500 flex items-center gap-2 border-b border-neutral-800 pb-2">
              <Shield className="w-4 h-4" /> Monument of Resilience (Elite Páncélzatok)
            </h4>

            <div className="space-y-4">
              <div className="space-y-2 bg-neutral-950/40 p-4 rounded-lg border border-neutral-800/40">
                <span className="text-xs text-neutral-400 font-bold block mb-1">
                  További Elite páncélszettek száma:
                </span>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="0"
                    max="7"
                    disabled
                    className="flex-1 accent-amber-500 h-2 bg-neutral-800 rounded-lg pointer-events-none opacity-60"
                    value={state.resilience.armorCount}
                  />
                  <span className="text-sm font-bold font-mono text-amber-400 bg-neutral-900 border border-neutral-800 px-3 py-1 rounded w-16 text-center">
                    {state.resilience.armorCount} / 7
                  </span>
                </div>
                <p className="text-[10px] text-neutral-500 mt-1">Páncélsetek szobrainak mérföldkövei: 1-nél (+1 pt), 3-nál (+1 pt), 5-nél (+1 pt), 7-nél (+1 pt).</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-start gap-3 bg-neutral-950/30 p-3.5 rounded-lg border border-neutral-800/40">
                  <input
                    type="checkbox"
                    disabled
                    className="accent-amber-500 w-4.5 h-4.5 rounded mt-0.5 shrink-0 pointer-events-none opacity-80"
                    checked={state.resilience.kurzickOrLuxon}
                  />
                  <div>
                    <h5 className="font-semibold text-neutral-200 text-xs">Elite Kurzick / Luxon • +1 Pont</h5>
                    <p className="text-[10px] text-neutral-500 mt-0.5">Prestigious Factions Oltár setek</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-neutral-950/30 p-3.5 rounded-lg border border-neutral-800/40">
                  <input
                    type="checkbox"
                    disabled
                    className="accent-amber-500 w-4.5 h-4.5 rounded mt-0.5 shrink-0 pointer-events-none opacity-80"
                    checked={state.resilience.vabbian}
                  />
                  <div>
                    <h5 className="font-semibold text-neutral-200 text-xs">Vabbian Páncél • +1 Pont</h5>
                    <p className="text-[10px] text-neutral-500 mt-0.5">Luxus drágakőset Nightfall-ból</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-neutral-950/30 p-3.5 rounded-lg border border-neutral-800/40">
                  <input
                    type="checkbox"
                    disabled
                    className="accent-amber-500 w-4.5 h-4.5 rounded mt-0.5 shrink-0 pointer-events-none opacity-80"
                    checked={state.resilience.obsidian}
                  />
                  <div>
                    <h5 className="font-semibold text-neutral-200 text-xs">Obsidian Armor • +2 Pont</h5>
                    <p className="text-[10px] text-neutral-500 mt-0.5">A legdrágább páncél a játékban (mats from FoW)</p>
                  </div>
                </div>
              </div>

              {/* Grand Detailed Manual Checklists */}
              <div className="border-t border-neutral-800/80 pt-5 mt-5 space-y-4">
                <h5 className="text-xs font-bold text-amber-500 uppercase tracking-wider flex items-center gap-2">
                  <Shield className="w-3.5 h-3.5 animate-pulse" />
                  Dedikált Elite Páncélzatok Részletes Állapota:
                </h5>
                <p className="text-[10px] text-neutral-500">
                  Az alábbi listában láthatók a karaktered alapján feloldott Elite páncélszettszobrok (csak megtekinthető, a karakter lekérdezésével szinkronizálódik).
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2 max-h-[280px] overflow-y-auto pr-1">
                  {[
                    { key: 'Elite Canthan Armor', label: 'Elite Canthan Armor' },
                    { key: 'Elite Exotic Armor', label: 'Elite Exotic Armor' },
                    { key: 'Elite Kurzick Armor', label: 'Elite Kurzick Armor (Gold)' },
                    { key: 'Elite Luxon Armor', label: 'Elite Luxon Armor (Gold)' },
                    { key: 'Imperial Ascended Armor', label: 'Imperial Ascended Armor' },
                    { key: 'Ancient Armor', label: 'Ancient Armor' },
                    { key: 'Elite Sunspear Armor', label: 'Elite Sunspear Armor' },
                    { key: 'Vabbian Armor', label: 'Vabbian Armor (Gemstone)' },
                    { key: 'Primeval Armor', label: 'Primeval Armor' },
                    { key: 'Asuran Armor', label: 'Asuran Armor' },
                    { key: 'Norn Armor', label: 'Norn Armor' },
                    { key: 'Silver Eagle Armor', label: 'Silver Eagle Armor' },
                    { key: 'Monument Armor', label: 'Monument Armor' },
                    { key: 'Obsidian Armor', label: 'Obsidian Armor (FoW)' },
                    { key: 'Granite Citadel Elite Armor', label: 'Granite Citadel Elite' },
                    { key: 'Granite Citadel Exclusive Armor', label: 'Granite Citadel Exclusive' },
                    { key: 'Granite Citadel Ascended Armor', label: 'Granite Citadel Ascended' },
                    { key: "Marhan's Grotto Elite Armor", label: "Marhan's Grotto Elite" },
                    { key: "Marhan's Grotto Exclusive Armor", label: "Marhan's Grotto Exclusive" },
                    { key: "Marhan's Grotto Ascended Armor", label: "Marhan's Grotto Ascended" }
                  ].map((item) => {
                    const isChecked = !!(state.unlockedResilience?.[item.key]);
                    return (
                      <div
                        key={item.key}
                        className={`text-[10px] text-left p-2.5 rounded-lg border transition-all flex items-center justify-between gap-1.5 ${
                          isChecked
                            ? "bg-sky-500/10 border-sky-500/40 text-sky-300 font-bold"
                            : "bg-neutral-950/40 border-neutral-800/60 text-neutral-400"
                        }`}
                      >
                        <span className="truncate">{item.label}</span>
                        <input
                          type="checkbox"
                          disabled
                          checked={isChecked}
                          className="accent-sky-500 shrink-0 w-3 h-3 pointer-events-none opacity-80"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        );

      case "valor":
        return (
          <div className="space-y-5">
            <h4 className="text-sm font-sans font-bold text-amber-500 flex items-center gap-2 border-b border-neutral-800 pb-2">
              <Swords className="w-4 h-4" /> Monument of Valor (Fegyverek)
            </h4>

            <div className="space-y-4">
              <div className="space-y-2 bg-neutral-950/40 p-4 rounded-lg border border-neutral-800/40">
                <span className="text-xs text-neutral-400 font-bold block mb-1">
                  További Monument fegyverek száma:
                </span>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="0"
                    max="15"
                    disabled
                    className="flex-1 accent-amber-500 h-2 bg-neutral-800 rounded-lg pointer-events-none opacity-60"
                    value={state.valor.weaponCount}
                  />
                  <span className="text-sm font-bold font-mono text-amber-400 bg-neutral-900 border border-neutral-800 px-3 py-1 rounded w-16 text-center">
                    {state.valor.weaponCount} / 15
                  </span>
                </div>
                <p className="text-[10px] text-neutral-500 mt-1">Fegyverek szobrainak mérföldkövei: 1-nél (+1 pt), 5-nél (+1 pt), 11-nél (+1 pt), 15-nél (+1 pt).</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-start gap-3 bg-neutral-950/30 p-3.5 rounded-lg border border-neutral-800/40">
                  <input
                    type="checkbox"
                    disabled
                    className="accent-amber-500 w-4.5 h-4.5 rounded mt-0.5 shrink-0 pointer-events-none opacity-80"
                    checked={state.valor.destroyer}
                  />
                  <div>
                    <h5 className="font-semibold text-neutral-200 text-xs">Destroyer Weapon • +1 Pont</h5>
                    <p className="text-[10px] text-neutral-500 mt-0.5">EotN gyémánt-balkon kézművesség</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-neutral-950/30 p-3.5 rounded-lg border border-neutral-800/40">
                  <input
                    type="checkbox"
                    disabled
                    className="accent-amber-500 w-4.5 h-4.5 rounded mt-0.5 shrink-0 pointer-events-none opacity-80"
                    checked={state.valor.oppressor}
                  />
                  <div>
                    <h5 className="font-semibold text-neutral-200 text-xs">Oppressor Weapon • +1 Pont</h5>
                    <p className="text-[10px] text-neutral-500 mt-0.5">War in Kryta medál farmolás</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-neutral-950/30 p-3.5 rounded-lg border border-neutral-800/40">
                  <input
                    type="checkbox"
                    disabled
                    className="accent-amber-500 w-4.5 h-4.5 rounded mt-0.5 shrink-0 pointer-events-none opacity-80"
                    checked={state.valor.tormented}
                  />
                  <div>
                    <h5 className="font-semibold text-neutral-200 text-xs">Tormented Weapon • +2 Pont</h5>
                    <p className="text-[10px] text-neutral-500 mt-0.5">Mists fegyverek high-end DoA beváltással</p>
                  </div>
                </div>
              </div>

              {/* Grand Detailed Manual Checklists */}
              <div className="border-t border-neutral-800/80 pt-5 mt-5 space-y-4">
                <h5 className="text-xs font-bold text-amber-500 uppercase tracking-wider flex items-center gap-2">
                  <Swords className="w-3.5 h-3.5 animate-pulse" />
                  Dedikált Monument Fegyverek Részletes Állapota:
                </h5>
                <p className="text-[10px] text-neutral-500">
                  Az alábbi listában láthatók a karaktered alapján feloldott egyedi fegyverszobraid állapota (csak megtekinthető, a karakter lekérdezésével szinkronizálódik).
                </p>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-2 max-h-[300px] overflow-y-auto pr-1">
                  {[
                    // Tormented
                    { key: 'Tormented Sword', label: 'Tormented Sword', cat: 'tor' },
                    { key: 'Tormented Bow', label: 'Tormented Bow', cat: 'tor' },
                    { key: 'Tormented Staff', label: 'Tormented Staff', cat: 'tor' },
                    { key: 'Tormented Shield', label: 'Tormented Shield', cat: 'tor' },
                    { key: 'Tormented Axe', label: 'Tormented Axe', cat: 'tor' },
                    { key: 'Tormented Daggers', label: 'Tormented Daggers', cat: 'tor' },
                    { key: 'Tormented Scepter', label: 'Tormented Scepter', cat: 'tor' },
                    { key: 'Tormented Spear', label: 'Tormented Spear', cat: 'tor' },
                    // Destroyer
                    { key: 'Destroyer Sword', label: 'Destroyer Sword', cat: 'des' },
                    { key: 'Destroyer Bow', label: 'Destroyer Bow', cat: 'des' },
                    { key: 'Destroyer Staff', label: 'Destroyer Staff', cat: 'des' },
                    { key: 'Destroyer Shield', label: 'Destroyer Shield', cat: 'des' },
                    { key: 'Destroyer Axe', label: 'Destroyer Axe', cat: 'des' },
                    { key: 'Destroyer Daggers', label: 'Destroyer Daggers', cat: 'des' },
                    { key: 'Destroyer Scepter', label: 'Destroyer Scepter', cat: 'des' },
                    { key: 'Destroyer Spear', label: 'Destroyer Spear', cat: 'des' },
                    // Oppressor
                    { key: 'Oppressor Sword', label: 'Oppressor Sword', cat: 'opp' },
                    { key: 'Oppressor Bow', label: 'Oppressor Bow', cat: 'opp' },
                    { key: 'Oppressor Staff', label: 'Oppressor Staff', cat: 'opp' },
                    { key: 'Oppressor Shield', label: 'Oppressor Shield', cat: 'opp' },
                    { key: 'Oppressor Axe', label: 'Oppressor Axe', cat: 'opp' },
                    { key: 'Oppressor Daggers', label: 'Oppressor Daggers', cat: 'opp' },
                    { key: 'Oppressor Scepter', label: 'Oppressor Scepter', cat: 'opp' },
                    { key: 'Oppressor Spear', label: 'Oppressor Spear', cat: 'opp' },
                  ].map((item) => {
                    const isChecked = !!(state.unlockedValor?.[item.key]);
                    const badgeColor = item.cat === 'tor' ? 'text-purple-400' : item.cat === 'des' ? 'text-rose-400' : 'text-amber-400';
                    return (
                      <div
                        key={item.key}
                        className={`text-[10px] text-left p-2 rounded-lg border transition-all flex flex-col justify-between gap-1.5 ${
                          isChecked
                            ? "bg-amber-500/10 border-amber-500/40 text-amber-300 font-bold"
                            : "bg-neutral-950/40 border-neutral-800/60 text-neutral-400"
                        }`}
                      >
                        <span className="truncate">{item.label}</span>
                        <div className="flex justify-between items-center w-full mt-1 font-mono">
                          <span className={`${badgeColor} text-[8px] uppercase tracking-wider font-semibold`}>{item.cat}</span>
                          <input
                            type="checkbox"
                            disabled
                            checked={isChecked}
                            className="accent-amber-500 shrink-0 w-3 h-3 pointer-events-none opacity-80"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        );

      case "honor":
        return (
          <div className="space-y-6">
            <h4 className="text-sm font-sans font-bold text-amber-500 flex items-center gap-2 border-b border-neutral-800 pb-2">
              <Award className="w-4 h-4" /> Monument of Honor (Hősi Célok & Fiók)
            </h4>

            {/* Account base status indicators */}
            <div className="space-y-3 bg-[#130f0c] p-4 rounded-lg border border-[#3e342b] relative overflow-hidden shadow-inner">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#cca972]/5 rounded-full blur-2xl pointer-events-none" />
              <div className="flex items-center justify-between border-b border-[#2d2219] pb-1">
                <span className="text-xs font-serif font-black text-amber-500 tracking-wider uppercase">Fiók Integrációs Mérföldkövek</span>
                <span className="text-[10px] font-mono font-bold text-neutral-400 uppercase">{points.account}/10 pt</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="flex items-start gap-3 bg-[#1a1411] p-3 rounded border border-[#2b211a]">
                  <input
                    type="checkbox"
                    disabled
                    className="accent-amber-500 w-4 h-4 rounded mt-0.5 shrink-0 pointer-events-none opacity-80"
                    checked={state.linkedAccount || points.total > 0}
                  />
                  <div>
                    <h5 className="font-bold text-neutral-200 text-xs leading-tight">Fiókok Összekötve • +3 Pont</h5>
                    <p className="text-[10px] text-neutral-500 mt-1 leading-normal">Szinkronizált Guild Wars 1 és 2 fiók.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-[#1a1411] p-3 rounded border border-[#2b211a]">
                  <input
                    type="checkbox"
                    disabled
                    className="accent-amber-500 w-4 h-4 rounded mt-0.5 shrink-0 pointer-events-none opacity-80"
                    checked={state.allFiveMonuments || (points.devotion > 0 && points.fellowship > 0 && points.resilience > 0 && points.valor > 0 && points.honor > 0)}
                  />
                  <div>
                    <h5 className="font-bold text-neutral-200 text-xs leading-tight font-semibold">Mind az 5 Monument Dedikálva • +2 Pont</h5>
                    <p className="text-[10px] text-neutral-500 mt-1 leading-normal">Legalább egy-egy dedikáció minden oltáron.</p>
                  </div>
                </div>
              </div>
              
              <div className="p-2.5 bg-amber-500/5 rounded text-[10px] text-neutral-400 font-medium">
                🔑 <strong className="text-amber-400/90 uppercase text-[9px] tracking-wider font-sans pr-1">Mérföldkő Pontok:</strong> Az elért 1-25 összesített kalkulátor pont után automatikusan kapsz további +1-1 pontot (összesen maximum 10-et), amit a rendszer hozzáad a főpontokhoz.
              </div>
            </div>

            {/* Campaign story status */}
            <div className="space-y-2 bg-neutral-950/40 p-4 rounded-lg border border-neutral-800/40">
              <span className="text-xs font-bold text-neutral-400 block mb-1">Kampány Teljesítések (Eternal Hero):</span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div className="flex items-center gap-2 text-neutral-300 select-none">
                  <input
                    type="checkbox"
                    disabled
                    className="accent-amber-500 pointer-events-none opacity-80"
                    checked={state.honor.campaigns.prophecies}
                  />
                  Prophecies (Tyria) +1pt
                </div>
                <div className="flex items-center gap-2 text-neutral-300 select-none">
                  <input
                    type="checkbox"
                    disabled
                    className="accent-amber-500 pointer-events-none opacity-80"
                    checked={state.honor.campaigns.factions}
                  />
                  Factions (Cantha) +1pt
                </div>
                <div className="flex items-center gap-2 text-neutral-300 select-none">
                  <input
                    type="checkbox"
                    disabled
                    className="accent-amber-500 pointer-events-none opacity-80"
                    checked={state.honor.campaigns.nightfall}
                  />
                  Nightfall (Elona) +1pt
                </div>
                <div className="flex items-center gap-2 text-neutral-300 select-none">
                  <input
                    type="checkbox"
                    disabled
                    className="accent-amber-500 pointer-events-none opacity-80"
                    checked={state.honor.campaigns.eyeOfTheNorth}
                  />
                  EotN (Delve) +1pt
                </div>
              </div>
            </div>

            {/* Elite instances */}
            <div className="space-y-2 bg-neutral-950/40 p-4 rounded-lg border border-neutral-800/40">
              <span className="text-xs font-bold text-neutral-400 block mb-1">Végjáték Elite Oltárak (Eternal Conqueror):</span>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-xs">
                <div className="flex items-center gap-2 text-neutral-300 select-none">
                  <input
                    type="checkbox"
                    disabled
                    className="accent-amber-500 pointer-events-none opacity-80"
                    checked={state.honor.eliteMissions.fow}
                  />
                  Fissure of Woe +1pt
                </div>
                <div className="flex items-center gap-2 text-neutral-300 select-none">
                  <input
                    type="checkbox"
                    disabled
                    className="accent-amber-500 pointer-events-none opacity-80"
                    checked={state.honor.eliteMissions.uw}
                  />
                  Underworld +1pt
                </div>
                <div className="flex items-center gap-2 text-neutral-300 select-none">
                  <input
                    type="checkbox"
                    disabled
                    className="accent-amber-500 pointer-events-none opacity-80"
                    checked={state.honor.eliteMissions.deep}
                  />
                  The Deep +1pt
                </div>
                <div className="flex items-center gap-2 text-neutral-300 select-none">
                  <input
                    type="checkbox"
                    disabled
                    className="accent-amber-500 pointer-events-none opacity-80"
                    checked={state.honor.eliteMissions.urgoz}
                  />
                  Urgoz's Warren +1pt
                </div>
                <div className="flex items-center gap-2 text-neutral-300 select-none">
                  <input
                    type="checkbox"
                    disabled
                    className="accent-amber-500 pointer-events-none opacity-80"
                    checked={state.honor.eliteMissions.torment}
                  />
                  Domain of Anguish +1pt
                </div>
              </div>
            </div>

            {/* Title milestones */}
            <div className="space-y-2 bg-neutral-950/40 p-4 rounded-lg border border-neutral-800/40">
              <span className="text-xs text-neutral-400 font-bold block mb-1">
                Egyéb Dedikált Hős/Cél Titulusok száma (0-30):
              </span>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="0"
                  max="30"
                  disabled
                  className="flex-1 accent-amber-500 h-2 bg-neutral-800 rounded-lg pointer-events-none opacity-60"
                  value={state.honor.titleCount}
                />
                <span className="text-sm font-bold font-mono text-amber-400 bg-neutral-900 border border-neutral-800 px-3 py-1 rounded w-16 text-center">
                  {state.honor.titleCount} / 30
                </span>
              </div>
              <p className="text-[10px] text-neutral-500 mt-1">Mérföldkövek: 1, 5, 10, 20, 30 maxed titulus (+1 pt mindegyik).</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-4 bg-neutral-950/30 p-3.5 rounded-lg border border-neutral-800/40">
                <input
                  type="checkbox"
                  disabled
                  className="accent-amber-500 w-4.5 h-4.5 rounded mt-0.5 shrink-0 pointer-events-none opacity-80"
                  checked={state.honor.gwamm}
                />
                <div>
                  <h5 className="font-semibold text-neutral-200 text-xs">God Walking Amongst Mere Mortals (GWAMM) • +2 Pont</h5>
                  <p className="text-[10px] text-neutral-500 mt-0.5">30 db GW1 titulus teljes maxolása (a legnehezebb GW1 hírnév!)</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-neutral-950/30 p-3.5 rounded-lg border border-neutral-800/40">
                <input
                  type="checkbox"
                  disabled
                  className="accent-amber-500 w-4.5 h-4.5 rounded mt-0.5 shrink-0 pointer-events-none opacity-80"
                  checked={state.honor.pvpTitle}
                />
                <div>
                  <h5 className="font-semibold text-neutral-200 text-xs">Bármely Gladiator / PvP Szobor • +1 Pont</h5>
                  <p className="text-[10px] text-neutral-500 mt-0.5">Hero, Gladiator, Champion, Kodex, or Zaishen Rank szobor</p>
                </div>
              </div>
            </div>

            {/* Grand Detailed Manual Checklists */}
            <div className="border-t border-neutral-800/80 pt-5 mt-5 space-y-4">
              <h5 className="text-xs font-bold text-amber-500 uppercase tracking-wider flex items-center gap-2">
                <Award className="w-3.5 h-3.5 animate-pulse" />
                Dedikált Dicsőség és Cél Titulusok Részletes Állapota:
              </h5>
              <p className="text-[10px] text-neutral-500">
                Az alábbi listában láthatók a karaktered alapján feloldott Maxed Titulusok (csak megtekinthető, a karakter lekérdezésével szinkronizálódik).
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[300px] overflow-y-auto pr-1">
                {[
                  { key: 'Eternal Lightbringer', label: 'Eternal Lightbringer (Nightfall)' },
                  { key: 'Eternal Bookah', label: 'Eternal Bookah (Asuran)' },
                  { key: 'Eternal Delver', label: 'Eternal Delver (Delver)' },
                  { key: 'Eternal Slayer', label: 'Eternal Slayer (Norn)' },
                  { key: 'Eternal Ebon Vanguard Agent', label: 'Eternal Vanguard Agent' },
                  { key: 'Eternal Defender of Ascalon ', label: 'Eternal Defender of Ascalon' },
                  { key: 'Eternal Tyrian Cartographer ', label: 'Eternal Tyrian Cartographer' },
                  { key: 'Eternal Guardian of Tyria', label: 'Eternal Guardian of Tyria' },
                  { key: 'Eternal Protector of Tyria', label: 'Eternal Protector of Tyria' },
                  { key: 'Eternal Tyrian Skill Hunter', label: 'Eternal Tyrian Skill Hunter' },
                  { key: 'Eternal Tyrian Vanquisher', label: 'Eternal Tyrian Vanquisher' },
                  { key: 'Eternal Canthan Cartographer ', label: 'Eternal Canthan Cartographer' },
                  { key: 'Eternal Guardian of Cantha', label: 'Eternal Guardian of Cantha' },
                  { key: 'Eternal Protector of Cantha', label: 'Eternal Protector of Cantha font-bold' },
                  { key: 'Eternal Canthan Skill Hunter', label: 'Eternal Canthan Skill Hunter' },
                  { key: 'Eternal Canthan Vanquisher', label: 'Eternal Canthan Vanquisher font-semibold' },
                  { key: 'Eternal Savior of the Kurzicks', label: 'Eternal Savior of the Kurzicks' },
                  { key: 'Eternal Savior of the Luxons', label: 'Eternal Savior of the Luxons' },
                  { key: 'Eternal Elonian Cartographer ', label: 'Eternal Elonian Cartographer' },
                  { key: 'Eternal Guardian of Elona', label: 'Eternal Guardian of Elona' },
                  { key: 'Eternal Protector of Elona', label: 'Eternal Protector of Elona' },
                  { key: 'Eternal Elonian Skill Hunter', label: 'Eternal Elonian Skill Hunter' },
                  { key: 'Eternal Elonian Vanquisher', label: 'Eternal Elonian Vanquisher' },
                  { key: 'Eternal Ale-Hound', label: 'Eternal Ale-Hound (Drinker)' },
                  { key: 'Eternal Party Animal', label: 'Eternal Party Animal' },
                  { key: 'Eternal Master of the North', label: 'Eternal Master of the North' },
                  { key: 'Eternal Legendary Cartographer ', label: 'Eternal Legendary Cartographer' },
                  { key: 'Eternal Legendary Guardian', label: 'Eternal Legendary Guardian' },
                  { key: 'Eternal Legendary Skill Hunter', label: 'Eternal Legendary Skill Hunter' },
                  { key: 'Eternal Legendary Vanquisher', label: 'Eternal Legendary Vanquisher' },
                  { key: 'Eternal Fortune', label: 'Eternal Fortune' },
                  { key: 'Eternal Sweet Tooth', label: 'Eternal Sweet Tooth' },
                  { key: 'Eternal Spearmarshal', label: 'Eternal Spearmarshal' },
                  { key: 'Eternal Survivor', label: 'Eternal Survivor' },
                  { key: 'Eternal Treasure Hunter', label: 'Eternal Treasure Hunter tier' },
                  { key: 'Eternal Misfortune', label: 'Eternal Misfortune tier font-medium' },
                  { key: 'Eternal Source of Wisdom', label: 'Eternal Source of Wisdom' },
                  { key: 'Eternal Zaishen Supporter', label: 'Eternal Zaishen Supporter' },
                  { key: 'Eternal Codex Disciple', label: 'Eternal Codex Disciple' }
                ].map((item) => {
                  const isChecked = !!(state.unlockedHonor?.[item.key]);
                  return (
                    <div
                      key={item.key}
                      className={`text-[10px] text-left p-2.5 rounded-lg border transition-all flex items-center justify-between gap-1.5 ${
                        isChecked
                          ? "bg-purple-500/10 border-purple-500/40 text-purple-300 font-bold"
                          : "bg-neutral-950/40 border-neutral-800/60 text-neutral-400"
                      }`}
                    >
                      <span className="truncate">{item.label}</span>
                      <input
                        type="checkbox"
                        disabled
                        checked={isChecked}
                        className="accent-purple-500 shrink-0 w-3 h-3 pointer-events-none opacity-80"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6" id="hom-calculator">
      
      {/* 1. Official-style Ornate Top Header */}
      <div className="w-full bg-[#110d0a] border-b border-[#2b221b] py-3 px-5 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-xl text-neutral-300">
        <div className="flex items-center gap-3">
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-serif font-black tracking-tight text-white uppercase">
              GUILD WARS 2
            </span>
            <span className="text-[10px] text-amber-500 font-mono tracking-wider font-extrabold uppercase">
              ®
            </span>
          </div>
          <div className="h-4 w-px bg-[#2b221b] hidden md:block" />
          <h2 className="text-xs font-semibold tracking-wide font-sans text-neutral-400">
            Hall of Monuments Reward Calculator
          </h2>
        </div>

        {/* Traditional Search Box centered */}
        <form onSubmit={handleQueryHoM} className="flex items-center gap-1.5 self-center">
          <input
            type="text"
            placeholder="GW1 megvett karakter neve..."
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
            className="px-3 py-1 bg-white hover:bg-neutral-50 text-[#110d0a] font-bold text-xs border border-[#3e342b] shadow-inner focus:outline-none focus:ring-1 focus:ring-amber-500 w-44 sm:w-60 placeholder-neutral-400 capitalize transition-all"
          />
          <button
            type="submit"
            disabled={apiLoading}
            className="px-3 py-1 bg-[#251e19] hover:bg-[#342a22] text-amber-500 border border-[#3e3126] text-[10px] font-black rounded shadow active:scale-95 transition-all text-center flex items-center justify-center cursor-pointer min-w-[34px]"
          >
            {apiLoading ? <RefreshCw className="w-3 h-3 animate-spin text-amber-500" /> : "▶▶"}
          </button>
        </form>

        {/* Spread the Word social share */}
        <div className="hidden lg:flex items-center gap-3 text-[10px] font-mono font-bold tracking-wide text-neutral-500">
          <span>SPREAD THE WORD</span>
          <div className="flex items-center gap-1.5">
            <span className="w-5 h-5 bg-[#1a1411] border border-[#2b211a] rounded hover:border-[#4d3a2d] transition-all flex items-center justify-center text-[#9c8470] text-[9px] select-none cursor-pointer">F</span>
            <span className="w-5 h-5 bg-[#1a1411] border border-[#2b211a] rounded hover:border-[#4d3a2d] transition-all flex items-center justify-center text-[#9c8470] text-[9px] select-none cursor-pointer">R</span>
            <span className="w-5 h-5 bg-[#1a1411] border border-[#2b211a] rounded hover:border-[#4d3a2d] transition-all flex items-center justify-center text-[#9c8470] text-[9px] select-none cursor-pointer">T</span>
          </div>
        </div>
      </div>

      {/* 2. Official-style Parchment Section (The Score Panel + Reward Meter) */}
      <div className="bg-gradient-to-b from-[#e3cfb1] via-[#ebdac0] to-[#e4cea9] text-[#1e1710] rounded-xl p-5 shadow-2xl relative overflow-hidden ring-1 ring-amber-900/10">
        {/* Parchment background subtle grunge textures */}
        <div className="absolute inset-0 bg-[radial-gradient(#b8a07c_1px,transparent_1px)] [background-size:12px_12px] opacity-20 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-[#a48e71]" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            
            {/* Big Out of 50 score indicator */}
            <div className="text-center sm:text-left flex items-baseline gap-1 select-none pr-5 border-r border-[#1e1710]/15">
              <span className="text-6xl font-light tracking-tighter text-[#1e1710] font-serif leading-none">
                {points.total}
              </span>
              <span className="text-sm font-mono font-bold text-[#1e1710]/60">
                /50
              </span>
            </div>

            {/* Active Highlighted Unlocked Reward Card */}
            {(() => {
              const unlockedRewards = HOM_REWARDS.filter(r => r.points <= points.total);
              const activeReward = unlockedRewards[unlockedRewards.length - 1] || HOM_REWARDS[0];
              
              return (
                <div className="flex items-center gap-4 select-none text-left">
                  {/* Reward icon square */}
                  <div className="w-14 h-14 bg-gradient-to-br from-[#2f2720] to-[#120e0a] rounded-lg border-2 border-[#ffae2c] shadow-lg flex items-center justify-center relative overflow-hidden group shrink-0">
                    <Flame className="w-7 h-7 text-amber-500 group-hover:scale-110 transition-transform" />
                  </div>
                  
                  <div>
                    <h4 className="text-base font-serif font-black tracking-tight text-[#221911]">
                      {activeReward.name}
                    </h4>
                    <p className="text-[11px] text-[#221911]/70 font-medium">
                      {activeReward.desc}
                    </p>
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Action buttons and Reset option */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 self-center sm:self-end md:self-center">
            
            {/* Load from query popup if available */}
            {apiResult && (
              <button
                onClick={handleImportFromApi}
                className="px-4 py-1.5 bg-[#120e0a] hover:bg-emerald-950 text-emerald-400 font-sans font-bold text-[11px] rounded border border-emerald-500/20 shadow-lg active:scale-95 transition-all cursor-pointer uppercase tracking-wider"
              >
                Importálás kalkulátorba
              </button>
            )}

            <button 
              onClick={() => window.print()}
              className="px-5 py-1.5 bg-[#120e0a] hover:bg-[#251e18] text-[#edd8b6] font-extrabold text-[11px] rounded shadow-lg tracking-widest active:scale-95 transition-all cursor-pointer border border-[#2a2119] uppercase"
            >
              Print
            </button>
            
            <button
              onClick={handleResetChecklist}
              className="px-3.5 py-1.5 bg-[#4c1d1d]/10 hover:bg-[#4c1d1d]/20 text-rose-950 font-bold text-[11px] rounded border border-rose-950/20 active:scale-95 transition-all cursor-pointer uppercase"
            >
              Reset
            </button>
          </div>
        </div>

        {/* API results inline subtitle if character fetched */}
        {apiResult && (
          <div className="mt-3.5 pt-2 border-t border-[#1e1710]/10 text-[10px] text-[#221911]/60 font-medium">
            Lekérdezett karakter: <strong className="text-[#221911]">{apiResult.name || searchName}</strong> • Legutóbbi API pontszám: {apiResult.points ?? apiResult.total ?? 0}/50
          </div>
        )}
      </div>

      {/* 3. The 30-Point Horizontal Reward Track (Reward Meter) */}
      <div className="bg-[#100d0b] border border-[#2b221b] p-4 rounded-xl text-xs text-neutral-300 relative">
        {successBanner && (
          <div className="mb-3 p-2 bg-emerald-950/20 border border-emerald-500/20 text-emerald-400 text-[11px] rounded flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
            <p className="font-medium">{successBanner}</p>
          </div>
        )}

        {showConfirmReset && (
          <div className="mb-4 p-3 bg-[#4c1d1d]/20 border border-rose-500/20 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-in">
            <div>
              <p className="text-xs font-serif font-bold text-rose-400 uppercase tracking-wider">Biztosan törölni szeretnéd?</p>
              <p className="text-[10px] text-neutral-450">Ez a művelet visszaállítja a kalkulátort az üres állapotába.</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCancelReset}
                className="px-2.5 py-1 bg-neutral-900 text-neutral-400 font-sans text-[10px] rounded border border-neutral-800"
              >
                Mégse
              </button>
              <button
                onClick={handleConfirmReset}
                className="px-2.5 py-1 bg-rose-500 text-neutral-950 font-sans font-bold text-[10px] rounded"
              >
                Igen, törlés
              </button>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mb-3 text-[10px] text-neutral-400 font-extrabold uppercase tracking-wider">
          <span>Reward Meter</span>
          <span className="text-amber-500">Összes pont haladás: {points.total}/50</span>
        </div>
        
        {/* Horizontal grid list representing points 1 to 30 */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1.5 scrollbar-thin">
          {Array.from({ length: 30 }).map((_, i) => {
            const pointLevel = i + 1;
            const isUnlocked = points.total >= pointLevel;
            const hasTitle = [5, 10, 15, 20, 25, 30].includes(pointLevel);
            
            return (
              <div 
                key={pointLevel} 
                className="flex flex-col items-center gap-1 shrink-0 relative pt-2 group"
                title={`${pointLevel} Pontos Jutalom`}
              >
                {/* Small gold star on top if it has a title */}
                {hasTitle && (
                  <span className={`absolute -top-1 text-[8px] leading-none select-none transition-transform group-hover:scale-125 ${
                    isUnlocked ? "text-amber-400 text-shadow" : "text-neutral-700"
                  }`}>
                    ★
                  </span>
                )}
                
                {/* The Box itself */}
                <div className={`w-6 h-6 rounded border transition-all flex items-center justify-center text-[10px] font-sans font-black ${
                  isUnlocked 
                    ? "bg-gradient-to-br from-[#db941b] to-[#a15f0d] text-neutral-950 border-[#efad35] shadow" 
                    : "bg-[#0b0807] text-neutral-600 border-[#221b16]"
                }`}>
                  {pointLevel}
                </div>
              </div>
            );
          })}
          <div className="text-neutral-600 font-bold ml-1 tracking-wider leading-none select-none pb-1 font-mono">...</div>
        </div>

        {/* Checkbox block underneath track */}
        <div className="mt-3.5 flex items-center gap-2 select-none">
          <input
            type="checkbox"
            id="checkbox-todo-preview"
            className="accent-amber-500 cursor-pointer w-3.5 h-3.5"
            checked={true}
            readOnly
          />
          <label htmlFor="checkbox-todo-preview" className="text-[10px] text-neutral-400 font-semibold cursor-pointer">
            Preview 'to do' items in point calculation
          </label>
        </div>
      </div>

      {/* 4. Ornate 5-Column Sanctuary Gate Monument Backdrop */}
      <div className="relative border-y border-[#34271c] py-8 px-4 rounded-xl overflow-hidden bg-gradient-to-b from-[#181512] via-[#211b15] to-[#12100d] shadow-inner">
        {/* Subtle sanctuary ambient overlay shadow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_40%,_black_90%)] pointer-events-none" />
        
        {/* Double-border layout replicating an ancient map frame */}
        <div className="absolute inset-1.5 border border-[#433123]/25 rounded-lg pointer-events-none" />

        {/* 5 Symmetrical columns representation */}
        <div className="relative z-10 grid grid-cols-2 lg:grid-cols-5 gap-3.5">
          {[
            { id: "devotion", label: "Devotion", score: points.devotion, max: 8, buttonLabel: "View Minipets", subText: "Miniatűrök" },
            { id: "fellowship", label: "Fellowship", score: points.fellowship, max: 8, buttonLabel: "View Heroes & Pets", subText: "Hősök & Pets" },
            { id: "honor", label: "Honor", score: points.honor + points.account, max: 18, buttonLabel: "View Titles", subText: "Titulusok & Fiók" },
            { id: "resilience", label: "Resilience", score: points.resilience, max: 8, buttonLabel: "View Armor", subText: "Páncélzat" },
            { id: "valor", label: "Valor", score: points.valor, max: 8, buttonLabel: "View Weapons", subText: "Fegyverzet" }
          ].map((mon) => {
            const isActive = activeTab === mon.id;
            
            // Build blocks list from 1 up to max
            const blocks = Array.from({ length: mon.max }, (_, idx) => idx + 1);

            return (
              <div
                key={mon.id}
                onClick={() => setActiveTab(mon.id as any)}
                className={`p-4 rounded-xl border flex flex-col items-center justify-between transition-all duration-300 pointer-events-auto cursor-pointer relative ${
                  isActive
                    ? "bg-[#0b0908]/90 border-amber-500 shadow-2xl shadow-black/85 ring-1 ring-[#f59e0b]/20 scale-[1.01]"
                    : "bg-[#0b0908]/50 border-[#2f231a] hover:border-[#4c3829] hover:bg-[#0b0908]/75"
                }`}
              >
                {/* Column Name */}
                <div className="text-center select-none w-full">
                  <h4 className="text-xs font-serif font-black text-amber-500 tracking-wider uppercase">
                    {mon.label}
                  </h4>
                  <p className="text-[10px] text-neutral-500 mt-0.5">{mon.subText}</p>
                  
                  {/* Score */}
                  <div className="flex items-baseline justify-center gap-0.5 mt-2">
                    <span className="text-4xl font-serif font-light text-neutral-100 font-bold">
                      {mon.score}
                    </span>
                    <span className="text-neutral-500 text-xs font-mono">
                      /{mon.max}
                    </span>
                  </div>
                </div>

                {/* Vertical Pile of blocks (counting 1 at bottom, mon.max at top using flex-col-reverse) */}
                <div className="flex flex-col-reverse gap-0.5 my-4.5 items-center w-full justify-center">
                  {blocks.map((blockVal) => {
                    const isFilled = blockVal <= mon.score;
                    return (
                      <div
                        key={blockVal}
                        className={`transition-all duration-200 rounded-[1px] ${
                          mon.max === 18 
                            ? "h-[5px] w-9 sm:w-11" 
                            : "h-2 w-10 sm:w-13"
                        } ${
                          isFilled
                            ? "bg-gradient-to-r from-[#edd9bc] via-[#bfab8d] to-[#edd9bc] border-t border-white/20 shadow-sm shadow-white/5"
                            : "bg-[#050403] border border-[#231a14]"
                        }`}
                      />
                    );
                  })}
                </div>

                {/* View button at the bottom */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveTab(mon.id as any);
                  }}
                  className={`w-full py-1 text-[10px] font-sans font-bold rounded transition-all tracking-wider uppercase ${
                    isActive
                      ? "bg-amber-500 text-neutral-950 hover:bg-amber-400"
                      : "bg-[#1f1915] text-stone-300 border border-[#433529] hover:bg-[#28211b]"
                  }`}
                >
                  {mon.buttonLabel}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Oltar Checklist */}
        <div className="lg:col-span-7 bg-neutral-900 border border-neutral-850 rounded-xl p-6 shadow-lg">
          {renderTabChecklist()}
        </div>

        {/* Right Tab: Dynamic Hunter Guide */}
        <div className="lg:col-span-5 bg-neutral-900 border border-neutral-850 rounded-xl p-6 shadow-lg flex flex-col justify-between">
          <div>
            <h4 className="text-sm font-sans font-bold text-amber-500 flex items-center gap-2 border-b border-neutral-800 pb-2 mb-4">
              <TrendingUp className="w-4 h-4 text-amber-400" />
              Személyre szabott GW1 Útmutató (Dynamic Guide)
            </h4>

            {points.total >= 50 ? (
              <div className="text-center p-8 bg-neutral-950/20 rounded-lg border border-emerald-500/10 text-emerald-450 space-y-2">
                <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto" />
                <h5 className="font-bold text-sm">Gratulálunk! Elérted az 50/50 pontot!</h5>
                <p className="text-xs text-neutral-400">Te vagy Tyria igazi élő legendája, mindent feloldottál mindkét játékban!</p>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-xs text-neutral-400 italic">
                  A kalkulátor megvizsgálta az oltáraid aktuális állapotát. Íme az **{currentRecs.length} legkönnyebb és leggyorsabb** következő lépés, amivel a legtöbb pontot szerezheted a legkisebb erőfeszítéssel:
                </p>

                <div className="max-h-[380px] overflow-y-auto space-y-3.5 pr-1">
                  {currentRecs.map((rec) => (
                    <div key={rec.id} className="bg-neutral-950 p-3.5 rounded-lg border border-neutral-850 transition-all hover:border-neutral-800 text-xs">
                      <div className="flex justify-between items-start gap-2 mb-1.5">
                        <span className="text-[10px] bg-amber-500/10 text-amber-500 border border-amber-500/20 px-2 py-0.5 rounded font-bold uppercase tracking-wider font-mono">
                          {rec.monumentName} • +{rec.points} Pt
                        </span>
                        <div className="text-[10px] text-right font-semibold">
                          <span className={`${rec.difficultyColor}`}>Nehézség: {rec.difficulty}</span>
                        </div>
                      </div>

                      <h5 className="font-bold text-neutral-200 text-xs mt-1 text-neutral-100">{rec.title}</h5>
                      <p className="text-neutral-400 leading-relaxed mt-1 text-[11px]">{rec.guide}</p>
                      
                      <div className="mt-2.5 text-[10px] text-neutral-500 flex justify-between border-t border-neutral-900 pt-2 font-medium">
                        <span>Oltár: <strong className="text-neutral-450">{rec.monumentName}</strong></span>
                        <span>Ár: <strong className={rec.costColor}>{rec.cost}</strong></span>
                      </div>
                    </div>
                  ))}

                  {currentRecs.length === 0 && (
                    <div className="text-center p-6 text-neutral-500">
                      Nincs további egyszerű ajánlás. Menj tovább a nagyobb monument célokra!
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-neutral-800/80 text-[10px] text-neutral-500 flex gap-2.5 leading-relaxed">
            <Info className="w-5 h-5 text-amber-500/40 shrink-0 mt-0.5" />
            <p>
              Tipp: Első lépésként mindig a <strong className="text-neutral-300">két fiók összekötését (Linked Accounts, +3 pt)</strong> és a <strong className="text-neutral-300">minden Monument-be dedikálást (+2 pt)</strong> érdemes megtenni, ezek adják a legkönnyebb 5 pontot!
            </p>
          </div>
        </div>
      </div>

      {/* Render GW2 Unlocked Rewards Checklist visual table */}
      <div className="bg-neutral-900 border border-neutral-850 rounded-xl p-6 shadow-lg">
        <h4 className="text-sm font-sans font-bold text-amber-500 flex items-center gap-2 border-b border-neutral-800 pb-2 mb-5">
          <ShoppingBag className="w-4 h-4 text-amber-400" />
          Feloldható exkluzív Guild Wars 2 jutalmak ({HOM_REWARDS.filter(r => r.points <= points.total).length}db beszerezve)
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-h-[420px] overflow-y-auto pr-1">
          {HOM_REWARDS.map((reward, idx) => {
            const isUnlocked = points.total >= reward.points;
            return (
              <div 
                key={`${reward.points}-${reward.name}-${idx}`} 
                className={`p-3.5 rounded-lg border text-xs transition-all relative overflow-hidden ${
                  isUnlocked 
                    ? "bg-amber-500/5 border-amber-500/30 shadow-none" 
                    : "bg-neutral-950/20 border-neutral-900 opacity-60"
                }`}
              >
                {/* Type banner */}
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider font-mono">
                    {reward.points} Pontnál
                  </span>
                  
                  <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider font-mono ${
                    isUnlocked
                      ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"
                      : "bg-neutral-800 text-neutral-500 border border-neutral-800"
                  }`}>
                    {isUnlocked ? "Feloldva" : "Zárolt"}
                  </span>
                </div>

                <p className="font-bold text-neutral-200 mt-1">{reward.nameHu}</p>
                <p className="text-[10px] text-neutral-500 mt-0.5 font-mono">{reward.name}</p>
                <p className="text-[10px] text-neutral-400 mt-2 leading-relaxed">{reward.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
