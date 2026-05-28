/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useGame } from "../context/GameContext";
import { motion } from "motion/react";
import { Shield, Flame, Target, Award, Quote, Zap, Lock, BookOpen } from "lucide-react";
import { SHOP_SUITS } from "../data";
import PostureScanAI from "./PostureScanAI";
import FocusStudyAI from "./FocusStudyAI";

export default function HomeHUD() {
  const { profile, updateMissionProgress, showToast } = useGame();
  const [isPostureScanOpen, setIsPostureScanOpen] = useState(false);
  const [isFocusSessionOpen, setIsFocusSessionOpen] = useState(false);

  // Determine current title based on profile level
  const getRankTitle = () => {
    if (profile.level >= 42) return "Academy Elite";
    if (profile.level >= 15) return "Command Vanguard";
    return "Rookie Hero";
  };

  const getRankGroup = () => {
    if (profile.level >= 42) return "Elite Guardian";
    if (profile.level >= 15) return "Tactical Specialist";
    return "Rookie Hero";
  };

  const getEquippedSuitImage = () => {
    const suit = SHOP_SUITS.find((s) => s.id === profile.equippedSuit);
    return suit ? suit.imageUrl : profile.avatarUrl;
  };

  // Safe percentage calculation
  const xpPercent = Math.min(100, Math.floor((profile.xp / 11000) * 100));

  const handleObjectiveEngage = (key: "posture" | "screenTime" | "study") => {
    // Increment progress by 10-25% dynamically
    const gain = Math.floor(Math.random() * 11) + 15; // 15% - 25%
    updateMissionProgress(key, gain);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6 pb-24"
    >
      {/* Banner / User Summary Panel */}
      <section className="glass-card rounded-[2rem] border border-slate-850 backdrop-blur-md p-5 bg-slate-900/60 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-3">
          <span className="font-mono text-[9px] uppercase tracking-wider text-slate-400 opacity-60">
            ID: HR-{profile.userId.substring(0, 6).toUpperCase()}
          </span>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full border-2 border-slate-700 overflow-hidden relative shadow-lg">
              <img
                src={getEquippedSuitImage()}
                alt="Tactical Avatar"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-left">
              <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold block">
                {getRankGroup()}
              </span>
              <h2 className="text-xl font-bold text-white tracking-tight mt-0.5">
                {getRankTitle()}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-slate-800/30 px-3 py-2 rounded-2xl border border-slate-800">
            <Flame className="w-4 h-4 text-orange-400 fill-orange-400/20 shrink-0" />
            <p className="font-sans text-xs text-slate-350">
              Weekly Discipline:{" "}
              <span className="font-extrabold text-orange-400">
                {profile.streak} Days
              </span>
            </p>
          </div>

          {/* XP Progress Bar */}
          <div className="space-y-1 text-left">
            <div className="flex justify-between items-baseline font-mono text-[10px]">
              <span className="text-slate-400 tracking-wider">EXPERIENCE POINTS</span>
              <span className="text-cyan-400 font-bold">
                {profile.xp.toLocaleString()} / 11,000 XP
              </span>
            </div>
            <div className="h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-850 p-0.5">
              <div
                style={{ width: `${xpPercent}%` }}
                className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Tactical Objectives */}
      <section className="space-y-4">
        <h3 className="font-display text-sm font-bold tracking-widest text-slate-350 uppercase flex items-center gap-2">
          <span className="w-1.5 h-4 bg-cyan-400 rounded-full inline-block" />
          Tactical Objectives
        </h3>

        <div className="space-y-5">
          {/* HEALTH CATEGORY GROUP */}
          <div className="space-y-3 border-l-2 border-emerald-500/25 pl-3.5">
            <span className="font-mono text-[9px] text-emerald-400 font-extrabold tracking-widest uppercase block">
              🛡️ Health Category
            </span>

            {/* Posture Card */}
            <div className="glass-card rounded-[1.5rem] border border-slate-800 p-4 bg-slate-900/40 relative flex items-center justify-between gap-4 card-glow">
              <div className="flex-1 space-y-1 text-left">
                <span className="font-mono text-[9px] font-bold text-cyan-400 tracking-wider">
                  AI CORE PROTOCOL: MOVEMENT
                </span>
                <h4 className="font-sans text-sm font-extrabold text-slate-200">
                  Spine Alignment Habit
                </h4>
                <p className="font-sans text-xs text-slate-400">
                  Maintain neutral typing alignment.
                </p>
                <button
                  onClick={() => setIsPostureScanOpen(true)}
                  className="mt-2 text-[10px] font-mono tracking-wider font-extrabold text-cyan-400 border border-cyan-500/20 bg-cyan-500/5 hover:bg-cyan-500/15 active:scale-95 shrink-none px-3 py-1.5 rounded-lg transition-all cursor-pointer block"
                >
                  START POSTURE SCAN AI
                </button>
              </div>

              {/* Circular Progress Display */}
              <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="32" cy="32" r="26" className="stroke-slate-950 fill-none" strokeWidth="3.5" />
                  <circle
                    cx="32"
                    cy="32"
                    r="26"
                    className="stroke-cyan-400 fill-none transition-all duration-500"
                    strokeWidth="3.5"
                    strokeDasharray={`${2 * Math.PI * 26}`}
                    strokeDashoffset={2 * Math.PI * 26 * (1 - profile.postureProgress / 100)}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute font-mono text-xs font-black text-slate-100">
                  {profile.postureProgress}%
                </span>
              </div>
            </div>

            {/* Screen Time Card */}
            <div className="glass-card rounded-[1.5rem] border border-slate-800 p-4 bg-slate-900/40 relative flex items-center justify-between gap-4 card-glow">
              <div className="flex-1 space-y-1 text-left">
                <span className="font-mono text-[9px] font-bold text-slate-400 tracking-wider">
                  CORE PROTOCOL: HARDWARE
                </span>
                <h4 className="font-sans text-sm font-extrabold text-slate-200">
                  Reduce Screentime
                </h4>
                <p className="font-sans text-xs text-slate-400">
                  Limit doomscrolling to 2 hours.
                </p>
                <button
                  onClick={() => handleObjectiveEngage("screenTime")}
                  className="mt-2 text-[10px] font-mono tracking-wider font-extrabold text-orange-450 border border-orange-500/20 bg-orange-500/5 hover:bg-orange-500/15 active:scale-95 shrink-none px-3 py-1.5 rounded-lg transition-all cursor-pointer block"
                >
                  ENGAGE PROTOCOL
                </button>
              </div>

              {/* Circular Progress Display */}
              <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="32" cy="32" r="26" className="stroke-slate-950 fill-none" strokeWidth="3.5" />
                  <circle
                    cx="32"
                    cy="32"
                    r="26"
                    className="stroke-orange-400 fill-none transition-all duration-500"
                    strokeWidth="3.5"
                    strokeDasharray={`${2 * Math.PI * 26}`}
                    strokeDashoffset={2 * Math.PI * 26 * (1 - profile.screenTimeProgress / 100)}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute font-mono text-xs font-black text-slate-100">
                  {profile.screenTimeProgress}%
                </span>
              </div>
            </div>
          </div>

          {/* SCHOOL CATEGORY GROUP */}
          <div className="space-y-3 border-l-2 border-cyan-500/25 pl-3.5 pt-2">
            <span className="font-mono text-[9px] text-cyan-400 font-extrabold tracking-widest uppercase block">
              🎓 School Category
            </span>

            {/* Study Habits - Focus Session Card */}
            <div className="glass-card rounded-[1.5rem] border border-slate-805 p-4 bg-slate-900/40 relative flex items-center justify-between gap-4 card-glow">
              <div className="flex-1 space-y-1 text-left">
                <span className="font-mono text-[9px] font-bold text-slate-400 tracking-wider">
                  AI CORE PROTOCOL: MENTAL
                </span>
                <h4 className="font-sans text-sm font-extrabold text-slate-200">
                  Focus Session Card
                </h4>
                <p className="font-sans text-xs text-slate-400">
                  Execute Pomodoro active recall study blocs.
                </p>
                <button
                  onClick={() => setIsFocusSessionOpen(true)}
                  className="mt-2 text-[10px] font-mono tracking-wider font-extrabold text-cyan-455 border border-cyan-500/25 bg-cyan-500/5 hover:bg-cyan-500/15 active:scale-95 shrink-none px-3 py-1.5 rounded-lg transition-all shrink-0 cursor-pointer block"
                >
                  START FOCUS STUDY SESSION
                </button>
              </div>

              {/* Circular Progress Display */}
              <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="32" cy="32" r="26" className="stroke-slate-950 fill-none" strokeWidth="3.5" />
                  <circle
                    cx="32"
                    cy="32"
                    r="26"
                    className="stroke-cyan-400 fill-none transition-all duration-500"
                    strokeWidth="3.5"
                    strokeDasharray={`${2 * Math.PI * 26}`}
                    strokeDashoffset={2 * Math.PI * 26 * (1 - profile.studyProgress / 100)}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute font-mono text-xs font-black text-slate-100">
                  {profile.studyProgress}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Medals Of Honor Container */}
      <section className="space-y-3">
        <h3 className="font-display text-sm font-bold tracking-widest text-slate-350 uppercase flex items-center gap-2">
          <span className="w-1.5 h-4 bg-orange-450 rounded-full inline-block" />
          Medals Of Honor
        </h3>

        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none snap-x snap-mandatory">
          {/* Medal 1 */}
          <div className="flex-shrink-0 w-28 bg-slate-800/30 border border-slate-800 rounded-2xl flex flex-col items-center justify-center p-3 text-center snap-start h-36">
            <div className="w-9 h-9 mb-2 bg-orange-500/20 text-orange-400 rounded-lg flex items-center justify-center font-bold">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
            </div>
            <p className="font-mono text-[9px] font-black uppercase text-slate-300 leading-tight">
              Early Riser Gold
            </p>
          </div>

          {/* Medal 2 */}
          <div className="flex-shrink-0 w-28 bg-slate-800/30 border border-slate-800 rounded-2xl flex flex-col items-center justify-center p-3 text-center snap-start h-36">
            <div className="w-9 h-9 mb-2 bg-cyan-500/20 text-cyan-400 rounded-lg flex items-center justify-center font-bold">
              <Award className="w-5 h-5 shrink-0" />
            </div>
            <p className="font-mono text-[9px] font-black uppercase text-slate-300 leading-tight">
              Consistency Master
            </p>
          </div>

          {/* Medal 3 */}
          <div className="flex-shrink-0 w-28 bg-slate-800/30 border border-slate-800 rounded-2xl flex flex-col items-center justify-center p-3 text-center snap-start h-36">
            <div className="w-9 h-9 mb-2 bg-cyan-500/20 text-cyan-400 rounded-lg flex items-center justify-center font-bold">
              <Zap className="w-5 h-5 shrink-0" />
            </div>
            <p className="font-mono text-[9px] font-black uppercase text-slate-300 leading-tight">
              Speed Demon
            </p>
          </div>

          {/* Locked Medal */}
          <div className="flex-shrink-0 w-28 bg-slate-850 border border-slate-800 rounded-2xl flex flex-col items-center justify-center p-3 text-center opacity-40 snap-start h-36">
            <div className="w-9 h-9 bg-slate-755 rounded-lg flex items-center justify-center text-slate-400 mb-2">
              <Lock className="w-4 h-4 shrink-0" />
            </div>
            <p className="font-mono text-[9px] font-black uppercase text-slate-500 leading-tight">
              Zen Archer
            </p>
          </div>
        </div>
      </section>

      {/* Motivational Quote Block */}
      <section className="glass-card rounded-[1.5rem] border border-slate-800 p-5 text-center select-none bg-slate-800/30 relative overflow-hidden">
        <div className="absolute top-2 left-6 opacity-10">
          <Quote className="w-12 h-12 text-cyan-500 shrink-0" />
        </div>
        <p className="font-display text-md italic font-extrabold text-slate-200 mt-2">
          "Greatness is a habit, not an act."
        </p>
        <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent mx-auto mt-3" />
      </section>

      {/* Absolute Overlays for active tracking */}
      {isPostureScanOpen && (
        <PostureScanAI onClose={() => setIsPostureScanOpen(false)} />
      )}
      {isFocusSessionOpen && (
        <FocusStudyAI onClose={() => setIsFocusSessionOpen(false)} />
      )}
    </motion.div>
  );
}

// Inline fallback since lucide misses checkcircle2 sometimes
function CheckCircle2(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
