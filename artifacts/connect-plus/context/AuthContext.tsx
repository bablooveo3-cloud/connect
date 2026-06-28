import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  photos: string[];
  age: number;
  gender: string;
  pronouns: string;
  goals: string[];
  interests: string[];
  bio: string;
  location: { latitude: number; longitude: number } | null;
  isVerified: boolean;
  isPremium: boolean;
  isOnline: boolean;
}

interface AuthContextType {
  user: UserProfile | null;
  isLoading: boolean;
  isOnboarded: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<UserProfile>) => Promise<void>;
  completeOnboarding: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isOnboarded, setIsOnboarded] = useState(false);

  useEffect(() => {
    loadUser();
  }, []);

  async function loadUser() {
    try {
      const [userData, onboardedData] = await Promise.all([
        AsyncStorage.getItem("user"),
        AsyncStorage.getItem("isOnboarded"),
      ]);
      if (userData) setUser(JSON.parse(userData));
      if (onboardedData === "true") setIsOnboarded(true);
    } catch {
      // ignore
    } finally {
      setIsLoading(false);
    }
  }

  async function login(email: string, _password: string) {
    const mockUser: UserProfile = {
      id: "me",
      name: "Alex",
      email,
      photos: ["placeholder_1"],
      age: 26,
      gender: "Non-binary",
      pronouns: "they/them",
      goals: ["Dating", "Friendship"],
      interests: ["Photography", "Travel", "Music", "Coffee"],
      bio: "Living authentically, one day at a time.",
      location: { latitude: 37.7749, longitude: -122.4194 },
      isVerified: true,
      isPremium: false,
      isOnline: true,
    };
    await AsyncStorage.setItem("user", JSON.stringify(mockUser));
    await AsyncStorage.setItem("isOnboarded", "true");
    setUser(mockUser);
    setIsOnboarded(true);
  }

  async function register(email: string, _password: string) {
    const newUser: UserProfile = {
      id: "me",
      name: "",
      email,
      photos: [],
      age: 0,
      gender: "",
      pronouns: "",
      goals: [],
      interests: [],
      bio: "",
      location: null,
      isVerified: false,
      isPremium: false,
      isOnline: true,
    };
    await AsyncStorage.setItem("user", JSON.stringify(newUser));
    setUser(newUser);
    setIsOnboarded(false);
  }

  async function logout() {
    await AsyncStorage.multiRemove(["user", "isOnboarded"]);
    setUser(null);
    setIsOnboarded(false);
  }

  async function updateProfile(data: Partial<UserProfile>) {
    if (!user) return;
    const updated = { ...user, ...data };
    await AsyncStorage.setItem("user", JSON.stringify(updated));
    setUser(updated);
  }

  async function completeOnboarding() {
    await AsyncStorage.setItem("isOnboarded", "true");
    setIsOnboarded(true);
  }

  return (
    <AuthContext.Provider
      value={{ user, isLoading, isOnboarded, login, register, logout, updateProfile, completeOnboarding }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
