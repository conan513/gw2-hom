/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import HoMCalculator from "./components/HoMCalculator";
import GW2Viewer from "./components/GW2Viewer";
import GW1Viewer from "./components/GW1Viewer";
import { Sparkles, Swords, Award, Star, ShieldAlert } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"hom" | "gw2" | "gw1">("hom");

  return (
    <div className="min-h-screen bg-[#0b0a09] text-neutral-200 selection:bg-amber-500/20 selection:text-amber-300">
      {/* Top Hero Splash Banner */}
      <header className="relative bg-[#0f0d0c] border-b border-amber-500/10 py-6 px-4 md:px-8 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 via-transparent to-red-500/5 opacity-40 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-red-600 flex items-center justify-center text-neutral-950 font-serif font-black text-xl shadow-lg shadow-amber-950/40">
              GW
            </div>
            <div>
              <h1 className="text-lg font-serif font-black text-neutral-150 uppercase tracking-tight flex items-center gap-1.5">
                Guild Wars Hall of Monuments
              </h1>
              <p className="text-[10px] text-amber-500/80 font-mono uppercase tracking-widest font-bold">
                Reward Hub & Character Viewer
              </p>
            </div>
          </div>

          {/* Navigation Pill Tabs */}
          <div className="flex bg-neutral-950/60 p-1 rounded-xl border border-neutral-900 self-start md:self-auto shadow-inner">
            <button
              onClick={() => setActiveTab("hom")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === "hom"
                  ? "bg-amber-500 text-neutral-950 shadow-md shadow-amber-950/20"
                  : "text-neutral-400 hover:text-neutral-200"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Monument Kalkulátor & Guide
            </button>
            <button
              onClick={() => setActiveTab("gw2")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === "gw2"
                  ? "bg-amber-500 text-neutral-950 shadow-md shadow-amber-950/20"
                  : "text-neutral-400 hover:text-neutral-200"
              }`}
            >
              <Star className="w-3.5 h-3.5" />
              Guild Wars 2 Karakterek
            </button>
            <button
              onClick={() => setActiveTab("gw1")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === "gw1"
                  ? "bg-amber-500 text-neutral-950 shadow-md shadow-amber-950/20"
                  : "text-neutral-400 hover:text-neutral-200"
              }`}
            >
              <Swords className="w-3.5 h-3.5" />
              Guild Wars 1 Karakterek
            </button>
          </div>
        </div>
      </header>

      {/* Main Container Content */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12 min-h-[calc(100vh-180px)]">
        {activeTab === "hom" && <HoMCalculator />}
        {activeTab === "gw2" && <GW2Viewer />}
        {activeTab === "gw1" && <GW1Viewer />}
      </main>

      {/* Footer information bar */}
      <footer className="border-t border-neutral-900 bg-neutral-950/50 py-8 px-4 text-center text-xs text-neutral-600">
        <div className="max-w-3xl mx-auto space-y-2 leading-relaxed">
          <p>© ArenaNet LLC. Guild Wars, Guild Wars 2, Eye of the North, and all associated logos are trademarks of NSC and ArenaNet.</p>
          <p>Ez egy nem-hivatalos játékos-segédlet és jutalomszámoló. Created with absolute craftsmanship for the amazing GW1 & GW2 community.</p>
        </div>
      </footer>
    </div>
  );
}
