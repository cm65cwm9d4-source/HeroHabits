/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useGame } from "../context/GameContext";
import { motion } from "motion/react";
import { Zap, ShieldCheck, Swords, Brain, ScreenShare, Sparkles, Award } from "lucide-react";
import PostureScanAI from "./PostureScanAI";
import FocusStudyAI from "./FocusStudyAI";

export default function MissionsHub() {
  const { profile, updateMissionProgress, engageBoss } = useGame();

  const [isPostureScanOpen, setIsPostureScanOpen] = useState(false);
  const [isFocusSessionOpen, setIsFocusSessionOpen] = useState(false);

  const handleInteractProtocol = (key: "posture" | "screenTime" | "study") => {
    // Increment by 15% progress on click
    updateMissionProgress(key, 15);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6 pb-28"
    >
      {/* Dashboard Header */}
      <section className="flex flex-col gap-1 text-left">
        <div className="flex items-center gap-1.5 text-cyan-400 font-mono">
          <Zap className="w-3.5 h-3.5 fill-cyan-500/20" />
          <span className="text-[10px] uppercase font-bold tracking-widest">
            System Status: Active
          </span>
        </div>
        <h2 className="font-display text-2xl font-black tracking-tight text-white uppercase">
          MISSIONS HUB
        </h2>
        <p className="text-slate-450 text-xs">
          Initialize daily protocols and neutralize active procrastination threats.
        </p>
      </section>

      {/* Daily Missions */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-display text-sm font-bold tracking-widest text-slate-100 uppercase flex items-center gap-2">
            <span className="w-1.5 h-4 bg-cyan-400 rounded-full inline-block" />
            Daily Missions
          </h3>
          <span className="font-mono text-[9px] text-cyan-400/60 uppercase">REFRESH IN 14H</span>
        </div>

        {/* HEALTH CATEGORY SECTION */}
        <div className="space-y-2 border-l-2 border-emerald-500/25 pl-3.5">
          <div className="flex items-center gap-1.5 mb-2.5">
            <span className="text-[10px] uppercase font-mono tracking-widest text-emerald-400 font-extrabold block">
              🛡️ HEALTH CATEGORY
            </span>
          </div>

          <div className="space-y-3">
            {/* Mission 1 (Posture) */}
            <div className="glass-card p-4 rounded-2xl border-l-[3px] border-l-cyan-400 border-y-slate-800 border-r-slate-800 bg-slate-800/20 flex flex-col gap-3 relative">
              <div className="flex justify-between items-start gap-3">
                <div className="space-y-1 text-left">
                  <span className="font-mono text-[8px] text-cyan-400 font-bold uppercase tracking-widest block">
                    AI Protocol: Physical
                  </span>
                  <h4 className="font-sans text-xs font-extrabold text-slate-200">
                    Fix posture during study
                  </h4>
                  <p className="font-mono text-[10px] text-slate-400 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-cyan-300 shrink-0" />
                    +50 XP & +25 Coins
                  </p>
                </div>

                {/* Circular Progress Display */}
                <div className="relative w-11 h-11 flex items-center justify-center shrink-0">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="22" cy="22" r="18" className="stroke-slate-950 fill-none" strokeWidth="2.5" />
                    <circle
                      cx="22"
                      cy="22"
                      r="18"
                      className="stroke-cyan-400 fill-none transition-all duration-300"
                      strokeWidth="2.5"
                      strokeDasharray={`${2 * Math.PI * 18}`}
                      strokeDashoffset={2 * Math.PI * 18 * (1 - profile.postureProgress / 100)}
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute font-mono text-[9px] font-bold text-slate-100">
                    {profile.postureProgress}%
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => setIsPostureScanOpen(true)}
                className="w-full font-mono text-[9px] font-black uppercase text-center bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 py-2.5 rounded-xl transition-all cursor-pointer active:scale-95 duration-100 block"
              >
                Launch Posture Scan AI
              </button>
            </div>

            {/* Mission 2 (Screen Time) */}
            <div
              onClick={() => handleInteractProtocol("screenTime")}
              className="glass-card p-3 rounded-2xl border-l-[3px] border-l-orange-400 border-y-slate-800 border-r-slate-800 bg-slate-800/30 hover:bg-slate-800/50 cursor-pointer flex justify-between items-center gap-3 transition-colors active:scale-[0.98]"
            >
              <div className="space-y-1 text-left">
                <span className="font-mono text-[8px] text-orange-400 font-bold uppercase tracking-widest block">
                  Protocol: Digital
                </span>
                <h4 className="font-sans text-xs font-extrabold text-slate-200">
                  Reduce screen time
                </h4>
                <p className="font-mono text-[10px] text-slate-400 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-cyan-300 shrink-0" />
                  +75 XP & +37 Coins
                </p>
              </div>

              {/* Circular Progress Display */}
              <div className="relative w-11 h-11 flex items-center justify-center shrink-0">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="22" cy="22" r="18" className="stroke-slate-950 fill-none" strokeWidth="2.5" />
                  <circle
                    cx="22"
                    cy="22"
                    r="18"
                    className="stroke-orange-400 fill-none transition-all duration-300"
                    strokeWidth="2.5"
                    strokeDasharray={`${2 * Math.PI * 18}`}
                    strokeDashoffset={2 * Math.PI * 18 * (1 - profile.screenTimeProgress / 100)}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute font-mono text-[9px] font-bold text-slate-100">
                  {profile.screenTimeProgress}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* SCHOOL CATEGORY SECTION */}
        <div className="space-y-2 border-l-2 border-cyan-500/25 pl-3.5 pt-2">
          <div className="flex items-center gap-1.5 mb-2.5">
            <span className="text-[10px] uppercase font-mono tracking-widest text-cyan-400 font-extrabold block">
              🎓 SCHOOL CATEGORY
            </span>
          </div>

          <div className="space-y-3">
            {/* Mission 3 (Study) - Focus Session Card */}
            <div className="glass-card p-4 rounded-2xl border-l-[3px] border-l-cyan-400 border-y-slate-800 border-r-slate-800 bg-slate-800/25 flex flex-col gap-3 relative">
              <div className="flex justify-between items-start gap-3">
                <div className="space-y-1 text-left">
                  <span className="font-mono text-[8px] text-cyan-400 font-bold uppercase tracking-widest block">
                    AI Protocol: Mental Focus
                  </span>
                  <h4 className="font-sans text-xs font-extrabold text-slate-200">
                    Complete study sessions
                  </h4>
                  <p className="font-mono text-[10px] text-slate-400 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-cyan-300 shrink-0" />
                    +120 XP & +60 Coins
                  </p>
                </div>

                {/* Circular Progress Display */}
                <div className="relative w-11 h-11 flex items-center justify-center shrink-0">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="22" cy="22" r="18" className="stroke-slate-950 fill-none" strokeWidth="2.5" />
                    <circle
                      cx="22"
                      cy="22"
                      r="18"
                      className="stroke-cyan-400 fill-none transition-all duration-300"
                      strokeWidth="2.5"
                      strokeDasharray={`${2 * Math.PI * 18}`}
                      strokeDashoffset={2 * Math.PI * 18 * (1 - profile.studyProgress / 100)}
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute font-mono text-[9px] font-bold text-slate-100">
                    {profile.studyProgress}%
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => setIsFocusSessionOpen(true)}
                className="w-full font-mono text-[9px] font-black uppercase text-center bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 py-2.5 rounded-xl transition-all cursor-pointer active:scale-95 duration-100 block animate-pulse"
              >
                Launch Focus Session Block
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Challenges */}
      <section className="space-y-3">
        <h3 className="font-display text-sm font-bold tracking-widest text-slate-100 uppercase flex items-center gap-2">
          <span className="w-1.5 h-4 bg-cyan-400 rounded-full inline-block" />
          Weekly Hero Challenges
        </h3>

        <div className="space-y-3">
          {/* Weekly 1 */}
          <div className="glass-card p-4 rounded-2xl border border-slate-800 bg-slate-800/20 space-y-3 text-left">
            <div className="flex justify-between items-start gap-4">
              <div>
                <h4 className="text-xs font-extrabold text-slate-100">Maintain streaks</h4>
                <p className="text-[11px] text-slate-400">Complete 7 daily missions in a row.</p>
              </div>
              <span className="text-[9px] font-mono font-bold text-cyan-400 border border-cyan-500/20 bg-cyan-500/10 px-2 py-1 rounded-xl">
                BONUS +500 XP
              </span>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between items-baseline font-mono text-[9px] text-cyan-400">
                <span>PROGRESS: {profile.weeklyStreaksProgress}/7 DAYS</span>
                <span>{Math.floor((profile.weeklyStreaksProgress / 7) * 100)}%</span>
              </div>
              <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-850">
                <div
                  className="h-full bg-cyan-400"
                  style={{ width: `${(profile.weeklyStreaksProgress / 7) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Weekly 2 */}
          <div className="glass-card p-4 rounded-2xl border border-slate-800 bg-slate-800/20 space-y-3 text-left">
            <div className="flex justify-between items-start gap-4">
              <div>
                <h4 className="text-xs font-extrabold text-slate-100">Earn bonus XP</h4>
                <p className="text-[11px] text-slate-400">Amass 2,500 total XP this week.</p>
              </div>
              <span className="text-[9px] font-mono font-bold text-orange-400 border border-orange-500/20 bg-orange-500/10 px-2 py-1 rounded-xl">
                REWARD: LOOT BOX
              </span>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between items-baseline font-mono text-[9px] text-orange-400">
                <span>PROGRESS: {Math.min(2500, profile.weeklyXpProgress)}/2,500</span>
                <span>{Math.min(100, Math.floor((profile.weeklyXpProgress / 2500) * 100))}%</span>
              </div>
              <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-850">
                <div
                  className="h-full bg-orange-400"
                  style={{ width: `${Math.min(100, (profile.weeklyXpProgress / 2500) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Boss Battle Challenges (Click to Strike!) */}
      <section className="space-y-3">
        <h3 className="font-display text-sm font-bold tracking-widest text-orange-400 uppercase flex items-center gap-2">
          <span className="w-1.5 h-4 bg-orange-500 rounded-full inline-block" />
          Boss Battle Challenges
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Boss 1: Dr Procrastination */}
          <div className="glass-card p-4 rounded-2xl border border-slate-800 bg-slate-800/20 relative flex flex-col gap-3 group overflow-hidden shadow-md text-left">
            <div className="absolute top-0 right-0 p-1 bg-orange-500/20 text-orange-400 text-[8px] font-mono font-bold px-2 py-1 uppercase tracking-wide rounded-bl-xl border-l border-b border-slate-850">
              THREAT: HIGH
            </div>

            <div className="mt-2 text-orange-400">
              <Brain className="w-8 h-8 shrink-0" />
            </div>

            <div>
              <h4 className="font-display text-xs font-bold uppercase tracking-tight text-slate-100">
                Dr. Procrastination
              </h4>
              <p className="text-[10px] text-slate-400 italic">Distracts command mind with quick rewards.</p>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between font-mono text-[9px] text-orange-400 font-bold">
                <span>BOSS HEALTH</span>
                <span>{profile.bossHealthProcrastination}%</span>
              </div>
              <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-850">
                <div
                  className="h-full bg-orange-400"
                  style={{ width: `${profile.bossHealthProcrastination}%` }}
                />
              </div>
            </div>

            <button
              onClick={() => engageBoss("Procrastination")}
              disabled={profile.bossHealthProcrastination === 0}
              className={`w-full ${
                profile.bossHealthProcrastination === 0
                  ? "bg-slate-800 text-slate-500"
                  : "bg-orange-600 hover:bg-orange-500 text-white shadow-lg active:scale-95 cursor-pointer"
              } py-2 rounded-xl font-mono text-[10px] font-bold tracking-wider flex items-center justify-center gap-1.5 transition-all`}
            >
              <Swords className="w-3.5 h-3.5" />
              {profile.bossHealthProcrastination === 0 ? "NEUTRALISED" : "ENGAGE & ATTACK"}
            </button>
          </div>

          {/* Boss 2: Screen Monster */}
          <div className="glass-card p-4 rounded-2xl border border-slate-800 bg-slate-800/20 relative flex flex-col gap-3 group overflow-hidden shadow-md text-left">
            <div className="absolute top-0 right-0 p-1 bg-orange-500/20 text-orange-400 text-[8px] font-mono font-bold px-2 py-1 uppercase tracking-wide rounded-bl-xl border-l border-b border-slate-850">
              THREAT: CRITICAL
            </div>

            <div className="mt-2 text-orange-400">
              <ScreenShare className="w-8 h-8 shrink-0" />
            </div>

            <div>
              <h4 className="font-display text-xs font-bold uppercase tracking-tight text-slate-100">
                The Scroll Monster
              </h4>
              <p className="text-[10px] text-slate-400 italic">Eats focus reserves via algorithms.</p>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between font-mono text-[9px] text-orange-400 font-bold">
                <span>BOSS HEALTH</span>
                <span>{profile.bossHealthScrollMonster}%</span>
              </div>
              <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-850">
                <div
                  className="h-full bg-orange-400"
                  style={{ width: `${profile.bossHealthScrollMonster}%` }}
                />
              </div>
            </div>

            <button
              onClick={() => engageBoss("ScrollMonster")}
              disabled={profile.bossHealthScrollMonster === 0}
              className={`w-full ${
                profile.bossHealthScrollMonster === 0
                  ? "bg-slate-800 text-slate-500"
                  : "bg-orange-600 hover:bg-orange-500 text-white shadow-lg active:scale-95 cursor-pointer"
              } py-2 rounded-xl font-mono text-[10px] font-bold tracking-wider flex items-center justify-center gap-1.5 transition-all`}
            >
              <Swords className="w-3.5 h-3.5" />
              {profile.bossHealthScrollMonster === 0 ? "NEUTRALISED" : "ENGAGE & ATTACK"}
            </button>
          </div>

          {/* Boss 3: Slouch Beast */}
          <div className="glass-card p-4 rounded-2xl border border-slate-800 bg-slate-800/20 relative flex flex-col gap-3 group overflow-hidden shadow-md text-left">
            <div className="absolute top-0 right-0 p-1 bg-cyan-500/20 text-cyan-400 text-[8px] font-mono font-bold px-2 py-1 uppercase tracking-wide rounded-bl-xl border-l border-b border-slate-850">
              THREAT: MODERATE
            </div>

            <div className="mt-2 text-cyan-400">
              <Swords className="w-8 h-8 shrink-0" />
            </div>

            <div>
              <h4 className="font-display text-xs font-bold uppercase tracking-tight text-slate-100">
                The Slouch Beast
              </h4>
              <p className="text-[10px] text-slate-405 italic">Disrupts ergonomic spinal alignments.</p>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between font-mono text-[9px] text-cyan-400 font-bold">
                <span>BOSS HEALTH</span>
                <span>{profile.bossHealthSlouchBeast}%</span>
              </div>
              <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-850">
                <div
                  className="h-full bg-cyan-400"
                  style={{ width: `${profile.bossHealthSlouchBeast}%` }}
                />
              </div>
            </div>

            <button
              onClick={() => engageBoss("SlouchBeast")}
              disabled={profile.bossHealthSlouchBeast === 0}
              className={`w-full ${
                profile.bossHealthSlouchBeast === 0
                  ? "bg-slate-800 text-slate-500"
                  : "bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg active:scale-95 cursor-pointer"
              } py-2 rounded-xl font-mono text-[10px] font-bold tracking-wider flex items-center justify-center gap-1.5 transition-all`}
            >
              <Swords className="w-3.5 h-3.5" />
              {profile.bossHealthSlouchBeast === 0 ? "NEUTRALISED" : "ENGAGE & ATTACK"}
            </button>
          </div>
        </div>
      </section>

      {/* Persistent HUD currency drawer */}
      <section className="glass-card rounded-[1.5rem] border border-slate-800 p-3.5 bg-slate-900/80 flex items-center justify-between gap-3 shadow-lg max-w-md mx-auto sticky bottom-22 z-35">
        <div className="flex gap-4 items-center">
          <div className="flex flex-col text-left">
            <span className="font-mono text-[8px] text-cyan-400 font-black">
              CURRENT XP
            </span>
            <span className="font-mono text-xs font-bold text-slate-200">
              {profile.weeklyXpProgress.toLocaleString()} XP
            </span>
          </div>

          <div className="w-px h-6 bg-slate-800" />

          <div className="flex flex-col text-left">
            <span className="font-mono text-[8px] text-orange-400 font-black">
              HERO COINS
            </span>
            <span className="font-mono text-xs font-bold text-orange-400">
              {profile.coins.toLocaleString()} CR
            </span>
          </div>
        </div>

        <span className="bg-cyan-400 text-slate-950 text-[9px] font-mono uppercase font-black px-2.5 py-1 rounded-full animate-pulse shrink-0">
          2 UNLOCKS READY
        </span>
      </section>

      {/* Absolute Overlays for active scanning */}
      {isPostureScanOpen && (
        <PostureScanAI onClose={() => setIsPostureScanOpen(false)} />
      )}
      {isFocusSessionOpen && (
        <FocusStudyAI onClose={() => setIsFocusSessionOpen(false)} />
      )}
    </motion.div>
  );
}
