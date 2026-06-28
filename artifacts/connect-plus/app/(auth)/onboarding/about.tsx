import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import { useAuth } from "@/context/AuthContext";

const STEP = 7;
const TOTAL = 8;
const MAX = 500;

const PROMPTS = [
  "I'm happiest when...",
  "The way to win me over is...",
  "My most irrational fear is...",
  "I'm looking for someone who...",
];

export default function AboutStep() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { updateProfile } = useAuth();
  const [bio, setBio] = useState("");

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 24);
  const botPad = insets.bottom + (Platform.OS === "web" ? 34 : 24);

  async function handleNext() {
    await updateProfile({ bio });
    router.push("/(auth)/onboarding/location");
  }

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingTop: topPad }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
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

        <Text style={[styles.title, { color: colors.foreground }]}>About you</Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          Write a short bio. Be authentic — it makes all the difference.
        </Text>

        <TextInput
          style={[styles.textArea, { backgroundColor: colors.input, color: colors.foreground, borderColor: colors.border }]}
          placeholder="Tell people about yourself..."
          placeholderTextColor={colors.mutedForeground}
          value={bio}
          onChangeText={(t) => setBio(t.slice(0, MAX))}
          multiline
          numberOfLines={5}
          textAlignVertical="top"
        />

        <Text style={[styles.counter, { color: colors.mutedForeground }]}>{bio.length}/{MAX}</Text>

        {/* Prompt suggestions */}
        <Text style={[styles.promptsLabel, { color: colors.mutedForeground }]}>PROMPT IDEAS</Text>
        <View style={styles.prompts}>
          {PROMPTS.map((p) => (
            <Pressable
              key={p}
              style={[styles.promptChip, { borderColor: colors.border, backgroundColor: colors.card }]}
              onPress={() => setBio((prev) => (prev ? `${prev}\n\n${p} ` : `${p} `))}
            >
              <Ionicons name="add-circle-outline" size={14} color={colors.primary} />
              <Text style={[styles.promptText, { color: colors.foreground }]}>{p}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: botPad, borderTopColor: colors.border, backgroundColor: colors.background }]}>
        <Pressable
          style={[styles.nextBtn, { backgroundColor: colors.primary }]}
          onPress={handleNext}
        >
          <Text style={styles.nextBtnText}>{bio.trim() ? "Continue" : "Skip for now"}</Text>
          <Ionicons name="arrow-forward" size={18} color="#fff" />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingHorizontal: 24, paddingBottom: 16 },
  progressRow: { flexDirection: "row", gap: 6, marginBottom: 24 },
  progressDot: { flex: 1, height: 3, borderRadius: 2 },
  backBtn: { marginBottom: 24, alignSelf: "flex-start", padding: 4 },
  title: { fontSize: 28, fontFamily: "Inter_700Bold", marginBottom: 8 },
  subtitle: { fontSize: 15, fontFamily: "Inter_400Regular", marginBottom: 20 },
  textArea: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 16,
    fontSize: 16,
    fontFamily: "Inter_400Regular",
    minHeight: 130,
    lineHeight: 24,
  },
  counter: { fontSize: 12, fontFamily: "Inter_400Regular", textAlign: "right", marginTop: 8, marginBottom: 20 },
  promptsLabel: { fontSize: 11, fontFamily: "Inter_600SemiBold", letterSpacing: 0.7, marginBottom: 10 },
  prompts: { gap: 8 },
  promptChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  promptText: { fontSize: 14, fontFamily: "Inter_400Regular", flex: 1 },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 14,
    borderTopWidth: 1,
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
});
