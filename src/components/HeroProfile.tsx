/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { useGame } from "../context/GameContext";
import { motion } from "motion/react";
import { LogIn, LogOut, RefreshCw, Sun, Moon, Bell, Volume2, ShieldAlert, Award } from "lucide-react";
import { SHOP_SUITS } from "../data";

export default function HeroProfile() {
  const {
    user,
    profile,
    signInWithGoogle,
    handleSignOut,
    resetToRecruitState,
    showToast
  } = useGame();

  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [sound, setSound] = useState(true);

  // Sync Tailwind Darkmode
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  const handleToggleDarkMode = () => {
    setDarkMode(!darkMode);
    showToast(`Visual configuration updated: ${!darkMode ? "DARK_MODE COMMAND" : "LIGHT_MODE HUD"} deployed.`, "info");
  };

  const getEquippedSuitImage = () => {
    const suit = SHOP_SUITS.find((s) => s.id === profile.equippedSuit);
    return suit ? suit.imageUrl : profile.avatarUrl;
  };

  const getRankGroup = () => {
    if (profile.level >= 42) return "Elite Guardian";
    if (profile.level >= 15) return "Tactical Specialist";
    return "Rookie Hero";
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6 pb-24 text-left"
    >
      {/* Hero Profile Avatars and Stats Header */}
      <section className="flex flex-col items-center gap-4 text-center">
        <div className="relative w-36 h-36">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="44"
              className="stroke-slate-950 fill-none"
              strokeWidth="3.5"
            />
            <circle
              cx="50"
              cy="50"
              r="44"
              className="stroke-blue-500 fill-none"
              strokeWidth="3.5"
              strokeDasharray={`${2 * Math.PI * 44}`}
              strokeDashoffset={2 * Math.PI * 44 * (1 - profile.xp / 11000)}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-2">
            <div className="w-full h-full rounded-full overflow-hidden border border-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.2)]">
              <img
                src={getEquippedSuitImage()}
                alt="Sentinel Profile"
                className="w-full h-full object-cover select-none"
              />
            </div>
          </div>
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-blue-500 border border-blue-400 font-mono text-[9px] font-black text-slate-950 px-2.5 py-0.5 rounded-full select-none shrink-0 shadow">
            LVL {profile.level}
          </div>
        </div>

        <div className="space-y-1">
          <span className="font-mono text-[8px] font-black text-blue-450 bg-blue-500/10 px-2.5 py-1 rounded-full uppercase tracking-widest border border-blue-500/20 inline-block">
            TACTICAL OPERATIVE
          </span>
          <h2 className="font-display text-xl font-extrabold italic text-slate-100 tracking-tight leading-none pt-1">
            {profile.displayName}
          </h2>
          <div className="flex flex-col items-center gap-1 font-sans text-xs text-slate-400">
            <p className="flex items-center gap-1">
              <span className="font-bold text-yellow-501">{getRankGroup()}</span>
            </p>
            <span className="font-mono text-[10px] text-blue-400">
              XP: {profile.xp.toLocaleString()} / 11,000
            </span>
          </div>
        </div>
      </section>

      {/* Hero Statistics Grid */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="glass-card p-3 rounded-xl flex flex-col items-center justify-center text-center space-y-1 border border-slate-800 bg-slate-900/40">
          <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">Completed</span>
          <span className="font-mono text-xl font-bold text-blue-400">{profile.habitsCompleted}</span>
        </div>
        <div className="glass-card p-3 rounded-xl flex flex-col items-center justify-center text-center space-y-1 border border-slate-800 bg-slate-900/40">
          <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">Active Streak</span>
          <span className="font-mono text-xl font-bold text-orange-400">{profile.streak} Days</span>
        </div>
        <div className="glass-card p-3 rounded-xl flex flex-col items-center justify-center text-center space-y-1 border border-slate-800 bg-slate-900/40">
          <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">Deep Study</span>
          <span className="font-mono text-xl font-bold text-cyan-400">{profile.studyHours}h</span>
        </div>
        <div className="glass-card p-3 rounded-xl flex flex-col items-center justify-center text-center space-y-1 border border-slate-800 bg-slate-900/40">
          <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">Focus Score</span>
          <span className="font-mono text-xl font-bold text-purple-400">{profile.focusScore}%</span>
        </div>
      </section>

      {/* Hero Journey Timeline */}
      <section className="space-y-3">
        <h3 className="font-display text-xs font-bold tracking-widest text-slate-300 uppercase flex items-center gap-2">
          <span className="w-1.5 h-4 bg-orange-500 rounded-full inline-block" />
          Hero Journey
        </h3>

        <div className="glass-card p-4 rounded-xl border border-slate-800/80 bg-slate-950/20 relative space-y-4">
          <div className="absolute left-6 top-8 bottom-8 w-[1.5px] bg-slate-800" />

          {/* Recruit */}
          <div className="flex items-start gap-4 h-12">
            <div className={`w-5 h-5 rounded-full border flex items-center justify-center z-15 text-[8px] mt-0.5 shrink-0 select-none ${
              profile.level >= 1
                ? "bg-blue-600 border-blue-400 text-white"
                : "border-slate-800 bg-slate-900"
            }`}>
              {profile.level >= 1 ? "✓" : ""}
            </div>
            <div>
              <p className={`font-sans text-xs font-bold leading-none ${profile.level >= 1 ? "text-slate-100" : "text-slate-500"}`}>Recruit</p>
              <p className="font-mono text-[9px] text-slate-400 uppercase tracking-wider mt-1">Level 1 • Journey Begin</p>
            </div>
          </div>

          {/* Defender */}
          <div className="flex items-start gap-4 h-12">
            <div className={`w-5 h-5 rounded-full border flex items-center justify-center z-15 text-[8px] mt-0.5 shrink-0 select-none ${
              profile.level >= 15
                ? "bg-blue-600 border-blue-400 text-white"
                : "border-slate-800 bg-slate-900"
            }`}>
              {profile.level >= 15 ? "✓" : "L"}
            </div>
            <div>
              <p className={`font-sans text-xs font-bold leading-none ${profile.level >= 15 ? "text-slate-100" : "text-slate-500"}`}>Defender</p>
              <p className="font-mono text-[9px] text-slate-400 uppercase tracking-wider mt-1">Level 15 • Guardian Initiative</p>
            </div>
          </div>

          {/* Elite Guardian */}
          <div className="flex items-start gap-4">
            <div className={`w-5 h-5 rounded-full border flex items-center justify-center z-15 text-[8px] mt-0.5 shrink-0 select-none ${
              profile.level >= 42
                ? "bg-blue-600 border-blue-400 text-white animate-pulse"
                : "border-slate-800 bg-slate-900"
            }`}>
              {profile.level >= 42 ? "✓" : "L"}
            </div>
            <div>
              <p className={`font-sans text-xs font-bold leading-none ${profile.level >= 42 ? "text-slate-100" : "text-slate-500"}`}>Elite Guardian</p>
              <p className="font-mono text-[9px] text-slate-400 uppercase tracking-wider mt-1">Level 42 • Current Captain Rank</p>
            </div>
          </div>
        </div>
      </section>

      {/* Command Settings */}
      <section className="space-y-3">
        <h3 className="font-display text-xs font-bold tracking-widest text-slate-300 uppercase flex items-center gap-2">
          <span className="w-1.5 h-4 bg-blue-500 rounded-full inline-block" />
          Command Settings
        </h3>

        <div className="glass-card rounded-xl border border-slate-800 bg-slate-900/30 overflow-hidden divide-y divide-slate-800">
          {/* Notifications config */}
          <div className="p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="w-4 h-4 text-blue-400" />
              <span className="font-sans text-xs font-semibold text-slate-200">System Notifications</span>
            </div>
            <button
              onClick={() => {
                setNotifications(!notifications);
                showToast(`Notifications ${!notifications ? "enabled" : "disabled"}.`);
              }}
              className={`w-9 h-5 rounded-full relative transition-colors cursor-pointer ${
                notifications ? "bg-blue-600" : "bg-slate-950"
              }`}
            >
              <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${
                notifications ? "right-0.5" : "left-0.5"
              }`} />
            </button>
          </div>

          {/* Audio toggle */}
          <div className="p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Volume2 className="w-4 h-4 text-purple-400" />
              <span className="font-sans text-xs font-semibold text-slate-200">Alert Sounds</span>
            </div>
            <button
              onClick={() => {
                setSound(!sound);
                showToast(`Tactile audio feedback toggled.`);
              }}
              className={`w-9 h-5 rounded-full relative transition-colors cursor-pointer ${
                sound ? "bg-blue-600" : "bg-slate-950"
              }`}
            >
              <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${
                sound ? "right-0.5" : "left-0.5"
              }`} />
            </button>
          </div>

          {/* Darkmode actually toggling Document root */}
          <div className="p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {darkMode ? <Moon className="w-4 h-4 text-sky-400" /> : <Sun className="w-4 h-4 text-yellow-450" />}
              <span className="font-sans text-xs font-semibold text-slate-200">Interface Dark Mode</span>
            </div>
            <button
              onClick={handleToggleDarkMode}
              className={`w-9 h-5 rounded-full relative transition-colors cursor-pointer ${
                darkMode ? "bg-blue-600" : "bg-slate-950"
              }`}
            >
              <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${
                darkMode ? "right-0.5" : "left-0.5"
              }`} />
            </button>
          </div>
        </div>
      </section>

      {/* Account Integration & Cloud Sync */}
      <section className="space-y-3">
        <h3 className="font-display text-xs font-bold tracking-widest text-slate-300 uppercase flex items-center gap-2">
          <span className="w-1.5 h-4 bg-yellow-500 rounded-full inline-block" />
          Cloud Integration
        </h3>

        <div className="glass-card p-4 rounded-xl border border-slate-700 bg-slate-950/20 text-center space-y-4">
          {user ? (
            <div className="space-y-3">
              <div className="flex items-center justify-center gap-2 bg-emerald-500/10 border border-emerald-500/25 p-2 rounded-lg text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block shrink-0" />
                <span className="font-mono text-[9px] font-black uppercase tracking-wider">
                  CLOUD PROFILE ALIVE: {user.email}
                </span>
              </div>
              <button
                onClick={handleSignOut}
                className="w-full bg-slate-800 hover:bg-slate-700 hover:border-blue-500/30 font-mono text-[10px] font-bold text-slate-200 border border-slate-700 py-2.5 rounded-lg flex items-center justify-center gap-2 active:scale-95 duration-100 cursor-pointer transition-all"
              >
                <LogOut className="w-4 h-4" /> SECURE LOGOUT
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              <p className="text-[11px] text-slate-400">
                Connecting a Google profile locks your streaks, coins, and legendary suit purchases to the cloud so you never lose track.
              </p>
              <button
                onClick={signInWithGoogle}
                className="w-full bg-blue-600 hover:bg-blue-500 font-mono text-[10px] font-bold text-white border border-blue-500 py-2.5 rounded-lg flex items-center justify-center gap-2 active:scale-95 duration-100 cursor-pointer transition-all shadow-lg"
              >
                <LogIn className="w-4 h-4" /> SECURE GOOGLE SIGN-IN
              </button>
            </div>
          )}

          <button
            onClick={resetToRecruitState}
            className="w-full bg-slate-950 hover:bg-red-950/20 font-mono text-[10px] font-bold text-slate-400 hover:text-red-400 border border-slate-800 hover:border-red-950 py-2 rounded-lg flex items-center justify-center gap-2 active:scale-95 duration-100 cursor-pointer transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" /> RESET STATS BACK GO TO ENLIST RECRUIT
          </button>
        </div>
      </section>
    </motion.div>
  );
}
