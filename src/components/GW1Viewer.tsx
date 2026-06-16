/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { GW1Character } from "../types";
import { GW1_PROFESSIONS } from "../data";
import { RefreshCw, Plus, Trash2, Shield, Calendar, Clock, Swords, BookOpen, Heart, Eye, HelpCircle } from "lucide-react";

export default function GW1Viewer() {
  const [characters, setCharacters] = useState<GW1Character[]>(() => {
    try {
      const saved = localStorage.getItem("gw1_characters");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [name, setName] = useState<string>("");
  const [primary, setPrimary] = useState<string>("Warrior");
  const [secondary, setSecondary] = useState<string>("None");
  const [level, setLevel] = useState<number>(20);
  const [prophecies, setProphecies] = useState<boolean>(false);
  const [factions, setFactions] = useState<boolean>(false);
  const [nightfall, setNightfall] = useState<boolean>(false);
  const [eotn, setEotn] = useState<boolean>(false);
  const [armor, setArmor] = useState<string>("Max Elite Armor");
  const [weapon, setWeapon] = useState<string>("Oppressor Sword");
  const [preSearing, setPreSearing] = useState<boolean>(false);
  const [notes, setNotes] = useState<string>("");

  const [showAddForm, setShowAddForm] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem("gw1_characters", JSON.stringify(characters));
  }, [characters]);

  const handleAddCharacter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newChar: GW1Character = {
      id: crypto.randomUUID(),
      name: name.trim(),
      primaryProfession: primary,
      secondaryProfession: secondary,
      level: Number(level),
      campaignCompletions: {
        prophecies,
        factions,
        nightfall,
        eyeOfTheNorth: eotn,
      },
      armorSet: armor,
      weaponType: weapon,
      isPreSearing: preSearing,
      notes: notes.trim(),
    };

    setCharacters([...characters, newChar]);
    resetForm();
  };

  const resetForm = () => {
    setName("");
    setPrimary("Warrior");
    setSecondary("None");
    setLevel(20);
    setProphecies(false);
    setFactions(false);
    setNightfall(false);
    setEotn(false);
    setArmor("Max Elite Armor");
    setWeapon("Oppressor Sword");
    setPreSearing(false);
    setNotes("");
    setShowAddForm(false);
  };

  const handleDeleteCharacter = (id: string) => {
    setCharacters(characters.filter((c) => c.id !== id));
  };

  // Get Primary Color
  const getProfColor = (profId: string) => {
    return GW1_PROFESSIONS.find((p) => p.id === profId)?.color || "#a3a3a3";
  };

  return (
    <div className="space-y-8" id="gw1-viewer">
      {/* Introduction Card */}
      <div className="bg-neutral-900 border border-amber-500/20 rounded-xl p-6 shadow-xl relative overflow-hidden backdrop-blur-md">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-sans font-semibold text-amber-500 flex items-center gap-2 mb-2">
              <Swords className="w-5 h-5 text-amber-400" />
              Guild Wars 1 Karakter Kezelő
            </h2>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Mivel a Guild Wars 1-hez nem tartozik modern webes API, itt manuálisan rögzítheted a karaktereid szintjét, elsődleges/másodlagos kasztját, végigvitt kampányait, és felszereléseit!
              Így a két játék karakterei egyetlen gyönyörű kalandor-paravánba rendeződnek.
            </p>
          </div>
          
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center justify-center gap-1.5 bg-amber-600 hover:bg-amber-500 text-neutral-950 px-4 py-2.5 rounded-lg active:scale-95 font-semibold text-sm transition-all whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            Új GW1 Karakter
          </button>
        </div>

        {/* Add Character Form */}
        {showAddForm && (
          <form onSubmit={handleAddCharacter} className="mt-6 p-5 bg-neutral-950 rounded-lg border border-neutral-800 space-y-4">
            <h3 className="text-sm font-bold text-amber-400 border-b border-neutral-800 pb-2 mb-3">Új karakter adatai</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Name */}
              <div className="space-y-1.5">
                <label className="text-xs text-neutral-500 font-medium">Karakter Neve (GW1):</label>
                <input
                  type="text"
                  required
                  placeholder="Pl. Maledict the Great"
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg py-2 px-3 text-sm text-neutral-200 focus:outline-none focus:border-amber-500"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              {/* Primary Profession */}
              <div className="space-y-1.5">
                <label className="text-xs text-neutral-500 font-medium">Elsődleges kaszt (Primary):</label>
                <select
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg py-2 px-3 text-sm text-neutral-200 focus:outline-none focus:border-amber-500"
                  value={primary}
                  onChange={(e) => setPrimary(e.target.value)}
                >
                  {GW1_PROFESSIONS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Secondary Profession */}
              <div className="space-y-1.5">
                <label className="text-xs text-neutral-500 font-medium">Másodlagos kaszt (Secondary):</label>
                <select
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg py-2 px-3 text-sm text-neutral-200 focus:outline-none focus:border-amber-500"
                  value={secondary}
                  onChange={(e) => setSecondary(e.target.value)}
                >
                  <option value="None">Nincs másodlagos kaszt</option>
                  {GW1_PROFESSIONS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Level */}
              <div className="space-y-1.5">
                <label className="text-xs text-neutral-500 font-medium">Szint (Level):</label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg py-2 px-3 text-sm text-neutral-200 focus:outline-none focus:border-amber-500"
                  value={level}
                  onChange={(e) => setLevel(Math.min(20, Math.max(1, Number(e.target.value))))}
                />
              </div>

              {/* Pre Searing check */}
              <div className="space-y-1.5 flex flex-col justify-end pb-3">
                <label className="flex items-center gap-2 text-xs text-neutral-400 select-none cursor-pointer">
                  <input
                    type="checkbox"
                    className="accent-amber-500 w-4 h-4 rounded"
                    checked={preSearing}
                    onChange={(e) => setPreSearing(e.target.checked)}
                  />
                  Pre-Searing Karakter Lart?
                </label>
              </div>

              {/* Armor Set */}
              <div className="space-y-1.5 md:col-span-2">
                <label className="text-xs text-neutral-500 font-medium">Aktuális Páncélzat (Elite Armor):</label>
                <input
                  type="text"
                  placeholder="Pl. Elite Kurzick, Obsidian Armor, Vabbian, or basic Draconic..."
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg py-2 px-3 text-sm text-neutral-200 focus:outline-none focus:border-amber-500"
                  value={armor}
                  onChange={(e) => setArmor(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Weapon */}
              <div className="space-y-1.5 md:col-span-1">
                <label className="text-xs text-neutral-500 font-medium">Elsődleges Fegyver:</label>
                <input
                  type="text"
                  placeholder="Pl. Tormented Shield, Destroyer Bow..."
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg py-2 px-3 text-sm text-neutral-200 focus:outline-none focus:border-amber-500"
                  value={weapon}
                  onChange={(e) => setWeapon(e.target.value)}
                />
              </div>

              {/* Notes */}
              <div className="space-y-1.5 md:col-span-2">
                <label className="text-xs text-neutral-500 font-medium">Személyes Megjegyzés / Célok:</label>
                <input
                  type="text"
                  placeholder="Pl. Underworld farmolás, Moa Pet beszerzése..."
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg py-2 px-3 text-sm text-neutral-200 focus:outline-none focus:border-amber-500"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </div>

            {/* Campaign Completions */}
            <div className="space-y-2">
              <label className="text-xs text-neutral-500 font-medium block">Végigvitt történeti fejezetek (Kampányok):</label>
              <div className="flex flex-wrap gap-4 text-xs bg-neutral-900 p-3 rounded-lg border border-neutral-850">
                <label className="flex items-center gap-2 select-none cursor-pointer text-neutral-300">
                  <input
                    type="checkbox"
                    className="accent-amber-500"
                    checked={prophecies}
                    onChange={(e) => setProphecies(e.target.checked)}
                  />
                  Prophecies (Tyria)
                </label>
                <label className="flex items-center gap-2 select-none cursor-pointer text-neutral-300">
                  <input
                    type="checkbox"
                    className="accent-amber-500"
                    checked={factions}
                    onChange={(e) => setFactions(e.target.checked)}
                  />
                  Factions (Cantha)
                </label>
                <label className="flex items-center gap-2 select-none cursor-pointer text-neutral-300">
                  <input
                    type="checkbox"
                    className="accent-amber-500"
                    checked={nightfall}
                    onChange={(e) => setNightfall(e.target.checked)}
                  />
                  Nightfall (Elona)
                </label>
                <label className="flex items-center gap-2 select-none cursor-pointer text-neutral-300">
                  <input
                    type="checkbox"
                    className="accent-amber-500"
                    checked={eotn}
                    onChange={(e) => setEotn(e.target.checked)}
                  />
                  Eye of the North (Far Shiverpeaks)
                </label>
              </div>
            </div>

            {/* Form actions */}
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={resetForm}
                className="text-xs text-neutral-400 hover:text-neutral-200 bg-transparent px-4 py-2 hover:bg-neutral-900 rounded transition-all"
              >
                Mégse
              </button>
              <button
                type="submit"
                className="text-xs text-neutral-950 font-bold bg-amber-500 hover:bg-amber-400 px-5 py-2.5 rounded shadow-lg shadow-amber-950/20 transition-all active:scale-95"
              >
                Karakter Mentése
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Characters list render */}
      {characters.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {characters.map((char) => {
            const primaryColor = getProfColor(char.primaryProfession);
            return (
              <div 
                key={char.id} 
                className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 shadow-lg relative overflow-hidden backdrop-blur-md flex flex-col justify-between"
              >
                {/* Left accent strip */}
                <div 
                  className="absolute top-0 left-0 w-1.5 h-full"
                  style={{ backgroundColor: primaryColor }}
                />

                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex justify-between items-start pl-1.5 border-b border-neutral-800/80 pb-3">
                    <div>
                      <h3 className="text-lg font-serif font-bold text-neutral-100 uppercase tracking-wide flex items-center gap-2">
                        {char.name}
                        {char.isPreSearing && (
                          <span className="bg-amber-500/20 text-amber-500 text-[10px] px-1.5 py-0.5 rounded-md font-mono uppercase font-bold tracking-wider">Pre-Searing</span>
                        )}
                      </h3>
                      <p className="text-xs font-semibold mt-0.5" style={{ color: primaryColor }}>
                        Lvl {char.level} • {char.primaryProfession} / {char.secondaryProfession}
                      </p>
                    </div>

                    <button
                      onClick={() => handleDeleteCharacter(char.id)}
                      className="text-neutral-600 hover:text-rose-400 transition-colors p-1 rounded hover:bg-neutral-950"
                      title="Karakter Törlése"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Details grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pl-1.5 text-xs text-neutral-300">
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5 text-neutral-500" />
                        <span className="text-neutral-500 font-medium">Páncél: </span>
                        <span className="font-semibold">{char.armorSet}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Swords className="w-3.5 h-3.5 text-neutral-500" />
                        <span className="text-neutral-500 font-medium">Fegyver: </span>
                        <span className="font-semibold">{char.weaponType}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div>
                        <span className="text-neutral-500 font-medium flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5 text-neutral-500" /> Kampányok: </span>
                        <div className="flex flex-wrap gap-1 mt-1 font-mono text-[10px]">
                          {char.campaignCompletions.prophecies && (
                            <span className="bg-neutral-950 text-neutral-300 border border-neutral-800 px-1.5 py-0.5 rounded">Prophecies</span>
                          )}
                          {char.campaignCompletions.factions && (
                            <span className="bg-neutral-950 text-neutral-300 border border-neutral-800 px-1.5 py-0.5 rounded">Factions</span>
                          )}
                          {char.campaignCompletions.nightfall && (
                            <span className="bg-neutral-950 text-neutral-300 border border-neutral-800 px-1.5 py-0.5 rounded">Nightfall</span>
                          )}
                          {char.campaignCompletions.eyeOfTheNorth && (
                            <span className="bg-neutral-950 text-neutral-300 border border-neutral-800 px-1.5 py-0.5 rounded">EotN</span>
                          )}
                          {!char.campaignCompletions.prophecies && 
                           !char.campaignCompletions.factions && 
                           !char.campaignCompletions.nightfall && 
                           !char.campaignCompletions.eyeOfTheNorth && (
                            <span className="text-neutral-500 italic">Még nincs végigvitt kampány.</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {char.notes && (
                  <div className="mt-4 pt-3.5 border-t border-neutral-800/80 bg-neutral-950/20 p-2.5 rounded pl-4 text-xs text-neutral-400 italic font-sans relative">
                    <span className="absolute left-1.5 top-3.5 w-1 h-3.5 bg-amber-500/20 rounded-full" />
                    "{char.notes}"
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center p-12 bg-neutral-900 border border-neutral-800/40 rounded-xl shadow-lg flex flex-col items-center justify-center space-y-4">
          <Clock className="w-12 h-12 text-neutral-700/60" />
          <h3 className="text-md font-sans font-bold text-neutral-400">Nincsenek felvett Guild Wars 1 karakterek</h3>
          <p className="text-sm text-neutral-500 max-w-md leading-relaxed">
            Kattints a fenti "Új GW1 Karakter" gombra, hogy felvedd a szeretett GW1 hőseidet, szintjeiket és fejleményeiket ezen az egyedi trackers-lapon!
          </p>
        </div>
      )}
    </div>
  );
}
