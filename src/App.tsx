/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { GameProvider, useGame } from "./context/GameContext";
import AppShell from "./components/AppShell";
import HomeHUD from "./components/HomeHUD";
import StatsIntel from "./components/StatsIntel";
import MissionsHub from "./components/MissionsHub";
import ArmoryShop from "./components/ArmoryShop";
import HeroProfile from "./components/HeroProfile";

function TabRouter() {
  const { activeTab, loading } = useGame();

  if (loading) {
    return (
      <div className="h-[400px] flex flex-col items-center justify-center text-center">
        <div className="w-8 h-8 rounded-full border-2 border-blue-500/20 border-t-blue-500 animate-spin mb-4 shrink-0" />
        <p className="font-mono text-[10px] text-blue-400 tracking-widest uppercase">
          Initializing Command Link...
        </p>
      </div>
    );
  }

  switch (activeTab) {
    case "stats":
      return <StatsIntel />;
    case "missions":
      return <MissionsHub />;
    case "shop":
      return <ArmoryShop />;
    case "profile":
      return <HeroProfile />;
    default:
      return <HomeHUD />;
  }
}

export default function App() {
  return (
    <GameProvider>
      <AppShell>
        <TabRouter />
      </AppShell>
    </GameProvider>
  );
}

