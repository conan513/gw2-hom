/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// GW2 API Types
export interface GW2Account {
  id: string;
  name: string;
  age: number;
  world: number;
  guilds: string[];
  guild_leader: string[];
  created: string;
  access: string[];
  commander: boolean;
  fractal_level?: number;
  daily_ap?: number;
  monthly_ap?: number;
  wvw_rank?: number;
}

export interface GW2Character {
  name: string;
  race: string;
  gender: string;
  profession: string;
  level: number;
  guild?: string;
  age: number;
  created: string;
  deaths: number;
  crafting: Array<{
    discipline: string;
    rating: number;
    active: boolean;
  }>;
  equipment: Array<{
    id: number;
    slot: string;
    binding?: string;
    bound_to?: string;
    stats?: {
      id: number;
      attributes: Record<string, number>;
    };
  }>;
}

// Custom GW1 Character Type
export interface GW1Character {
  id: string;
  name: string;
  primaryProfession: string;
  secondaryProfession: string;
  level: number;
  campaignCompletions: {
    prophecies: boolean;
    factions: boolean;
    nightfall: boolean;
    eyeOfTheNorth: boolean;
  };
  armorSet: string;
  weaponType: string;
  isPreSearing: boolean;
  notes: string;
}

// HoM Calculator State Type
export interface HoMState {
  linkedAccount: boolean; // 3 points base for any dedication
  allFiveMonuments: boolean; // 2 points bonus if you have at least 1 dedication in each of the 5 monuments

  // Monument: Devotion (Miniatures) - max 8 points
  devotion: {
    commonMinis: number; // 0 to 50
    rareMini: boolean; // Gold miniature (+1 pt)
    uniqueMini: boolean; // Green miniature (+1 pt)
  };

  // Monument: Fellowship (Heroes & Pets) - max 8 points
  fellowship: {
    regularPet: boolean; // Custom regular pet dedicated (+1 pt)
    rarePet: boolean; // Black Moa, Black Widow, Imperial Phoenix or Rainbow Phoenix (+1 pt)
    statueCount: number; // Statues displayed (Mox, heroes) - 0 to 30 (milestones: 10, 20, 30 statues)
  };

  // Monument: Resilience (Elite Armors) - max 8 points
  resilience: {
    kurzickOrLuxon: boolean; // Elite Kurzick or Elite Luxon armor (+1 pt)
    vabbian: boolean; // Vabbian armor (+1 pt)
    obsidian: boolean; // Obsidian armor (+2 pts)
    armorCount: number; // Total armor sets displayed (cheap elite sets) - 0 to 7 (milestones: 1, 3, 5, 7 armors)
  };

  // Monument: Valor (Weapons) - max 8 points
  valor: {
    destroyer: boolean; // Destroyer weapon (+1 pt)
    oppressor: boolean; // Oppressor weapon (+1 pt)
    tormented: boolean; // Tormented weapon (+2 pts)
    weaponCount: number; // Total weapons displayed - 0 to 15 (milestones: 1, 5, 11, 15 weapons)
  };

  // Monument: Honor (Titles & Achievements) - max 8 points
  honor: {
    campaigns: {
      prophecies: boolean; // Eternal Hero of Tyria (+1 pt)
      factions: boolean; // Eternal Savior of Cantha (+1 pt)
      nightfall: boolean; // Eternal Hero of Elona (+1 pt)
      eyeOfTheNorth: boolean; // Eternal Hero of the North (+1 pt)
    };
    eliteMissions: {
      fow: boolean; // Fissure of Woe (+1 pt)
      uw: boolean; // Underworld (+1 pt)
      deep: boolean; // The Deep (+1 pt)
      urgoz: boolean; // Urgoz's Warren (+1 pt)
      torment: boolean; // Domain of Anguish (+1 pt)
    };
    gwamm: boolean; // God Walking Amongst Mere Mortals title (+2 pts)
    pvpTitle: boolean; // Champion, Gladiator or other PvP title statue (+1 pt)
    titleCount: number; // Other title statues displayed - 0 to 30 (milestones: 1, 5, 10, 20, 30 titles)
  };

  // Granular item-by-item manual checkoff records
  unlockedFellowship?: Record<string, boolean>;
  unlockedResilience?: Record<string, boolean>;
  unlockedValor?: Record<string, boolean>;
  unlockedHonor?: Record<string, boolean>;
  unlockedDevotion?: Record<string, boolean>;
}

// HoM Point Summary
export interface HoMPoints {
  devotion: number;
  fellowship: number;
  resilience: number;
  valor: number;
  honor: number;
  account: number; // Base + Milestones (max 10)
  total: number;
}
