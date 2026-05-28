/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { onAuthStateChanged, signInWithPopup, signOut as fbSignOut, User } from "firebase/auth";
import { doc, onSnapshot, setDoc, updateDoc, getDoc } from "firebase/firestore";
import { auth, db, googleProvider } from "../firebase";
import { UserProfile, ActiveTab } from "../types";
import { DEFAULT_PROFILE, EMPTY_NEW_PROFILE } from "../data";
import { OperationType, handleFirestoreError } from "../utils/firebaseErrors";

interface ToastState {
  message: string;
  visible: boolean;
  type: "success" | "info" | "warning";
}

interface GameContextProps {
  user: User | null;
  profile: UserProfile;
  loading: boolean;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  toast: ToastState;
  showToast: (message: string, type?: "success" | "info" | "warning") => void;
  hideToast: () => void;
  addXp: (amount: number) => Promise<void>;
  addCoins: (amount: number) => Promise<void>;
  engageBoss: (bossKey: "Procrastination" | "ScrollMonster" | "SlouchBeast") => Promise<void>;
  updateMissionProgress: (missionKey: "posture" | "screenTime" | "study", percentDelta: number) => Promise<void>;
  buySuit: (suitId: string, cost: number, currency: "coins" | "xp") => Promise<boolean>;
  equipSuit: (suitId: string) => Promise<void>;
  buyGadget: (gadgetId: string, cost: number) => Promise<boolean>;
  buyIdentityPack: (packId: string, cost: number) => Promise<boolean>;
  buyVisualFx: (fxId: string, cost: number) => Promise<boolean>;
  signInWithGoogle: () => Promise<void>;
  handleSignOut: () => Promise<void>;
  resetToRecruitState: () => Promise<void>;
}

const GameContext = createContext<GameContextProps | undefined>(undefined);

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return context;
};

export const GameProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile>({ ...DEFAULT_PROFILE });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<ActiveTab>("home");
  const [toast, setToast] = useState<ToastState>({ message: "", visible: false, type: "success" });

  const showToast = (message: string, type: "success" | "info" | "warning" = "success") => {
    setToast({ message, visible: true, type });
  };

  const hideToast = () => {
    setToast((prev) => ({ ...prev, visible: false }));
  };

  // Auto-hide toast after 3 seconds
  useEffect(() => {
    if (toast.visible) {
      const timer = setTimeout(() => {
        hideToast();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast.visible]);

  // Load guest profile from LocalStorage on initial load
  const loadGuestProfile = () => {
    const saved = localStorage.getItem("herohabits_guest_profile");
    if (saved) {
      try {
        setProfile(JSON.parse(saved));
      } catch (e) {
        setProfile({ ...DEFAULT_PROFILE });
      }
    } else {
      setProfile({ ...DEFAULT_PROFILE });
    }
    setLoading(false);
  };

  // Save guest profile helper
  const saveGuestProfile = (newProfile: UserProfile) => {
    localStorage.setItem("herohabits_guest_profile", JSON.stringify(newProfile));
    setProfile(newProfile);
  };

  // Auth observer
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        setLoading(true);
        // Sync with Firestore
        const userDocRef = doc(db, "users", currentUser.uid);
        
        // Listen in real-time
        const unsubDoc = onSnapshot(userDocRef, async (docSnap) => {
          if (docSnap.exists()) {
            setProfile(docSnap.data() as UserProfile);
            setLoading(false);
          } else {
            // First time logging in - seed a new profile in-memory only
            // Do NOT save to Firestore until the user interacts with the app
            const starterProfile = EMPTY_NEW_PROFILE(currentUser.uid, currentUser.email || "");
            setProfile(starterProfile);
            showToast("Welcome Rookie Hero! Your stats are initialized.", "info");
            setLoading(false);
          }
        }, (error) => {
          handleFirestoreError(error, OperationType.GET, `users/${currentUser.uid}`);
          setLoading(false);
        });

        return () => unsubDoc();
      } else {
        // Load Guest
        loadGuestProfile();
      }
    });

    return () => unsubscribe();
  }, []);

  // Update profile handler (persists to Firestore or LocalStorage)
  const saveProfileData = async (updated: Partial<UserProfile>) => {
    const nextProfile = { ...profile, ...updated, updatedAt: new Date().toISOString() };
    if (!nextProfile.createdAt) {
      nextProfile.createdAt = new Date().toISOString();
    }
    
    if (user) {
      const userDocRef = doc(db, "users", user.uid);
      try {
        // Use setDoc to create the document on first interaction or update it if it exists
        await setDoc(userDocRef, nextProfile);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
      }
    } else {
      saveGuestProfile(nextProfile);
    }
  };

  // Level Up logic helper
  const calculateXpAddition = (currentXp: number, currentLevel: number, amount: number) => {
    const threshold = 11000; // Flat 11K based on screen specs
    let newXp = currentXp + amount;
    let newLevel = currentLevel;
    let didLevelUp = false;

    while (newXp >= threshold) {
      newXp -= threshold;
      newLevel += 1;
      didLevelUp = true;
    }

    return { xp: newXp, level: newLevel, didLevelUp };
  };

  // Core functions
  const addXp = async (amount: number) => {
    const { xp: newXp, level: newLevel, didLevelUp } = calculateXpAddition(profile.xp, profile.level, amount);
    let extraCoins = 0;
    
    if (didLevelUp) {
      extraCoins = newLevel * 100;
      showToast(`LEVEL UP! Advanced to Rank Level ${newLevel}! +${extraCoins} Hero Coins!`, "success");
    } else {
      showToast(`+${amount} XP Gained!`, "info");
    }

    await saveProfileData({
      xp: newXp,
      level: newLevel,
      coins: profile.coins + extraCoins,
      weeklyXpProgress: profile.weeklyXpProgress + amount,
    });
  };

  const addCoins = async (amount: number) => {
    showToast(`+${amount} Coins collected into armory!`, "success");
    await saveProfileData({
      coins: profile.coins + amount
    });
  };

  const updateMissionProgress = async (missionKey: "posture" | "screenTime" | "study", percentDelta: number) => {
    let currentVal = 0;
    if (missionKey === "posture") currentVal = profile.postureProgress;
    else if (missionKey === "screenTime") currentVal = profile.screenTimeProgress;
    else if (missionKey === "study") currentVal = profile.studyProgress;

    let targetVal = Math.min(100, Math.max(0, currentVal + percentDelta));
    
    const updates: Partial<UserProfile> = {};
    if (missionKey === "posture") {
      updates.postureProgress = targetVal;
    } else if (missionKey === "screenTime") {
      updates.screenTimeProgress = targetVal;
    } else if (missionKey === "study") {
      updates.studyProgress = targetVal;
    }

    // Award bonus coins & XP if fully completed
    const completedNow = targetVal === 100 && currentVal < 100;
    if (completedNow) {
      const awardXp = missionKey === "study" ? 120 : missionKey === "screenTime" ? 75 : 50;
      const awardCoins = Math.floor(awardXp / 2);
      
      const { xp: nextXp, level: nextLevel, didLevelUp } = calculateXpAddition(
        profile.xp, 
        profile.level, 
        awardXp
      );
      
      updates.xp = nextXp;
      updates.level = nextLevel;
      updates.coins = profile.coins + awardCoins + (didLevelUp ? nextLevel * 100 : 0);
      updates.habitsCompleted = profile.habitsCompleted + 1;
      updates.weeklyStreaksProgress = Math.min(7, profile.weeklyStreaksProgress + 1);

      showToast(`PROTOCOL COMPLETE: ${missionKey.toUpperCase()} neutralised! +${awardXp} XP & +${awardCoins} Coins!`, "success");
    } else {
      showToast(`${missionKey.toUpperCase()} protocol advanced to ${targetVal}%`, "info");
    }

    await saveProfileData(updates);
  };

  const engageBoss = async (bossKey: "Procrastination" | "ScrollMonster" | "SlouchBeast") => {
    let currentHealth = 100;
    if (bossKey === "Procrastination") currentHealth = profile.bossHealthProcrastination;
    else if (bossKey === "ScrollMonster") currentHealth = profile.bossHealthScrollMonster;
    else if (bossKey === "SlouchBeast") currentHealth = profile.bossHealthSlouchBeast;

    if (currentHealth === 0) {
      showToast("Threat already completely neutralised! Outstanding work, operator.", "info");
      return;
    }

    // Direct click deals random critical damage (15 - 35 points per strike)
    const dmg = Math.floor(Math.random() * 21) + 15;
    const targetHealth = Math.max(0, currentHealth - dmg);

    const updates: Partial<UserProfile> = {};
    if (bossKey === "Procrastination") updates.bossHealthProcrastination = targetHealth;
    else if (bossKey === "ScrollMonster") updates.bossHealthScrollMonster = targetHealth;
    else if (bossKey === "SlouchBeast") updates.bossHealthSlouchBeast = targetHealth;

    if (targetHealth === 0) {
      // Slacked Boss Defeated!
      const bossBonusCoins = bossKey === "ScrollMonster" ? 1000 : bossKey === "Procrastination" ? 600 : 400;
      const bossBonusXp = bossKey === "ScrollMonster" ? 1500 : bossKey === "Procrastination" ? 1000 : 500;
      
      const { xp: nextXp, level: nextLevel, didLevelUp } = calculateXpAddition(
        profile.xp, 
        profile.level, 
        bossBonusXp
      );

      updates.xp = nextXp;
      updates.level = nextLevel;
      updates.coins = profile.coins + bossBonusCoins + (didLevelUp ? nextLevel * 100 : 0);
      
      showToast(`THREAT ULTRA-CLEARED: ${bossKey.toUpperCase()} eliminated! +${bossBonusXp} XP & +${bossBonusCoins} Coins awarded!`, "success");
    } else {
      showToast(`CRITICAL STRIKE! Dealt -${dmg}% damage to ${bossKey.toUpperCase()}`, "success");
    }

    await saveProfileData(updates);
  };

  const buySuit = async (suitId: string, cost: number, currency: "coins" | "xp"): Promise<boolean> => {
    // Check if owned
    if (profile.ownedSuits.includes(suitId)) {
      showToast("Suit armor is already owned! Drag matching gears in command panel.", "warning");
      return false;
    }

    if (currency === "coins" && profile.coins < cost) {
      showToast("Insufficient gold reserves! Complete more Daily Missions.", "warning");
      return false;
    }

    if (currency === "xp" && profile.xp < cost) {
      showToast("Unlock locked! Insufficient total training command XP.", "warning");
      return false;
    }

    const updates: Partial<UserProfile> = {
      ownedSuits: [...profile.ownedSuits, suitId]
    };

    if (currency === "coins") {
      updates.coins = profile.coins - cost;
    } else if (currency === "xp") {
      updates.xp = profile.xp - cost;
    }

    showToast(`SUCCESS: Unlocked matching gear! Transmitted file-access into command bay.`, "success");
    await saveProfileData(updates);
    return true;
  };

  const equipSuit = async (suitId: string) => {
    if (!profile.ownedSuits.includes(suitId)) {
      showToast("Deploy forbidden: Suit must be unlocked and bought first.", "warning");
      return;
    }

    showToast(`TACTICAL RE-ARM: Equipped ${suitId.toUpperCase()} power armor.`, "success");
    await saveProfileData({ equippedSuit: suitId });
  };

  const buyGadget = async (gadgetId: string, cost: number): Promise<boolean> => {
    if (profile.ownedGadgets.includes(gadgetId)) {
      showToast("Gadget model already active in auxiliary toolbelt.", "warning");
      return false;
    }

    if (profile.coins < cost) {
      showToast("Insufficient resources! Purchase request denied.", "warning");
      return false;
    }

    await saveProfileData({
      coins: profile.coins - cost,
      ownedGadgets: [...profile.ownedGadgets, gadgetId]
    });
    showToast(`SUCCESS: ${gadgetId.toUpperCase()} deployed to tool slot.`, "success");
    return true;
  };

  const buyIdentityPack = async (packId: string, cost: number): Promise<boolean> => {
    if (profile.ownedIdentityPacks.includes(packId)) {
      showToast("This profile identity set is already unlocked.", "warning");
      return false;
    }

    if (profile.coins < cost) {
      showToast("Insufficient resource crystals!", "warning");
      return false;
    }

    await saveProfileData({
      coins: profile.coins - cost,
      ownedIdentityPacks: [...profile.ownedIdentityPacks, packId]
    });
    showToast(`SUCCESS: ${packId.toUpperCase()} graphics package configured under bio.`, "success");
    return true;
  };

  const buyVisualFx = async (fxId: string, cost: number): Promise<boolean> => {
    if (profile.ownedVisualFx.includes(fxId)) {
      showToast("Visual element already active in interface.", "warning");
      return false;
    }

    if (profile.coins < cost) {
      showToast("Coin balance low! Clear more Procrastination bosses.", "warning");
      return false;
    }

    await saveProfileData({
      coins: profile.coins - cost,
      ownedVisualFx: [...profile.ownedVisualFx, fxId]
    });
    showToast(`SUCCESS: ${fxId.toUpperCase()} pixel core integrated.`, "success");
    return true;
  };

  const signInWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      showToast("Login Successful: Hero Profiles Synced in Orbit!", "success");
    } catch (error) {
      showToast("Authentication interrupted! Offline local database active.", "warning");
    }
  };

  const handleSignOut = async () => {
    try {
      await fbSignOut(auth);
      showToast("Logged out securely. Offline terminal activated.", "info");
      setProfile({ ...DEFAULT_PROFILE });
    } catch (e) {
      showToast("Signout failure, retry.", "warning");
    }
  };

  const resetToRecruitState = async () => {
    if (user) {
      const resetState = EMPTY_NEW_PROFILE(user.uid, user.email || "");
      const userDocRef = doc(db, "users", user.uid);
      try {
        await setDoc(userDocRef, {
          ...resetState,
          updatedAt: new Date().toISOString()
        });
        setProfile(resetState);
        showToast("Stats reset back to basic Recruit level.", "warning");
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}`);
      }
    } else {
      const resetState = EMPTY_NEW_PROFILE("guest", "OPERATIVE");
      saveGuestProfile(resetState);
      showToast("Guest profile stats reset. Fresh journey initiated.", "warning");
    }
  };

  return (
    <GameContext.Provider
      value={{
        user,
        profile,
        loading,
        activeTab,
        setActiveTab,
        toast,
        showToast,
        hideToast,
        addXp,
        addCoins,
        engageBoss,
        updateMissionProgress,
        buySuit,
        equipSuit,
        buyGadget,
        buyIdentityPack,
        buyVisualFx,
        signInWithGoogle,
        handleSignOut,
        resetToRecruitState,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};
