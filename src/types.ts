/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface UserProfile {
  userId: string;
  displayName: string;
  avatarUrl: string;
  level: number;
  xp: number;
  coins: number;
  streak: number;
  habitsCompleted: number;
  studyHours: number;
  focusScore: number;
  equippedSuit: string; // Suit ID
  ownedSuits: string[]; // List of owned Suit IDs
  ownedGadgets: string[]; // List of owned Gadget IDs
  ownedIdentityPacks: string[]; // List of owned Identity Pack IDs
  ownedVisualFx: string[]; // List of owned Visual FX IDs
  postureProgress: number; // e.g. 80
  screenTimeProgress: number; // e.g. 40
  studyProgress: number; // e.g. 90
  bossHealthProcrastination: number; // e.g. 45
  bossHealthScrollMonster: number; // e.g. 88
  bossHealthSlouchBeast: number; // e.g. 12
  weeklyStreaksProgress: number; // e.g. 5 (out of 7)
  weeklyXpProgress: number; // e.g. 1850 (out of 2500)
  createdAt?: string; // ISO string
  updatedAt?: string; // ISO string
}

export type ActiveTab = "home" | "stats" | "missions" | "shop" | "profile";

export interface ShopItem {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: "coins" | "xp";
  imageUrl: string;
  imageAlt: string;
  rarity: "BASIC" | "ELITE" | "LEGENDARY";
}

export interface GadgetItem {
  id: string;
  name: string;
  category: "GADGET" | "CONSUMABLE";
  iconName: string;
  price: number;
}

export interface IdentityItem {
  id: string;
  name: string;
  description: string;
  price: number;
  iconName: string;
}

export interface VisualFxItem {
  id: string;
  name: string;
  description: string;
  price: number;
  iconName: string;
}
