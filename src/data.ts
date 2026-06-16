/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HoMPoints, HoMState } from "./types";

// GW1 Professions
export const GW1_PROFESSIONS = [
  { id: "Warrior", name: "Warrior (Harcos)", color: "#FFD700" },
  { id: "Ranger", name: "Ranger (Íjász)", color: "#32CD32" },
  { id: "Monk", name: "Monk (Szerzetes)", color: "#4682B4" },
  { id: "Necromancer", name: "Necromancer (Nekromanta)", color: "#8B008B" },
  { id: "Mesmer", name: "Mesmer (Illúzionista)", color: "#DA70D6" },
  { id: "Elementalist", name: "Elementalist (Elemi Mágus)", color: "#FF4500" },
  { id: "Assassin", name: "Assassin (Orgyilkos) [Factions]", color: "#A9A9A9" },
  { id: "Ritualist", name: "Ritualist (Sámán) [Factions]", color: "#8B4513" },
  { id: "Dervish", name: "Dervish (Dervis) [Nightfall]", color: "#2E8B57" },
  { id: "Paragon", name: "Paragon (Fényhozó) [Nightfall]", color: "#FF8C00" },
];

// GW2 Professions
export const GW2_PROFESSIONS: Record<string, { name: string; color: string; desc: string }> = {
  Guardian: { name: "Guardian", color: "#72C1FFA0", desc: "Heavy armored protector channeling divine light." },
  Dragonhunter: { name: "Dragonhunter", color: "#72C1FFA0", desc: "Guardian elite specialization using longbows and traps." },
  Firebrand: { name: "Firebrand", color: "#72C1FFA0", desc: "Guardian elite specialization invoking magical tomes." },
  Willbender: { name: "Willbender", color: "#72C1FFA0", desc: "Guardian elite specialization utilizing high-mobility swords." },
  
  Warrior: { name: "Warrior", color: "#FFD166A0", desc: "Heavy master of steel, swords, and pure physical rage." },
  Berserker: { name: "Berserker", color: "#FFD166A0", desc: "Warrior elite specialization focused on fire and torch." },
  Spellbreaker: { name: "Spellbreaker", color: "#FFD166A0", desc: "Warrior elite specialization dealing anti-magic damage." },
  Bladesworn: { name: "Bladesworn", color: "#FFD166A0", desc: "Warrior elite specialization wielding a gunsabre." },
  
  Revenant: { name: "Revenant", color: "#D11A2AA0", desc: "Heavy dynamic channeler of legendary spirits from the Mist." },
  Herald: { name: "Herald", color: "#D11A2AA0", desc: "Revenant elite specialization with dragon stance facets." },
  Renegade: { name: "Renegade", color: "#D11A2AA0", desc: "Revenant elite specialization summoning the warband." },
  Vindicator: { name: "Vindicator", color: "#D11A2AA0", desc: "Revenant elite specialization wielding a greatsword." },
  
  Ranger: { name: "Ranger", color: "#8ECA62A0", desc: "Medium nature-bound archer with trusted animal companions." },
  Druid: { name: "Druid", color: "#8ECA62A0", desc: "Ranger elite specialization commanding astral healing force." },
  Soulbeast: { name: "Soulbeast", color: "#8ECA62A0", desc: "Ranger elite specialization merging spirits with their pet." },
  Untamed: { name: "Untamed", color: "#8ECA62A0", desc: "Ranger elite specialization channeling raw forest strength." },
  
  Thief: { name: "Thief", color: "#C08A93A0", desc: "Medium master of stealth, shadows, initiative, and daggers." },
  Daredevil: { name: "Daredevil", color: "#C08A93A0", desc: "Thief elite specialization with acrobatics and staff combat." },
  Deadeye: { name: "Deadeye", color: "#C08A93A0", desc: "Thief elite specialization wielding a sniper rifle." },
  Specter: { name: "Specter", color: "#C08A93A0", desc: "Thief elite specialization utilizing dark energy shrouds." },
  
  Engineer: { name: "Engineer", color: "#D07C44A0", desc: "Medium technological mastermind of gadgets, turrets, and kits." },
  Scrapper: { name: "Scrapper", color: "#D07C44A0", desc: "Engineer elite specialization with gyros and a giant hammer." },
  Holosmith: { name: "Holosmith", color: "#D07C44A0", desc: "Engineer elite specialization creating high heat light weapons." },
  Mechanist: { name: "Mechanist", color: "#D07C44A0", desc: "Engineer elite specialization with a giant jade battle mech." },
  
  Necromancer: { name: "Necromancer", color: "#52A074A0", desc: "Light life force draining controller of undead minions." },
  Reaper: { name: "Reaper", color: "#52A074A0", desc: "Necromancer elite specialization with a chilling icy greatsword." },
  Scourge: { name: "Scourge", color: "#52A074A0", desc: "Necromancer elite specialization with sand barriers." },
  Harbinger: { name: "Harbinger", color: "#52A074A0", desc: "Necromancer elite specialization using pistols and elixirs." },
  
  Elementalist: { name: "Elementalist", color: "#E36C5BA0", desc: "Light spellcaster attuning to Fire, Water, Air, and Earth." },
  Tempest: { name: "Tempest", color: "#E36C5BA0", desc: "Elementalist elite specialization summoning overloaded elements." },
  Weaver: { name: "Weaver", color: "#E36C5BA0", desc: "Elementalist elite specialization dual attuning elements." },
  Catalyst: { name: "Catalyst", color: "#E36C5BA0", desc: "Elementalist elite specialization summoning jade spheres." },
  
  Mesmer: { name: "Mesmer", color: "#C465CFA0", desc: "Light illusion master conjuring phantasms and clones." },
  Chronomancer: { name: "Chronomancer", color: "#C465CFA0", desc: "Mesmer elite specialization with shield and time control." },
  Mirage: { name: "Mirage", color: "#C465CFA0", desc: "Mesmer elite specialization utilizing desert mirror blurs." },
  Virtuoso: { name: "Virtuoso", color: "#C465CFA0", desc: "Mesmer elite specialization summoning telekinetic blades." },
};

// GW2 Worlds / Servers list matching ID
export const GW2_WORLDS: Record<number, string> = {
  1001: "Anvil Rock [US]",
  1002: "Borlis Pass [US]",
  1003: "Yak's Bend [US]",
  1004: "Henge of Denravi [US]",
  1005: "Maguuma [US]",
  1006: "Sorrow's Furnace [US]",
  1007: "Gate of Madness [US]",
  1008: "Jade Quarry [US]",
  1009: "Devona's Rest [US]",
  1010: "Ehmry Bay [US]",
  1011: "Stormbluff Isle [US]",
  1012: "Darkhaven [US]",
  1013: "Sanctum of Rall [US]",
  1014: "Crystal Desert [US]",
  1015: "Isle of Janthir [US]",
  1016: "Sea of Sorrows [US]",
  1017: "Tarnished Coast [US]",
  1018: "Northern Shiverpeaks [US]",
  1019: "Blackgate [US]",
  1020: "Fort Aspenwood [US]",
  1021: "Eredon Terrace [US]",
  1022: "Kaineng [US]",
  1023: "Devona's Rest [US]",
  1024: "Ehmry Bay [US]",
  2001: "Fissure of Woe [EU]",
  2002: "Desolation [EU]",
  2003: "Gandara [EU]",
  2004: "Blacktide [EU]",
  2005: "Ring of Fire [EU]",
  2006: "Underworld [EU]",
  2007: "Far Shiverpeaks [EU]",
  2008: "Whiteside Ridge [EU]",
  2009: "Ruins of Surmia [EU]",
  2010: "Seafarer's Rest [EU]",
  2011: "Vabbi [EU]",
  2012: "Piken Square [EU]",
  2013: "Aurora Glade [EU]",
  2014: "Gunnar's Hold [EU]",
  2101: "Jade Sea [FR] [EU]",
  2102: "Fort Ranik [FR] [EU]",
  2103: "Roche de l'Augure [FR] [EU]",
  2104: "Arborstone [FR] [EU]",
  2201: "Kodash [DE] [EU]",
  2202: "Riverside [DE] [EU]",
  2203: "Elona Reach [DE] [EU]",
  2204: "Abaddon's Mouth [DE] [EU]",
  2205: "Drakkar Lake [DE] [EU]",
  2301: "Baruch Bay [ES] [EU]"
};

// HoM Rewards List matched to point thresholds
export interface HoMReward {
  points: number;
  type: "Armor" | "Weapon" | "Title" | "Pet" | "Other";
  name: string;
  nameHu: string;
  desc: string;
}

export const HOM_REWARDS: HoMReward[] = [
  { points: 1, type: "Armor", name: "Heritage Boots / Greatboots / Shoes", nameHu: "Heritage Csizma / Bakancs / Cipő", desc: "Heritage Light, Medium and Heavy Boots skins." },
  { points: 1, type: "Title", name: "Traveler Title", nameHu: "Vándor (Traveler) Titulus", desc: "First tier title unlocked in Guild Wars 2." },
  
  { points: 2, type: "Armor", name: "Heritage Armguards / Gauntlets / Gloves", nameHu: "Heritage Alkarvédő / Kesztyű", desc: "Heritage Light, Medium and Heavy Gloves skins." },
  
  { points: 3, type: "Armor", name: "Heritage Pauldrons / Shoulderguards / Mantle", nameHu: "Heritage Vállvétek skins", desc: "Heritage Light, Medium and Heavy Shoulder skins." },
  
  { points: 4, type: "Armor", name: "Heritage Legguards / Chausses / Pants", nameHu: "Heritage Nadrág / Lábvért skins", desc: "Heritage Light, Medium and Heavy Leg skins." },
  
  { points: 5, type: "Armor", name: "Heritage Greatcoat / Jerkin / Vestments", nameHu: "Heritage Kabát / Suba / Mellvért", desc: "Heritage Light, Medium and Heavy Chest skins." },
  { points: 5, type: "Title", name: "Guild Warrior Title", nameHu: "Céh Harcos (Guild Warrior) Titulus", desc: "Second tier title unlocked in Guild Wars 2." },
  
  { points: 6, type: "Armor", name: "Heritage Helm / Warhelm / Masque", nameHu: "Heritage Fejfedő / Sisak / Álarc", desc: "Heritage Light, Medium and Heavy Helmet skins." },
  
  { points: 7, type: "Weapon", name: "Diamond Aegis (Shield) / Gavel of Cantha (Mace)", nameHu: "Gyémánt Aegis (Pajzs) / Kanthai Kalapács", desc: "Iconic shield and mace weapon skins." },
  
  { points: 8, type: "Weapon", name: "Bow of the Dragon Horn (Focus) / Mithril Claw (Hammer)", nameHu: "Sárkányszarv Íj (Fókusz) / Mitril Karom", desc: "Beautiful fantasy focus and hammer skins." },
  
  { points: 9, type: "Weapon", name: "Seeker's Wand (Scepter) / The Icebreaker (Mace)", nameHu: "Kereső Pálca (Jogar) / Jégtörő (Buzogány)", desc: "Scepter and chilling Ice mace skins." },
  
  { points: 10, type: "Weapon", name: "Fiery Dragon Sword (One-handed Sword)", nameHu: "Tüzes Sárkánykard", desc: "The ultimate flaming sword skin! The most popular item in GW2." },
  { points: 10, type: "Title", name: "Rift Warden Title", nameHu: "Rift Őrző (Rift Warden) Titulus", desc: "Third tier title unlocked in Guild Wars 2." },
  
  { points: 11, type: "Weapon", name: "Centurions Claw (Dagger) / Jormag's Breath (Sword)", nameHu: "Centurio Karma / Jormag Lehelete (Kard)", desc: "Dagger and frosty one-handed sword weapon skins." },
  
  { points: 12, type: "Weapon", name: "Living Shortbow / Scepter of Thorn", nameHu: "Élő Rövidíj / Tövis Jogar", desc: "Organic glowing shortbow and scepter weapon skins." },
  
  { points: 13, type: "Weapon", name: "Fellblade (Greatsword)", nameHu: "Fellblade Kétkezes Kard", desc: "Massive dark and glowing greatsword weapon skin." },
  
  { points: 14, type: "Weapon", name: "Godsword (Greatsword)", nameHu: "Istenkard (Kétkezes Kard)", desc: "Glowing golden ancient divine greatsword weapon skin." },
  
  { points: 15, type: "Pet", name: "Black Moa Pet (Ranger)", nameHu: "Fekete Moa Állat (Ranger)", desc: "Exclusive black Moa pet companion for Rangers." },
  { points: 15, type: "Title", name: "Chosen Title", nameHu: "Kiválasztott (Chosen) Titulus", desc: "Fourth tier title unlocked in Guild Wars 2." },
  
  { points: 16, type: "Weapon", name: "Flameseeker Prophecies (Shield)", nameHu: "Flameseeker Próféciák (Pajzs)", desc: "Miniature variant of the Legendary Shield skin!" },
  
  { points: 17, type: "Weapon", name: "Dragon's Deep (Focus) / Wayward Wand (Scepter)", nameHu: "Sárkánymély Fókusz / Tévút Jogar", desc: "Luminous focus orb and scepter skins." },
  
  { points: 18, type: "Weapon", name: "Emberglow (Scepter) / Red Ingot (Mace)", nameHu: "Parázsfény Jogar / Vörös Buzogány", desc: "Flaming scepter and burning red metal mace skins." },
  
  { points: 19, type: "Weapon", name: "Ruin (Axe) / Strawford (Pistol) mock", nameHu: "Ruin (Fejsze) / Gőzvető Pisztoly", desc: "Eerie axe and steampunk pistol skins." },
  
  { points: 20, type: "Pet", name: "Black Widow Spider Pet (Ranger)", nameHu: "Fekete Özvegy Pók Állat (Ranger)", desc: "Gothic black widow spider companion for Rangers." },
  { points: 20, type: "Title", name: "Ascendant Title", nameHu: "Felemelkedett (Ascendant) Titulus", desc: "Fifth tier title unlocked in Guild Wars 2." },
  
  { points: 21, type: "Weapon", name: "Ibach's Memory (Pistol) / Charrzooka (Rifle)", nameHu: "Ibach Emléke (Pisztoly) / Charrzooka (Puska)", desc: "Incredible steampunk pistol and heavy charrzooka rocket-rifle!" },
  
  { points: 22, type: "Weapon", name: "Glint's Gaze (Staff) / Grim Cinder (Shield)", nameHu: "Glint Tekintete (Bot) / Zord Hamu Pajzs", desc: "Crystalline oracle staff and smoking volcanic ash shield." },
  
  { points: 23, type: "Weapon", name: "Aidan's Bow (Longbow) / Menagerie (Focus)", nameHu: "Aidan Íja (Hosszúíj) / Vadaspark Fókusz", desc: "Elegant wooden longbow skin and focus orb." },
  
  { points: 24, type: "Weapon", name: "Krait Slayer (Spear) / Saurian Scepter", nameHu: "Kraitölő Lándzsa / Saurian Jogar", desc: "Aquatic spear skin and bone-themed prehistoric scepter." },
  
  { points: 25, type: "Title", name: "Closer to the Stars Title", nameHu: "Közelebb a Csillagokhoz Titulus", desc: "Highly prestigious title in Guild Wars 2." },
  
  { points: 26, type: "Weapon", name: "Tatsuo's Claw (Dagger) / Sunspear Mace", nameHu: "Tatsuo Karma (Tőr) / Napsugár Buzogány", desc: "Emerald dragon dagger and golden sunspear mace." },
  
  { points: 27, type: "Weapon", name: "Reaver's Trident / Phoenix Talon (Focus)", nameHu: "Fosztogató Szigony / Főnix Karom (Fókusz)", desc: "Trident spear weapon skin and high-factions focus." },
  
  { points: 28, type: "Weapon", name: "The Shark Tooth (Sword) / Gilded Glaive", nameHu: "Cápafog Kard / Aranyozott Glaive", desc: "Heavy shark tooth sword edge and throwing polearm skin." },
  
  { points: 29, type: "Weapon", name: "Baroque Flute (Focus) / Ouroboros (Shield)", nameHu: "Barokk Fuvola (Fókusz) / Ouroboros Pajzs", desc: "Playable flute focus skin and ouroboros dragon shield." },
  
  { points: 30, type: "Pet", name: "Rainbow Phoenix Pet (Ranger)", nameHu: "Szivárvány Főnix Állat (Ranger)", desc: "The ultimate ranger companion - glowing rainbow fire phoenix!" },
  { points: 30, type: "Title", name: "Ghostly Hero Title", nameHu: "Kísérteties Hős (Ghostly Hero) Titulus", desc: "Maximum item rewards title in Guild Wars 2." },
  
  // High achievements titles (31-50 points)
  { points: 35, type: "Title", name: "Flameseeker Title", nameHu: "Lángkereső (Flameseeker) Titulus", desc: "Prestigious account title." },
  { points: 40, type: "Title", name: "Legend of the Mists Title", nameHu: "A Ködök Legendája Titulus", desc: "High competitive title." },
  { points: 45, type: "Title", name: "Chosen by the Gods Title", nameHu: "Istenek által Választott Titulus", desc: "Supreme master champion title." },
  { points: 50, type: "Title", name: "Champion of the Gods Title", nameHu: "Istenek Bajnoka (Champion of the Gods) Titulus", desc: "The 30-point capping master title in Guild Wars 2!" }
];

// Helper to calculate total score exactly as GW1 Hall of Monuments does (with Account and Monument points)
export function calculateHoMPoints(state: HoMState): HoMPoints {
  // 1. Devotion (max 8)
  let dev = 0;
  if (state.devotion.commonMinis > 0) {
    dev += 1; // 1st common
    if (state.devotion.commonMinis >= 20) dev += 1;
    if (state.devotion.commonMinis >= 30) dev += 1;
    if (state.devotion.commonMinis >= 40) dev += 1;
    if (state.devotion.commonMinis >= 50) dev += 2; // +2 points for 50!
  }
  if (state.devotion.rareMini) dev += 1;
  if (state.devotion.uniqueMini) dev += 1;
  dev = Math.min(dev, 8);

  // 2. Fellowship (max 8)
  let fel = 0;
  if (state.fellowship.statueCount > 0) {
    fel += 1; // 1st hero
    if (state.fellowship.statueCount >= 10) fel += 1;
    if (state.fellowship.statueCount >= 20) fel += 1;
    if (state.fellowship.statueCount >= 30) fel += 3; // +3 points for 30!
  }
  if (state.fellowship.regularPet) fel += 1;
  if (state.fellowship.rarePet) fel += 1;
  fel = Math.min(fel, 8);

  // 3. Resilience (max 8)
  let res = 0;
  if (state.resilience.armorCount > 0) {
    res += 1; // 1st armor
    if (state.resilience.armorCount >= 3) res += 1;
    if (state.resilience.armorCount >= 5) res += 1;
    if (state.resilience.armorCount >= 7) res += 1;
  }
  if (state.resilience.kurzickOrLuxon) res += 1;
  if (state.resilience.vabbian) res += 1;
  if (state.resilience.obsidian) res += 2; // +2 for Obsidian!
  res = Math.min(res, 8);

  // 4. Valor (max 8)
  let val = 0;
  if (state.valor.weaponCount > 0) {
    val += 1; // 1st weapon
    if (state.valor.weaponCount >= 5) val += 1;
    if (state.valor.weaponCount >= 11) val += 1;
    if (state.valor.weaponCount >= 15) val += 1;
  }
  if (state.valor.destroyer) val += 1;
  if (state.valor.oppressor) val += 1;
  if (state.valor.tormented) val += 2; // +2 for Tormented!
  val = Math.min(val, 8);

  // 5. Honor (max 8)
  let hon = 0;
  if (state.honor.titleCount > 0) {
    hon += 1; // 1st title
    if (state.honor.titleCount >= 5) hon += 1;
    if (state.honor.titleCount >= 10) hon += 1;
    if (state.honor.titleCount >= 20) hon += 1;
    if (state.honor.titleCount >= 30) hon += 1;
  }
  // Campaign statues
  if (state.honor.campaigns.prophecies) hon += 1;
  if (state.honor.campaigns.factions) hon += 1;
  if (state.honor.campaigns.nightfall) hon += 1;
  if (state.honor.campaigns.eyeOfTheNorth) hon += 1;
  // Elite Missions
  if (state.honor.eliteMissions.fow) hon += 1;
  if (state.honor.eliteMissions.uw) hon += 1;
  if (state.honor.eliteMissions.deep) hon += 1;
  if (state.honor.eliteMissions.urgoz) hon += 1;
  if (state.honor.eliteMissions.torment) hon += 1;
  // Extra Titles
  if (state.honor.gwamm) hon += 2; // GWAMM +2 pts
  if (state.honor.pvpTitle) hon += 1; // PvP +1 pt
  hon = Math.min(hon, 8);

  // 6. Account base and Milestones
  let smp = dev + fel + res + val + hon; // Sum of monument points (0 to 40)
  let account = 0;
  if (smp > 0 || state.linkedAccount) {
    account += 3; // First dedication
  }
  if (state.allFiveMonuments || (dev > 0 && fel > 0 && res > 0 && val > 0 && hon > 0)) {
    account += 2; // All 5 Monuments Dedicated
  }

  // Add points milestones (5, 10, 15, 20, 25 points thresholds)
  let provisionalTotal = smp + account;
  let milestonesUnlocked = 0;
  const mt = [5, 10, 15, 20, 25];
  for (let limit of mt) {
    if (provisionalTotal + milestonesUnlocked >= limit) {
      milestonesUnlocked++;
    }
  }
  account += milestonesUnlocked;
  account = Math.min(account, 10);

  return {
    devotion: dev,
    fellowship: fel,
    resilience: res,
    valor: val,
    honor: hon,
    account: account,
    total: Math.min(smp + account, 50)
  };
}
