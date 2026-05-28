/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { useGame } from "../context/GameContext";
import { Home, BarChart2, ShieldAlert, Rocket, ShoppingBag, User, Settings, Info } from "lucide-react";
import ToastAlert from "./ToastAlert";
import { SHOP_SUITS } from "../data";

interface AppShellProps {
  children: React.ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  const { activeTab, setActiveTab, profile, user, signInWithGoogle } = useGame();

  const getEquippedSuitImage = () => {
    const suit = SHOP_SUITS.find((s) => s.id === profile.equippedSuit);
    return suit ? suit.imageUrl : profile.avatarUrl;
  };

  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "stats", label: "Stats", icon: BarChart2 },
    { id: "missions", label: "Missions", icon: Rocket },
    { id: "shop", label: "Shop", icon: ShoppingBag },
    { id: "profile", label: "Profile", icon: User },
  ] as const;

  return (
    <div id="device-wrapper" className="min-h-screen bg-[#0F172A] font-sans flex items-center justify-center text-slate-100 antialiased selection:bg-cyan-500/20">
      {/* Outer desktop aesthetic bounding box */}
      <div id="smartphone-shell" className="relative w-full max-w-md min-h-screen md:h-[880px] md:min-h-0 bg-slate-900 border-[8px] border-slate-800 shadow-2xl md:rounded-[3rem] flex flex-col overflow-hidden">
        
        {/* Dynamic Context Toast Alert */}
        <ToastAlert />

        {/* Pinned Top Header */}
        <header id="pinned-header" className="absolute top-0 left-0 w-full z-40 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 p-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div
              onClick={() => setActiveTab("profile")}
              className="w-8 h-8 rounded-full border border-slate-700 overflow-hidden cursor-pointer active:scale-95 duration-100 shrink-0"
            >
              <img
                src={getEquippedSuitImage()}
                alt="Operative Commander Icon"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="font-mono text-[8px] text-cyan-400 font-bold block leading-none">
                {user ? "CONNECTED" : "OFFLINE TERM"}
              </span>
              <h1 className="font-display text-sm font-black tracking-widest text-white leading-none pt-0.5 select-none uppercase">
                HEROHABITS
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!user && (
              <button
                onClick={signInWithGoogle}
                className="font-mono text-[8px] font-black uppercase text-cyan-400 border border-slate-750 hover:border-slate-700 bg-cyan-500/5 px-2.5 py-1.5 rounded-lg active:scale-95 duration-100 cursor-pointer"
              >
                SYNC PROFILE
              </button>
            )}
            <button
              onClick={() => setActiveTab("profile")}
              className="p-1.5 text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer active:scale-95 duration-100"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Scrollable Center viewport */}
        <main
          id="independent-scroller"
          className="flex-1 overflow-y-auto px-4 pt-20 pb-28 scroll-smooth"
        >
          {children}
        </main>

        {/* Pinned Bottom Navigation Menu */}
        <nav
          id="pinned-navigation"
          className="absolute bottom-0 left-0 w-full z-40 bg-slate-900 border-t border-slate-800 px-6 flex justify-between items-center h-20 pb-4 shadow-2xl"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                id={`nav-${item.id}`}
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`min-h-[44px] min-w-[44px] flex flex-col items-center justify-center gap-1 transition-all duration-200 active:scale-90 select-none cursor-pointer ${
                  isActive
                    ? "text-cyan-400 font-bold"
                    : "text-slate-400 opacity-40 hover:opacity-80"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "scale-110" : ""}`} />
                <span className="text-[9px] font-bold tracking-wider uppercase mt-0.5">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Custom viewport ambient decor glow lines */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent pointer-events-none" />
      </div>
    </div>
  );
}
