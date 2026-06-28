import React, { useState } from "react";
import { View, Text, StyleSheet, Pressable, Platform, ScrollView } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import { useAuth } from "@/context/AuthContext";
import * as Haptics from "expo-haptics";

const STEP = 5;
const TOTAL = 8;

const GOALS = [
  { id: "Dating", icon: "heart-outline" as const, desc: "Looking for a relationship" },
  { id: "Friendship", icon: "people-outline" as const, desc: "Making new friends" },
  { id: "Chat", icon: "chatbubble-outline" as const, desc: "Casual conversation" },
  { id: "Networking", icon: "briefcase-outline" as const, desc: "Professional connections" },
  { id: "Casual", icon: "flame-outline" as const, desc: "Casual encounters" },
];

export default function GoalsStep() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { updateProfile } = useAuth();
  const [selected, setSelected] = useState<string[]>([]);

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 24);
  const botPad = insets.bottom + (Platform.OS === "web" ? 34 : 24);

  function toggle(id: string) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }

  async function handleNext() {
    if (!selected.length) return;
    await updateProfile({ goals: selected });
    router.push("/(auth)/onboarding/interests");
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Scrollable content */}
      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingTop: topPad }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Progress */}
        <View style={styles.progressRow}>
          {Array.from({ length: TOTAL }).map((_, i) => (
            <View
              key={i}
              style={[styles.progressDot, { backgroundColor: i < STEP ? colors.primary : colors.border }]}
            />
          ))}
        </View>

        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={colors.foreground} />
        </Pressable>

        <Text style={[styles.title, { color: colors.foreground }]}>What are you{"\n"}looking for?</Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          Select all that apply
        </Text>

        <View style={styles.list}>
          {GOALS.map((g) => {
            const active = selected.includes(g.id);
            return (
              <Pressable
                key={g.id}
                style={[
                  styles.goalItem,
                  { borderColor: colors.border, backgroundColor: colors.card },
                  active && { borderColor: colors.primary, backgroundColor: colors.primary + "10" },
                ]}
                onPress={() => toggle(g.id)}
              >
                <View
                  style={[
                    styles.iconWrap,
                    { backgroundColor: active ? colors.primary + "20" : colors.secondary },
                  ]}
                >
                  <Ionicons
                    name={g.icon}
                    size={22}
                    color={active ? colors.primary : colors.mutedForeground}
                  />
                </View>
                <View style={styles.goalText}>
                  <Text style={[styles.goalTitle, { color: colors.foreground }]}>{g.id}</Text>
                  <Text style={[styles.goalDesc, { color: colors.mutedForeground }]}>{g.desc}</Text>
                </View>
                <View
                  style={[
                    styles.checkCircle,
                    {
                      borderColor: active ? colors.primary : colors.border,
                      backgroundColor: active ? colors.primary : "transparent",
                    },
                  ]}
                >
                  {active && <Ionicons name="checkmark" size={14} color="#fff" />}
                </View>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      {/* Sticky footer — always visible */}
      <View
        style={[
          styles.footer,
          {
            paddingBottom: botPad,
            borderTopColor: colors.border,
            backgroundColor: colors.background,
          },
        ]}
      >
        {selected.length > 0 && (
          <Text style={[styles.selectionCount, { color: colors.mutedForeground }]}>
            {selected.length} selected: {selected.join(", ")}
          </Text>
        )}
        <Pressable
          style={[
            styles.nextBtn,
            { backgroundColor: colors.primary },
            !selected.length && styles.disabled,
          ]}
          onPress={handleNext}
          disabled={!selected.length}
        >
          <Text style={styles.nextBtnText}>Continue</Text>
          <Ionicons name="arrow-forward" size={18} color="#fff" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingHorizontal: 24, paddingBottom: 16 },
  progressRow: { flexDirection: "row", gap: 6, marginBottom: 24 },
  progressDot: { flex: 1, height: 3, borderRadius: 2 },
  backBtn: { marginBottom: 20, alignSelf: "flex-start", padding: 4 },
  title: { fontSize: 28, fontFamily: "Inter_700Bold", marginBottom: 8, lineHeight: 36 },
  subtitle: { fontSize: 15, fontFamily: "Inter_400Regular", marginBottom: 20 },
  list: { gap: 10 },
  goalItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1.5,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  goalText: { flex: 1 },
  goalTitle: { fontSize: 16, fontFamily: "Inter_600SemiBold" },
  goalDesc: { fontSize: 13, fontFamily: "Inter_400Regular", marginTop: 2 },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 14,
    borderTopWidth: 1,
    gap: 8,
  },
  selectionCount: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
  },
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
