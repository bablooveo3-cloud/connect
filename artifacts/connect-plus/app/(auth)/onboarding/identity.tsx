import React, { useState } from "react";
import { View, Text, StyleSheet, Pressable, Platform, ScrollView } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import { useAuth } from "@/context/AuthContext";
import * as Haptics from "expo-haptics";

const STEP = 4;
const TOTAL = 8;

const GENDERS = [
  "Gay Man", "Gay Woman / Lesbian", "Bisexual", "Trans Man", "Trans Woman",
  "Non-binary", "Genderfluid", "Queer", "Pansexual", "Intersex",
  "Asexual", "Two-Spirit", "Prefer not to say",
];

const PRONOUNS = ["he/him", "she/her", "they/them", "he/they", "she/they", "any", "prefer not to say"];

export default function IdentityStep() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { updateProfile } = useAuth();
  const [gender, setGender] = useState("");
  const [pronouns, setPronouns] = useState("");

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 24);
  const botPad = insets.bottom + (Platform.OS === "web" ? 34 : 32);

  async function handleNext() {
    if (!gender) return;
    await updateProfile({ gender, pronouns });
    router.push("/(auth)/onboarding/goals");
  }

  function select<T>(setter: (v: T) => void, value: T) {
    setter(value);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[styles.inner, { paddingTop: topPad, paddingBottom: botPad }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.progressRow}>
          {Array.from({ length: TOTAL }).map((_, i) => (
            <View key={i} style={[styles.progressDot, { backgroundColor: i < STEP ? colors.primary : colors.border }]} />
          ))}
        </View>

        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={colors.foreground} />
        </Pressable>

        <Text style={[styles.title, { color: colors.foreground }]}>Your identity</Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          This helps us show you to the right people
        </Text>

        <Text style={[styles.sectionLabel, { color: colors.foreground }]}>Gender Identity</Text>
        <View style={styles.chipGrid}>
          {GENDERS.map((g) => (
            <Pressable
              key={g}
              style={[
                styles.chip,
                { borderColor: colors.border, backgroundColor: colors.card },
                gender === g && { backgroundColor: colors.primary, borderColor: colors.primary },
              ]}
              onPress={() => select(setGender, g)}
            >
              <Text style={[styles.chipText, { color: gender === g ? "#fff" : colors.foreground }]}>{g}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={[styles.sectionLabel, { color: colors.foreground, marginTop: 24 }]}>Pronouns</Text>
        <View style={styles.chipGrid}>
          {PRONOUNS.map((p) => (
            <Pressable
              key={p}
              style={[
                styles.chip,
                { borderColor: colors.border, backgroundColor: colors.card },
                pronouns === p && { backgroundColor: colors.primary, borderColor: colors.primary },
              ]}
              onPress={() => select(setPronouns, p)}
            >
              <Text style={[styles.chipText, { color: pronouns === p ? "#fff" : colors.foreground }]}>{p}</Text>
            </Pressable>
          ))}
        </View>

        <Pressable
          style={[styles.nextBtn, { backgroundColor: colors.primary, marginTop: 32 }, !gender && styles.disabled]}
          onPress={handleNext}
          disabled={!gender}
        >
          <Text style={styles.nextBtnText}>Continue</Text>
          <Ionicons name="arrow-forward" size={18} color="#fff" />
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  inner: { paddingHorizontal: 24 },
  progressRow: { flexDirection: "row", gap: 6, marginBottom: 24 },
  progressDot: { flex: 1, height: 3, borderRadius: 2 },
  backBtn: { marginBottom: 24, alignSelf: "flex-start", padding: 4 },
  title: { fontSize: 28, fontFamily: "Inter_700Bold", marginBottom: 8 },
  subtitle: { fontSize: 15, fontFamily: "Inter_400Regular", marginBottom: 24 },
  sectionLabel: { fontSize: 16, fontFamily: "Inter_600SemiBold", marginBottom: 12 },
  chipGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  chip: {
    borderWidth: 1.5,
    borderRadius: 100,
    paddingHorizontal: 16,
    paddingVertical: 9,
  },
  chipText: { fontSize: 14, fontFamily: "Inter_500Medium" },
  nextBtn: {
    borderRadius: 14,
    paddingVertical: 17,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  nextBtnText: { fontSize: 16, fontFamily: "Inter_600SemiBold", color: "#fff" },
  disabled: { opacity: 0.4 },
});
