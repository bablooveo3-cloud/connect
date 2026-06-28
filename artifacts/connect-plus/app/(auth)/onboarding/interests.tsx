import React, { useState } from "react";
import { View, Text, StyleSheet, Pressable, Platform, ScrollView } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import { useAuth } from "@/context/AuthContext";
import * as Haptics from "expo-haptics";

const STEP = 6;
const TOTAL = 8;

const INTERESTS = [
  "Travel", "Gym", "Movies", "Gaming", "Music", "Photography",
  "Food", "Pets", "Fashion", "Art", "Hiking", "Books", "Dancing",
  "Yoga", "Coffee", "Cooking", "Tech", "Cycling", "Swimming",
  "Meditation", "Writing", "Theatre", "Comedy", "Podcasts",
  "Activism", "Nature", "Wine", "Anime", "Sports",
];

export default function InterestsStep() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { updateProfile } = useAuth();
  const [selected, setSelected] = useState<string[]>([]);

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 24);
  const botPad = insets.bottom + (Platform.OS === "web" ? 34 : 32);

  function toggle(interest: string) {
    setSelected((prev) =>
      prev.includes(interest)
        ? prev.filter((x) => x !== interest)
        : prev.length < 10 ? [...prev, interest] : prev
    );
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }

  async function handleNext() {
    if (selected.length < 3) return;
    await updateProfile({ interests: selected });
    router.push("/(auth)/onboarding/about");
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

        <Text style={[styles.title, { color: colors.foreground }]}>Your interests</Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          Pick 3-10 interests that describe you
        </Text>

        <Text style={[styles.count, { color: colors.primary }]}>{selected.length}/10</Text>

        <View style={styles.chipGrid}>
          {INTERESTS.map((interest) => {
            const active = selected.includes(interest);
            return (
              <Pressable
                key={interest}
                style={[
                  styles.chip,
                  { borderColor: colors.border, backgroundColor: colors.card },
                  active && { backgroundColor: colors.primary, borderColor: colors.primary },
                ]}
                onPress={() => toggle(interest)}
              >
                <Text style={[styles.chipText, { color: active ? "#fff" : colors.foreground }]}>
                  {interest}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Pressable
          style={[styles.nextBtn, { backgroundColor: colors.primary, marginTop: 32 }, selected.length < 3 && styles.disabled]}
          onPress={handleNext}
          disabled={selected.length < 3}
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
  subtitle: { fontSize: 15, fontFamily: "Inter_400Regular", marginBottom: 8 },
  count: { fontSize: 14, fontFamily: "Inter_600SemiBold", marginBottom: 16 },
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
