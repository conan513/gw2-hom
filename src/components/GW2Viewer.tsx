/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { GW2Account, GW2Character } from "../types";
import { GW2_PROFESSIONS, GW2_WORLDS } from "../data";
import { RefreshCw, User, Shield, Compass, Swords, Award, Calendar, Clock, Key, Eye, EyeOff, Trash2, Heart, Hammer } from "lucide-react";

export default function GW2Viewer() {
  const [apiKey, setApiKey] = useState<string>(() => localStorage.getItem("gw2_api_key") || "");
  const [inputKey, setInputKey] = useState<string>("");
  const [showKey, setShowKey] = useState<boolean>(false);
  
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  const [account, setAccount] = useState<GW2Account | null>(null);
  const [charactersList, setCharactersList] = useState<string[]>([]);
  const [selectedCharName, setSelectedCharName] = useState<string | null>(null);
  const [selectedChar, setSelectedChar] = useState<GW2Character | null>(null);
  const [charLoading, setCharLoading] = useState<boolean>(false);

  // Auto-fetch if key exists
  useEffect(() => {
    if (apiKey) {
      fetchAccountData(apiKey);
    }
  }, [apiKey]);

  const fetchAccountData = async (keyToUse: string) => {
    setLoading(true);
    setError(null);
    setSelectedChar(null);
    setSelectedCharName(null);
    try {
      // 1. Fetch general account info
      const accRes = await fetch("/api/gw2/v2/account", {
        headers: { Authorization: `Bearer ${keyToUse}` },
      });
      if (!accRes.ok) {
        throw new Error("Érvénytelen API kulcs vagy a szerver nem válaszol.");
      }
      const accData: GW2Account = await accRes.json();
      setAccount(accData);

      // 2. Fetch characters names list
      const charListRes = await fetch("/api/gw2/v2/characters", {
        headers: { Authorization: `Bearer ${keyToUse}` },
      });
      if (charListRes.ok) {
        const charNames: string[] = await charListRes.json();
        setCharactersList(charNames);
        if (charNames.length > 0) {
          setSelectedCharName(charNames[0]);
          fetchCharacterDetails(charNames[0], keyToUse);
        }
      }
      
      localStorage.setItem("gw2_api_key", keyToUse);
    } catch (err: any) {
      setError(err.message || "Hiba történt az adatok lekérése során.");
      setAccount(null);
      setCharactersList([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchCharacterDetails = async (charName: string, keyToUse: string) => {
    setCharLoading(true);
    try {
      const encodeName = encodeURIComponent(charName);
      const res = await fetch(`/api/gw2/v2/characters/${encodeName}`, {
        headers: { Authorization: `Bearer ${keyToUse}` },
      });
      if (res.ok) {
        const charData: GW2Character = await res.json();
        setSelectedChar(charData);
      }
    } catch (e) {
      console.error("Nem sikerült letölteni a karakter részleteit", e);
    } finally {
      setCharLoading(false);
    }
  };

  const handleSaveKey = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanKey = inputKey.trim();
    if (!cleanKey) return;
    setApiKey(cleanKey);
  };

  const handleClearKey = () => {
    localStorage.removeItem("gw2_api_key");
    setApiKey("");
    setInputKey("");
    setAccount(null);
    setCharactersList([]);
    setSelectedChar(null);
    setSelectedCharName(null);
    setError(null);
  };

  // Helper formats
  const formatPlaytime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    return `${hours.toLocaleString("hu-HU")} óra`;
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("hu-HU", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Render Gear Slot nicely
  const getGearSlotName = (slot: string) => {
    const slots: Record<string, string> = {
      Helm: "Sisakhordó",
      Shoulders: "Vállvédő",
      Coat: "Mellvért / Felső",
      Gloves: "Kesztyű",
      Leggings: "Nadrág / Lábvért",
      Boots: "Csizma",
      WeaponA1: "Fegyver A1",
      WeaponA2: "Fegyver A2",
      WeaponB1: "Fegyver B1",
      WeaponB2: "Fegyver B2",
      Backpack: "Hátizsák Skin",
      Accessory1: "Kiegészítő 1",
      Accessory2: "Kiegészítő 2",
      Amulet: "Amulett",
      Ring1: "Gyűrű 1",
      Ring2: "Gyűrű 2",
    };
    return slots[slot] || slot;
  };

  return (
    <div className="space-y-8" id="gw2-viewer">
      {/* API Key Panel */}
      <div className="bg-neutral-900 border border-amber-500/20 rounded-xl p-6 shadow-xl relative overflow-hidden backdrop-blur-md">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <h2 className="text-xl font-sans font-semibold text-amber-500 flex items-center gap-2 mb-4">
          <Key className="w-5 h-5 text-amber-400" />
          Guild Wars 2 API Integráció
        </h2>
        
        <p className="text-sm text-neutral-400 mb-6 leading-relaxed">
          Írd be a Guild Wars 2 <span className="text-amber-400 font-semibold font-mono">API Kulcsodat</span>, hogy lekérdezzük a valós fiókadataidat, szervereidet, achievementjeidet és az összes játékbeli karaktered részletes kártyáit közvetlenül az ArenaNet API-ról!
          <br />
          <span className="text-xs text-neutral-500 mt-1 block">A kulcsodat az <a href="https://account.arena.net/" target="_blank" rel="noreferrer" className="text-amber-500/80 hover:text-amber-400 hover:underline">account.arena.net</a> oldalon tudod ingyenesen generálni (szükséges engedélyek: account, characters, progression).</span>
        </p>

        {!apiKey ? (
          <form onSubmit={handleSaveKey} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <input
                type={showKey ? "text" : "password"}
                placeholder="Pl. XXXX-XXXX-XXXX... vagy rágépelt egyedi kulcs"
                className="w-full bg-neutral-950 border border-neutral-800 rounded-lg py-3 px-4 pr-12 text-sm text-neutral-200 placeholder-neutral-600 focus:outline-none focus:border-amber-500/40 font-mono transition-all"
                value={inputKey}
                onChange={(e) => setInputKey(e.target.value)}
              />
              <button
                type="button"
                className="absolute right-3 top-3 text-neutral-500 hover:text-neutral-300 transition-colors"
                onClick={() => setShowKey(!showKey)}
              >
                {showKey ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <button
              type="submit"
              className="bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 active:scale-[0.98] transition-all text-neutral-950 font-semibold text-sm px-6 py-3 rounded-lg shadow-lg shadow-amber-950/20 shrink-0"
            >
              Kulcs Alkalmazása
            </button>
          </form>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-neutral-950/50 rounded-lg border border-neutral-800/40">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <div>
                <p className="text-xs text-neutral-500 font-mono">Aktív Kulcs:</p>
                <p className="text-sm font-mono text-neutral-300 tracking-wider">
                  {apiKey.slice(0, 8)}-••••-••••-••••-{apiKey.slice(-12)}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => fetchAccountData(apiKey)}
                className="flex items-center gap-1.5 text-xs text-amber-500 border border-amber-500/20 hover:bg-amber-500/10 px-3/5 py-2 rounded-lg font-medium transition-all"
                disabled={loading}
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
                Frissítés
              </button>
              <button
                onClick={handleClearKey}
                className="flex items-center gap-1.5 text-xs text-rose-400 border border-rose-500/20 hover:bg-rose-500/10 px-3/5 py-2 rounded-lg font-medium transition-all"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Kulcs Törlése
              </button>
            </div>
          </div>
        )}

        {error && (
          <div className="mt-4 p-3.5 bg-rose-950/30 border border-rose-500/20 rounded-lg text-rose-300 text-xs font-sans leading-relaxed">
            <strong>Hiba: </strong> {error}
          </div>
        )}
      </div>

      {loading && (
        <div className="flex flex-col items-center justify-center p-12 space-y-4">
          <RefreshCw className="w-8 h-8 text-amber-500 animate-spin" />
          <p className="text-sm text-neutral-400">Adatok szinkronizálása a Tyria API-ról...</p>
        </div>
      )}

      {/* Account Info and Character Dashboard */}
      {account && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Account Card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 bg-gradient-to-b from-amber-500 to-amber-700 h-full" />
              
              <div className="flex items-center gap-3.5 mb-5 border-b border-neutral-800 pb-4">
                <div className="w-12 h-12 rounded-lg bg-neutral-950 border border-amber-500/20 flex items-center justify-center text-amber-500">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-sans font-bold text-neutral-100">{account.name}</h3>
                  <p className="text-xs text-amber-500/80 font-semibold uppercase tracking-wider">
                    {account.commander ? "Parancsnok / Commander" : "Kalandor / Adventurer"}
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-neutral-500 flex items-center gap-1.5"><Compass className="w-4 h-4 text-amber-500/40" /> Világ / Szerver:</span>
                  <span className="font-semibold text-neutral-300 text-right">
                    {GW2_WORLDS[account.world] || `Guild ${account.world}`}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-neutral-500 flex items-center gap-1.5"><Clock className="w-4 h-4 text-amber-500/40" /> Játékidő:</span>
                  <span className="font-semibold text-neutral-300">{formatPlaytime(account.age)}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-neutral-500 flex items-center gap-1.5"><Calendar className="w-4 h-4 text-amber-500/40" /> Készült:</span>
                  <span className="font-semibold text-neutral-300">{formatDate(account.created)}</span>
                </div>

                <div className="pt-3 border-t border-neutral-800 grid grid-cols-2 gap-4 text-center">
                  <div className="bg-neutral-950 p-2.5 rounded-lg border border-neutral-800">
                    <p className="text-xs text-neutral-500 font-medium">Daily AP</p>
                    <p className="text-md font-bold text-amber-500 font-mono mt-0.5">
                      {account.daily_ap?.toLocaleString("hu-HU") || 0}
                    </p>
                  </div>
                  <div className="bg-neutral-950 p-2.5 rounded-lg border border-neutral-800">
                    <p className="text-xs text-neutral-500 font-medium">WvW Rank</p>
                    <p className="text-md font-bold text-emerald-500 font-mono mt-0.5">
                      {account.wvw_rank?.toLocaleString("hu-HU") || 1}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Character Selection List */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 shadow-lg">
              <h4 className="text-sm font-sans font-bold text-neutral-400 mb-4 flex items-center gap-2">
                <Swords className="w-4 h-4 text-amber-500/60" />
                Összes Karaktered ({charactersList.length})
              </h4>
              <div className="max-h-[350px] overflow-y-auto space-y-2 pr-1.5 scrollbar-thin scrollbar-thumb-neutral-800">
                {charactersList.map((name) => {
                  const isActive = selectedCharName === name;
                  return (
                    <button
                      key={name}
                      onClick={() => {
                        setSelectedCharName(name);
                        fetchCharacterDetails(name, apiKey);
                      }}
                      className={`w-full text-left px-4 py-3 rounded-lg border transition-all text-sm flex justify-between items-center ${
                        isActive
                          ? "bg-amber-500/10 border-amber-500 text-amber-400 font-semibold"
                          : "bg-neutral-950/40 border-neutral-800 text-neutral-300 hover:bg-neutral-950 hover:border-neutral-700"
                      }`}
                    >
                      <span className="truncate">{name}</span>
                      <Compass className={`w-3.5 h-3.5 transition-transform ${isActive ? "rotate-45 text-amber-400" : "text-neutral-600"}`} />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Character Details View */}
          <div className="lg:col-span-8">
            {charLoading ? (
              <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-12 flex flex-col items-center justify-center space-y-4 shadow-lg min-h-[400px]">
                <RefreshCw className="w-8 h-8 text-amber-500 animate-spin" />
                <p className="text-sm text-neutral-400">Karakter adatai töltődnek...</p>
              </div>
            ) : selectedChar ? (
              <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 shadow-lg relative overflow-hidden">
                {/* Profession background accent */}
                <div 
                  className="absolute -top-32 -right-32 w-80 h-80 rounded-full blur-[120px] opacity-10 pointer-events-none"
                  style={{ backgroundColor: GW2_PROFESSIONS[selectedChar.profession]?.color.slice(0, 7) || "#ffffff" }}
                />

                {/* Character Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-neutral-800 pb-5 mb-6 gap-4">
                  <div className="flex items-start gap-4">
                    <div 
                      className="w-16 h-16 rounded-xl border flex flex-col items-center justify-center shadow-lg relative overflow-hidden"
                      style={{ 
                        borderColor: `${GW2_PROFESSIONS[selectedChar.profession]?.color.slice(0, 7) || "#555555"}30`,
                        background: `linear-gradient(to bottom right, #111, ${GW2_PROFESSIONS[selectedChar.profession]?.color.slice(0, 7) || "#222"}15)`
                      }}
                    >
                      <span className="text-2xl font-bold text-neutral-100 font-mono">{selectedChar.level}</span>
                      <span className="text-[9px] font-semibold text-neutral-500 uppercase tracking-wider">Level</span>
                    </div>

                    <div>
                      <h3 className="text-2xl font-serif font-black text-neutral-100 uppercase tracking-tight flex items-center gap-2">
                        {selectedChar.name}
                      </h3>
                      
                      <p className="text-sm mt-0.5" style={{ color: GW2_PROFESSIONS[selectedChar.profession]?.color.slice(0, 7) || "#ffffff" }}>
                        <span className="text-neutral-400 capitalize">{selectedChar.gender === "Female" ? "Nő" : "Férfi"} {selectedChar.race} </span>
                        • <span className="font-semibold">{selectedChar.profession}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <div className="bg-neutral-950 border border-neutral-800 px-3 py-1.5 rounded-lg text-center min-w-[70px]">
                      <p className="text-[10px] text-neutral-500 font-medium">Halálok</p>
                      <p className="text-sm font-bold text-rose-500 font-mono">{selectedChar.deaths}</p>
                    </div>
                    <div className="bg-neutral-950 border border-neutral-800 px-3 py-1.5 rounded-lg text-center min-w-[90px]">
                      <p className="text-[10px] text-neutral-500 font-medium">Kor</p>
                      <p className="text-sm font-bold text-neutral-300 font-mono">{Math.floor(selectedChar.age / 3600)} óra</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                  {/* Left Column: Equipment Slots */}
                  <div className="md:col-span-7 space-y-4">
                    <h4 className="text-xs font-sans font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Shield className="w-4 h-4 text-amber-500/60" />
                      Felszerelt páncélzat és fegyverek
                    </h4>

                    {selectedChar.equipment && selectedChar.equipment.length > 0 ? (
                      <div className="grid grid-cols-1 gap-2.5 max-h-[380px] overflow-y-auto pr-1">
                        {selectedChar.equipment.map((item, index) => {
                          const isWeapon = item.slot.startsWith("Weapon");
                          return (
                            <div 
                              key={`${item.id}-${index}`} 
                              className="flex items-center justify-between p-3 bg-neutral-950/40 rounded-lg border border-neutral-800/40 hover:border-neutral-800 transition-all text-xs"
                            >
                              <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded bg-neutral-950 border flex items-center justify-center font-mono font-bold ${isWeapon ? "text-amber-500 border-amber-500/20" : "text-neutral-500 border-neutral-800"}`}>
                                  {isWeapon ? "W" : "A"}
                                </div>
                                <div>
                                  <p className="font-semibold text-neutral-200">
                                    {getGearSlotName(item.slot)}
                                  </p>
                                  <p className="text-[10px] text-neutral-500 font-mono uppercase">ID: {item.id}</p>
                                </div>
                              </div>
                              {item.binding && (
                                <span className="bg-neutral-900 text-neutral-500 border border-neutral-800/60 hover:text-neutral-400 text-[9px] px-2 py-0.5 rounded uppercase font-mono">
                                  {item.binding}
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="text-center p-8 bg-neutral-950/40 rounded-lg border border-neutral-800 border-dashed text-neutral-500 text-xs">
                        Nincs adat a fegyverekről és páncélról.
                      </div>
                    )}
                  </div>

                  {/* Right Column: Crafting & Description */}
                  <div className="md:col-span-5 space-y-6">
                    {/* Profession description */}
                    <div className="bg-neutral-950/70 p-4.5 rounded-lg border border-neutral-800">
                      <h5 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">Kaszt Rövid Leírása</h5>
                      <p className="text-xs text-neutral-300 leading-relaxed italic">
                        "{GW2_PROFESSIONS[selectedChar.profession]?.desc || "Titokzatos Tyriai harcos kaszt."}"
                      </p>
                    </div>

                    {/* Crafting Disciplines */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-sans font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                        <Hammer className="w-4 h-4 text-amber-500/60" />
                        Mesterségek / Crafting
                      </h4>

                      {selectedChar.crafting && selectedChar.crafting.length > 0 ? (
                        <div className="space-y-3">
                          {selectedChar.crafting.map((c) => (
                            <div key={c.discipline} className="bg-neutral-950/40 p-3 rounded-lg border border-neutral-800/40">
                              <div className="flex justify-between text-xs mb-1.5 font-sans font-medium">
                                <span className={`capitalize ${c.active ? "text-neutral-200" : "text-neutral-600 line-through"}`}>
                                  {c.discipline} {c.active ? "" : "(Inaktív)"}
                                </span>
                                <span className="text-amber-500 font-mono font-bold">{c.rating} / 500</span>
                              </div>
                              <div className="w-full bg-neutral-900 h-1.5 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full rounded-full ${c.active ? "bg-gradient-to-r from-amber-600 to-amber-500" : "bg-neutral-700"}`}
                                  style={{ width: `${(c.rating / 500) * 100}%` }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center p-6 bg-neutral-950/40 rounded-lg border border-neutral-800 border-dashed text-neutral-500 text-xs">
                          Nincsenek mesterségek tanítva ezen a karakteren.
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-12 flex flex-col items-center justify-center text-center space-y-4 shadow-lg min-h-[400px]">
                <Compass className="w-12 h-12 text-amber-500/20" />
                <p className="text-md text-neutral-400 font-semibold">Válassz ki egy karaktert a bal oldali listából</p>
                <p className="text-xs text-neutral-500 max-w-sm">Adni fogjuk a teljes páncélzatot, szinteket, mesterségeket és statisztikákat valós időben!</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Default State or explanation if no Key */}
      {!account && !loading && (
        <div className="p-12 text-center bg-neutral-900 border border-neutral-800/40 rounded-xl shadow-lg flex flex-col items-center justify-center space-y-4">
          <Compass className="w-16 h-16 text-neutral-700/60" />
          <h3 className="text-md font-sans font-bold text-neutral-400">Nincs aktív valós idejű Guild Wars 2 AP-kapcsolat</h3>
          <p className="text-sm text-neutral-500 max-w-md leading-relaxed">
            Írd be a fiókkulcsodat föntebb, hogy egybefonva lásd a GW1-es és GW2-es karaktereidet a Hall of Monuments adatokkal egyetlen gyönyörű, egységes kalandor-lapon!
          </p>
        </div>
      )}
    </div>
  );
}
