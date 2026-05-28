/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useGame } from "../context/GameContext";
import { motion } from "motion/react";
import { TrendingUp, BarChart2, Shield, Calendar, Award, CheckCircle, Clock } from "lucide-react";

export default function StatsIntel() {
  const { profile, addXp } = useGame();
  const [extraSessions, setExtraSessions] = useState(0);

  // Compute total experience points across all levels
  const totalAccumulatedXp = (profile.level - 1) * 11000 + profile.xp;
  const milestonePercent = Math.min(100, Math.floor((profile.xp / 11000) * 100));

  const handleRegisterStretch = () => {
    setExtraSessions((prev) => prev + 1);
    addXp(100);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6 pb-24"
    >
      {/* Top Total Hud */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Total XP */}
        <div className="glass-card rounded-2xl p-4 flex flex-col items-center justify-center text-center border border-slate-750 bg-slate-800/30 relative overflow-hidden shadow-lg active:scale-95 transition-transform duration-150">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-cyan-400" />
          <span className="font-mono text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
            Total XP
          </span>
          <span className="font-display text-3xl font-extrabold text-white">
            {totalAccumulatedXp.toLocaleString()}
          </span>
          <div className="mt-2 flex items-center gap-1 text-cyan-400 font-mono text-[10px]">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+240 today</span>
          </div>
        </div>

        {/* Card 2: Productivity Grade */}
        <div className="glass-card rounded-2xl p-4 flex flex-col items-center justify-center text-center border border-slate-750 bg-slate-800/30 relative overflow-hidden shadow-lg active:scale-95 transition-transform duration-150">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-cyan-400" />
          <span className="font-mono text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
            Productivity
          </span>
          <span className="font-display text-3xl font-extrabold text-cyan-400">
            {profile.focusScore}%
          </span>
          <div className="w-[85%] bg-slate-950 h-1.5 rounded-full mt-2.5 overflow-hidden border border-slate-850 p-[1px]">
            <div
              className="bg-cyan-400 h-full rounded-full"
              style={{ width: `${profile.focusScore}%` }}
            />
          </div>
        </div>

        {/* Card 3: Days of Discipline */}
        <div className="glass-card rounded-2xl p-4 flex flex-col items-center justify-center text-center border border-slate-750 bg-slate-800/30 relative overflow-hidden shadow-lg active:scale-95 transition-transform duration-150">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-orange-400" />
          <span className="font-mono text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
            Active Streak
          </span>
          <span className="font-display text-3xl font-extrabold text-orange-400">
            {profile.streak}
          </span>
          <span className="font-mono text-[10px] font-bold text-orange-400 uppercase tracking-wider mt-1.5">
            Days of Discipline
          </span>
        </div>
      </section>

      {/* Posture Analytics Visual Graph */}
      <section className="glass-card rounded-3xl border border-slate-800 p-5 bg-slate-900/40 space-y-4">
        <div className="flex justify-between items-start">
          <div className="text-left">
            <h3 className="font-display text-sm font-bold text-slate-200">
              Posture Analytics
            </h3>
            <p className="font-sans text-[11px] text-slate-400">
              7-Day Alignment Correction Record
            </p>
          </div>
          <button
            onClick={handleRegisterStretch}
            className="bg-slate-950 px-2.5 py-1.5 rounded-xl border border-slate-750 active:scale-95 duration-100 flex items-center gap-1.5 cursor-pointer"
          >
            <CheckCircle className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-mono text-[10px] font-bold text-cyan-400">
              Stretches: {24 + extraSessions}/30
            </span>
          </button>
        </div>

        {/* Dynamic Bar visual representation */}
        <div className="h-32 w-full flex items-end justify-between gap-2.5 px-1 pt-4">
          <div className="w-full flex flex-col items-center gap-1.5">
            <div className="h-10 bg-cyan-500/10 border-t border-cyan-455 w-full rounded-sm" />
            <span className="font-mono text-[9px] text-slate-400">MON</span>
          </div>
          <div className="w-full flex flex-col items-center gap-1.5">
            <div className="h-14 bg-cyan-500/10 border-t border-cyan-455 w-full rounded-sm" />
            <span className="font-mono text-[9px] text-slate-400">TUE</span>
          </div>
          <div className="w-full flex flex-col items-center gap-1.5">
            <div className="h-12 bg-cyan-500/10 border-t border-cyan-455 w-full rounded-sm" />
            <span className="font-mono text-[9px] text-slate-400">WED</span>
          </div>
          <div className="w-full flex flex-col items-center gap-1.5">
            <div className="h-18 bg-cyan-500/10 border-t border-cyan-455 w-full rounded-sm" />
            <span className="font-mono text-[9px] text-slate-400">THU</span>
          </div>
          <div className="w-full flex flex-col items-center gap-1.5">
            <div className="h-16 bg-cyan-500/10 border-t border-cyan-455 w-full rounded-sm" />
            <span className="font-mono text-[9px] text-slate-400">FRI</span>
          </div>
          <div className="w-full flex flex-col items-center gap-1.5">
            <div className="h-24 bg-cyan-500/20 border-t-2 border-cyan-400 relative w-full rounded-sm shadow-[0_0_10px_rgba(34,211,238,0.15)]">
              <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-cyan-400 rounded-full" />
            </div>
            <span className="font-mono text-[9px] text-slate-300 font-bold">SAT</span>
          </div>
          <div className="w-full flex flex-col items-center gap-1.5">
            <div className="h-26 bg-cyan-500/20 border-t-2 border-cyan-400 relative w-full rounded-sm shadow-[0_0_10px_rgba(34,211,238,0.15)]">
              <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-cyan-400 rounded-full" />
            </div>
            <span className="font-mono text-[9px] text-slate-300 font-bold">SUN</span>
          </div>
        </div>
      </section>

      {/* Screen Time section */}
      <section className="glass-card rounded-[1.5rem] border border-slate-800 p-4 bg-slate-900/40">
        <h3 className="font-display text-sm font-bold text-slate-200 mb-3 text-left">
          Screen Time Analytics
        </h3>
        <div className="flex items-center justify-around gap-4">
          {/* Radial representation */}
          <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                className="stroke-slate-950 fill-none"
                strokeWidth="7"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                className="stroke-cyan-400 fill-none"
                strokeWidth="7"
                strokeDasharray={`${2 * Math.PI * 40}`}
                strokeDashoffset={`${2 * Math.PI * 40 * (1 - 0.75)}`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-display text-md font-extrabold text-slate-100">6.4</span>
              <span className="font-mono text-[7px] text-slate-400 tracking-wider">FOCUS HRS</span>
            </div>
          </div>

          {/* Sibling columns of weekly Screen time analysis */}
          <div className="flex-1 space-y-1">
            <div className="flex items-end justify-between gap-1.5 h-16 pb-1">
              <div className="w-1.5 bg-slate-950 h-[30%] rounded-full relative overflow-hidden">
                <div className="absolute bottom-0 w-full bg-cyan-400 h-full" />
              </div>
              <div className="w-1.5 bg-slate-950 h-[60%] rounded-full relative overflow-hidden">
                <div className="absolute bottom-0 w-full bg-cyan-400 h-full" />
              </div>
              <div className="w-1.5 bg-slate-950 h-[45%] rounded-full relative overflow-hidden">
                <div className="absolute bottom-0 w-full bg-cyan-400 h-full" />
              </div>
              <div className="w-1.5 bg-slate-950 h-[90%] rounded-full relative overflow-hidden">
                <div className="absolute bottom-0 w-full bg-orange-400 h-full" />
              </div>
              <div className="w-1.5 bg-slate-950 h-[70%] rounded-full relative overflow-hidden">
                <div className="absolute bottom-0 w-full bg-cyan-400 h-full" />
              </div>
            </div>
            <p className="font-mono text-[9px] text-slate-400 text-center uppercase tracking-wider">
              Avg: 4.2h / Day
            </p>
          </div>
        </div>
      </section>

      {/* Study Analytics Grid */}
      <section className="space-y-3">
        <h3 className="font-display text-sm font-bold tracking-widest text-slate-350 uppercase flex items-center gap-2 text-left">
          <span className="w-1.5 h-4 bg-cyan-400 rounded-full inline-block" />
          Study Analytics
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="glass-card rounded-[1.25rem] p-4 border-l-4 border-l-cyan-400 bg-slate-900/40 text-left">
            <span className="font-mono text-[9px] text-slate-400 uppercase tracking-widest">
              Study Hours
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="font-display text-2xl font-black text-slate-100">
                {profile.studyHours}h
              </span>
              <span className="text-cyan-400 font-mono text-[10px] font-bold">
                +12% LW
              </span>
            </div>
          </div>

          <div className="glass-card rounded-[1.25rem] p-4 border-l-4 border-l-orange-400 bg-slate-900/40 text-left">
            <span className="font-mono text-[9px] text-slate-400 uppercase tracking-widest">
              Pomodoro
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="font-display text-2xl font-black text-slate-100">
                {Math.floor(profile.studyHours * 2.4)}
              </span>
              <span className="text-orange-400 font-mono text-[10px] font-bold">
                Sessions
              </span>
            </div>
          </div>

          <div className="glass-card rounded-[1.25rem] p-4 border-l-4 border-l-cyan-400 bg-slate-900/40 text-left">
            <span className="font-mono text-[9px] text-slate-400 uppercase tracking-widest">
              Homework
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="font-display text-2xl font-black text-slate-100">
                {profile.studyHours > 0 ? "100%" : "0%"}
              </span>
              <span className="text-cyan-400 font-mono text-[10px] font-bold">
                {profile.studyHours > 0 ? "Done" : "Pending"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Achievement Progress */}
      <section className="glass-card rounded-[1.5rem] p-4 relative overflow-hidden border border-slate-800 bg-slate-950/20 text-left">
        <div className="absolute top-2 right-2 opacity-5">
          <Award className="w-16 h-16 text-cyan-400 stroke-2" />
        </div>

        <div className="space-y-3">
          <div>
            <h4 className="font-display text-xs text-orange-400 uppercase font-black tracking-widest">
              Current Rank Milestone
            </h4>
            <p className="font-sans text-sm font-extrabold text-slate-200">
              Intel Operative Grade {profile.level}
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-baseline font-mono text-[10px]">
              <span className="text-cyan-400 font-bold">{profile.xp.toLocaleString()} / 11,000 XP ({milestonePercent}%)</span>
              <span className="text-orange-400 font-bold">Level-Up Threshold</span>
            </div>
            <div className="h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-850 p-[1.5px]">
              <div 
                className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full" 
                style={{ width: `${milestonePercent}%` }}
              />
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
