/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { useGame } from "../context/GameContext";
import { motion } from "motion/react";
import { ShoppingBag, Eye, Watch, Rocket, Brain, Shield, BadgeCheck, Check, Sparkles } from "lucide-react";
import { SHOP_SUITS, GADGETS, IDENTITY_PACKS, VISUAL_FX } from "../data";

export default function ArmoryShop() {
  const {
    profile,
    buySuit,
    equipSuit,
    buyGadget,
    buyIdentityPack,
    buyVisualFx,
    showToast
  } = useGame();

  const handleSuitAction = async (suitId: string, cost: number, currency: "coins" | "xp") => {
    const isOwned = profile.ownedSuits.includes(suitId);
    if (isOwned) {
      equipSuit(suitId);
    } else {
      await buySuit(suitId, cost, currency);
    }
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "LEGENDARY":
        return "bg-yellow-550 border-yellow-500/30 text-yellow-105";
      case "ELITE":
        return "bg-blue-600/20 border-blue-500/30 text-blue-400";
      default:
        return "bg-slate-800/80 border-slate-700/60 text-slate-300";
    }
  };

  const getGadgetIcon = (iconName: string) => {
    switch (iconName) {
      case "Eye":
        return <Eye className="w-10 h-10 text-cyan-400/60" />;
      case "Watch":
        return <Watch className="w-10 h-10 text-cyan-400/60" />;
      case "Rocket":
        return <Rocket className="w-10 h-10 text-cyan-400/60" />;
      default:
        return <Brain className="w-10 h-10 text-cyan-400/60" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6 pb-24"
    >
      {/* Floating Sticky Currency HUD */}
      <section className="glass-card rounded-2xl border border-blue-500/15 p-3 bg-slate-900/80 flex items-center justify-between shadow-lg sticky top-0 z-40">
        <div className="flex gap-3 items-center">
          <div className="flex items-center bg-slate-950 px-2.5 py-1.5 rounded-full border border-slate-800 shadow-inner">
            <span className="text-[#FACC15] font-mono text-xs font-bold flex items-center gap-1">
              🪙 {profile.coins.toLocaleString()}
            </span>
          </div>
          <div className="flex items-center bg-slate-950 px-2.5 py-1.5 rounded-full border border-slate-800 shadow-inner">
            <span className="text-blue-400 font-mono text-xs font-bold flex items-center gap-1 animate-pulse">
              ⚡ {profile.xp.toLocaleString()} XP
            </span>
          </div>
        </div>
        <span className="font-mono text-[9px] font-bold text-slate-400">ARMORY_STATUS: ONLINE</span>
      </section>

      {/* Hero Suits Section */}
      <section className="space-y-4">
        <div>
          <span className="font-mono text-[9px] text-blue-400 font-bold uppercase tracking-widest block">
            Tactical Gear
          </span>
          <h2 className="font-display text-xl font-bold text-slate-150">Hero Suits</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SHOP_SUITS.map((suit) => {
            const isOwned = profile.ownedSuits.includes(suit.id);
            const isEquipped = profile.equippedSuit === suit.id;

            return (
              <div
                key={suit.id}
                className={`bg-slate-900/60 border ${
                  isEquipped ? "border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.15)]" : "border-slate-800"
                } rounded-2xl overflow-hidden flex flex-col`}
              >
                {/* Image panel */}
                <div className="h-40 relative overflow-hidden bg-slate-950 flex items-center justify-center">
                  <img
                    src={suit.imageUrl}
                    alt={suit.imageAlt}
                    className="w-full h-full object-cover select-none"
                  />
                  <div className={`absolute top-2 right-2 border px-2 py-0.5 rounded text-[8px] font-mono font-bold uppercase ${getRarityColor(suit.rarity)}`}>
                    {suit.rarity}
                  </div>
                </div>

                {/* Details */}
                <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-1 text-left">
                    <h3 className="font-display text-xs font-extrabold text-slate-100 uppercase tracking-wide">
                      {suit.name}
                    </h3>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      {suit.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                    <span className="text-xs font-mono font-bold text-yellow-501 flex items-center gap-1">
                      {suit.currency === "coins" ? "🪙" : "⚡"} {suit.price.toLocaleString()}
                    </span>
                    <button
                      onClick={() => handleSuitAction(suit.id, suit.price, suit.currency)}
                      className={`text-[9px] font-mono uppercase font-black px-2.5 py-1.5 rounded-lg transition-all active:scale-95 duration-100 flex items-center gap-1 cursor-pointer ${
                        isEquipped
                          ? "bg-slate-950 text-blue-400 border border-blue-500/30"
                          : isOwned
                          ? "bg-blue-600/20 text-blue-300 border border-blue-500/30 hover:bg-blue-600/30"
                          : "bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-500/10"
                      }`}
                    >
                      {isEquipped ? (
                        <>
                          <Check className="w-3 h-3 text-blue-400 shrink-0" /> EQUIPPED
                        </>
                      ) : isOwned ? (
                        "EQUIP"
                      ) : (
                        "ACQUIRE"
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Gadgets (Horizontal scroll) */}
      <section className="space-y-4">
        <div>
          <span className="font-mono text-[9px] text-blue-400 font-bold uppercase tracking-widest block">
            Auxiliary Tools
          </span>
          <h2 className="font-display text-xl font-bold text-slate-150">Gadgets</h2>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none snap-x snap-mandatory">
          {GADGETS.map((gadget) => {
            const isOwned = profile.ownedGadgets.includes(gadget.id);

            return (
              <div
                key={gadget.id}
                className="flex-shrink-0 w-36 bg-slate-900/60 border border-slate-800 p-3 rounded-2xl flex flex-col justify-between gap-3 snap-start relative"
              >
                <div className="aspect-square w-full rounded-xl bg-slate-950 flex items-center justify-center border border-slate-800">
                  {getGadgetIcon(gadget.iconName)}
                </div>

                <div className="text-left space-y-0.5">
                  <span className="font-mono text-[7px] text-blue-400 font-bold uppercase tracking-widest">
                    {gadget.category}
                  </span>
                  <h4 className="font-sans text-xs font-extrabold text-slate-200 truncate whitespace-nowrap">
                    {gadget.name}
                  </h4>
                </div>

                <div className="flex items-center justify-between gap-1 border-t border-slate-800 pt-2">
                  <span className="font-mono text-[10px] font-bold text-yellow-501">
                    🪙 {gadget.price}
                  </span>
                  <button
                    onClick={() => buyGadget(gadget.id, gadget.price)}
                    disabled={isOwned}
                    className={`rounded-lg p-1.5 focus:outline-none active:scale-95 duration-100 flex items-center justify-center cursor-pointer ${
                      isOwned
                        ? "bg-slate-950 text-slate-500 cursor-not-allowed border border-slate-800"
                        : "bg-slate-800 text-blue-400 border border-blue-500/20 hover:bg-slate-700/80"
                    }`}
                  >
                    {isOwned ? <Check className="w-3.5 h-3.5 shrink-0" /> : <span className="font-sans text-[8px] font-bold px-1 py-0.5 block shrink-0">BUY</span>}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Identity cosmetics & Visual Effects */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Identity Packs */}
        <div className="space-y-3">
          <h2 className="font-display text-md font-bold text-slate-200">Identity Packs</h2>
          <div className="space-y-2">
            {IDENTITY_PACKS.map((pack) => {
              const isOwned = profile.ownedIdentityPacks.includes(pack.id);

              return (
                <div
                  key={pack.id}
                  onClick={() => !isOwned && buyIdentityPack(pack.id, pack.price)}
                  className={`p-3 rounded-2xl border flex items-center gap-3 transition-all ${
                    isOwned
                      ? "bg-slate-950/65 border-slate-800/80 opacity-60"
                      : "bg-slate-900 border-slate-800 hover:translate-x-1 cursor-pointer"
                  }`}
                >
                  <div className="w-10 h-10 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-center text-blue-400">
                    <ShoppingBag className="w-4 h-4" />
                  </div>
                  <div className="flex-1 text-left min-w-0">
                    <h4 className="font-sans text-xs font-extrabold text-slate-200 truncate">
                      {pack.name}
                    </h4>
                    <p className="text-[10px] text-slate-400 truncate">
                      {pack.description}
                    </p>
                  </div>
                  <div className="font-mono text-xs text-yellow-501 shrink-0">
                    {isOwned ? "OWNED" : `🪙 ${pack.price}`}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Visual FX */}
        <div className="space-y-3">
          <h2 className="font-display text-md font-bold text-slate-200">Visual FX</h2>
          <div className="space-y-2">
            {VISUAL_FX.map((fx) => {
              const isOwned = profile.ownedVisualFx.includes(fx.id);

              return (
                <div
                  key={fx.id}
                  onClick={() => !isOwned && buyVisualFx(fx.id, fx.price)}
                  className={`p-3 rounded-2xl border flex items-center gap-3 transition-all ${
                    isOwned
                      ? "bg-slate-950/65 border-slate-800/80 opacity-60"
                      : "bg-slate-900 border-slate-800 hover:translate-x-1 cursor-pointer"
                  }`}
                >
                  <div className="w-10 h-10 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-center text-purple-400">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div className="flex-1 text-left min-w-0">
                    <h4 className="font-sans text-xs font-extrabold text-slate-200 truncate">
                      {fx.name}
                    </h4>
                    <p className="text-[10px] text-slate-400 truncate">
                      {fx.description}
                    </p>
                  </div>
                  <div className="font-mono text-xs text-yellow-501 shrink-0">
                    {isOwned ? "OWNED" : `🪙 ${fx.price}`}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
