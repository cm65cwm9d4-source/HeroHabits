import { UserProfile, ShopItem, GadgetItem, IdentityItem, VisualFxItem } from "./types";

export const DEFAULT_PROFILE: UserProfile = {
  userId: "guest",
  displayName: "Sentinel-01",
  avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDIn7cNNa5cmcXiIk9OelyU6dl5YYjJE7UCOAwku8t3cL5M3UGlG77rqS6_usrgHjpE1UciXGxY1PDm1RMHpXBWsPQuWX1sz2Wn8rztMHyYWFuC-LmnMn62wwV1bBZ0E9eIS4f2pxBbXRYFYqYq_8TirGCg7DOnlOUQqNqoS9NO0EStlLI9gYkc7kw_LjJ3hHAYl8ikDHI9lR0HEH_fxkk17R0n6XH4QEIPKwNtD9RNmoVEPG53TCIp3apb-WkHNFW1AqIWvR4dDg",
  level: 1,
  xp: 0,
  coins: 0,
  streak: 0,
  habitsCompleted: 0,
  studyHours: 0,
  focusScore: 0,
  equippedSuit: "training",
  ownedSuits: ["training"],
  ownedGadgets: [],
  ownedIdentityPacks: [],
  ownedVisualFx: [],
  postureProgress: 0,
  screenTimeProgress: 0,
  studyProgress: 0,
  bossHealthProcrastination: 100,
  bossHealthScrollMonster: 100,
  bossHealthSlouchBeast: 100,
  weeklyStreaksProgress: 0,
  weeklyXpProgress: 0,
};

export const EMPTY_NEW_PROFILE = (userId: string, email: string): UserProfile => ({
  userId,
  displayName: email ? email.split("@")[0].toUpperCase() : "HEC-RECRUIT",
  avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDIn7cNNa5cmcXiIk9OelyU6dl5YYjJE7UCOAwku8t3cL5M3UGlG77rqS6_usrgHjpE1UciXGxY1PDm1RMHpXBWsPQuWX1sz2Wn8rztMHyYWFuC-LmnMn62wwV1bBZ0E9eIS4f2pxBbXRYFYqYq_8TirGCg7DOnlOUQqNqoS9NO0EStlLI9gYkc7kw_LjJ3hHAYl8ikDHI9lR0HEH_fxkk17R0n6XH4QEIPKwNtD9RNmoVEPG53TCIp3apb-WkHNFW1AqIWvR4dDg",
  level: 1,
  xp: 0,
  coins: 0,
  streak: 0,
  habitsCompleted: 0,
  studyHours: 0,
  focusScore: 0,
  equippedSuit: "training",
  ownedSuits: ["training"],
  ownedGadgets: [],
  ownedIdentityPacks: [],
  ownedVisualFx: [],
  postureProgress: 0,
  screenTimeProgress: 0,
  studyProgress: 0,
  bossHealthProcrastination: 100,
  bossHealthScrollMonster: 100,
  bossHealthSlouchBeast: 100,
  weeklyStreaksProgress: 0,
  weeklyXpProgress: 0,
});

export const SHOP_SUITS: ShopItem[] = [
  {
    id: "training",
    name: "Training Suit",
    description: "Standard issue light-weight microfiber armor for recruits.",
    price: 2500,
    currency: "coins",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAaayj8HxLpj5j7PCDfNQxImOcyH4xYnIDdR-jQ27-JAlIycqQTUoynO1PGnNhoJY6Wx6ktlTZdHZQn4LRrtKMnl1hqbmlqhLtmhM9sikbltknJnOPLKJld8iZobDcO1j5AlIGWz1YsAgSac7FlBD3d72JYFg6CmYXjKzTh01lsqk278NKSEmCF2JMhbYRqO3WEnY-2GSl7XY7UrRIX5iP87i7zj11LiUZMynBp86HBEh-1e6egwspM7eD6MisdMkypi__bJdeQ9w",
    imageAlt: "A sleek black compression suit displayed in a cyber workshop.",
    rarity: "BASIC"
  },
  {
    id: "elite",
    name: "Elite Hero Armor",
    description: "Enhanced plating with built-in productivity sensors.",
    price: 8200,
    currency: "coins",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuC_fIm3l-exhQ9BJtRHGz8c570ma7RDHQIV3_IdTxTxGjmQxWQjXw8ojzBGuTIxBVljx7jtIvip_NeNC7K4eAhikHXQI5q0v_w7Bioub3mDE9ZSFdkT6iiafLYdODXYV7bzI7vm5i6CprjJTZKRjUNnTDgiZWXoIgYovDzU2Ys8XiFc2exFaImSAbecTTOrjOfOj-4PlgPLtCzS28EB5jGBbVYnMabjDQ_d6zyrth22fxjVjBEPDiUHx0aIivbN9o6cP7wdIf82FA",
    imageAlt: "A detailed navy superhero power armor with blue bioluminescent stripes.",
    rarity: "ELITE"
  },
  {
    id: "legendary",
    name: "Legendary Suit",
    description: "Unlocks specialized focus abilities and XP multipliers.",
    price: 15500,
    currency: "xp", // Required XP to purchase
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRkc4rnHeXyTX1tCDTxg9k9f_Pz_z52suLC8boSsUqq34UeVviHFIx1zhilPhTMiE_jssaWUJAP24LVb-uHXb4cCC8vlhRNWBl5iG2o7_ca9PAxa6LCSKUwT3FQUEfuyc4p_lwB6puBQYkEIMtIRuyk7yHg6Spi6KCiEcRiR33-POvJwZvxBDEz53dBAIa5GtqyzF5I1fKLRKpY9Qggy54_vzXBaeq7QqzhPoKflPDwWqNjAxx4fs01mGMlbM-XG5aAT5LQSpO8Q",
    imageAlt: "A heavy-armored chest plating with pristine titanium gold filaments.",
    rarity: "LEGENDARY"
  }
];

export const GADGETS: GadgetItem[] = [
  { id: "visor", name: "Focus Visor", category: "GADGET", iconName: "Eye", price: 1200 },
  { id: "watch", name: "Hero Watch", category: "GADGET", iconName: "Watch", price: 3500 },
  { id: "booster", name: "XP Booster", category: "CONSUMABLE", iconName: "Rocket", price: 500 },
  { id: "link", name: "Neural Link", category: "GADGET", iconName: "Brain", price: 4800 }
];

export const IDENTITY_PACKS: IdentityItem[] = [
  { id: "neon", name: "Neon Frame Pack", description: "A set of 5 reactive lighting frames.", price: 1500, iconName: "Scan" },
  { id: "legacy", name: "Legacy Badges", description: "Rare vintage achievement icons.", price: 2000, iconName: "Award" }
];

export const VISUAL_FX: VisualFxItem[] = [
  { id: "sparks", name: "Victory Sparks", description: "Particle effects for mission success.", price: 3000, iconName: "Sparkles" },
  { id: "trail", name: "Focus Trail", description: "HUD tail effect during focus sessions.", price: 4500, iconName: "Activity" }
];
