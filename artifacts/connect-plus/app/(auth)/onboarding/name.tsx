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

const STEP = 2;
const TOTAL = 8;

export default function NameStep() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { updateProfile } = useAuth();
  const [name, setName] = useState("");

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 24);
  const botPad = insets.bottom + (Platform.OS === "web" ? 34 : 24);

  async function handleNext() {
    if (!name.trim()) return;
    await updateProfile({ name: name.trim() });
    router.push("/(auth)/onboarding/birthday");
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

        <Text style={[styles.title, { color: colors.foreground }]}>What's your name?</Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          This is how you'll appear to others. You can use a nickname.
        </Text>

        <TextInput
          style={[styles.input, { backgroundColor: colors.input, color: colors.foreground, borderColor: colors.border }]}
          placeholder="Your name or nickname"
          placeholderTextColor={colors.mutedForeground}
          value={name}
          onChangeText={setName}
          autoFocus
          maxLength={30}
          returnKeyType="done"
          onSubmitEditing={handleNext}
        />

        <Text style={[styles.hint, { color: colors.mutedForeground }]}>
          {name.length}/30 characters
        </Text>

        <View style={styles.note}>
          <Ionicons name="information-circle-outline" size={16} color={colors.mutedForeground} />
          <Text style={[styles.noteText, { color: colors.mutedForeground }]}>
            Your name is public and shown to others on Connect+
          </Text>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: botPad, borderTopColor: colors.border, backgroundColor: colors.background }]}>
        <Pressable
          style={[styles.nextBtn, { backgroundColor: colors.primary }, !name.trim() && styles.disabled]}
          onPress={handleNext}
          disabled={!name.trim()}
        >
          <Text style={styles.nextBtnText}>Continue</Text>
          <Ionicons name="arrow-forward" size={18} color="#fff" />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingHorizontal: 24, paddingBottom: 16, flexGrow: 1 },
  progressRow: { flexDirection: "row", gap: 6, marginBottom: 24 },
  progressDot: { flex: 1, height: 3, borderRadius: 2 },
  backBtn: { marginBottom: 24, alignSelf: "flex-start", padding: 4 },
  title: { fontSize: 28, fontFamily: "Inter_700Bold", marginBottom: 8 },
  subtitle: { fontSize: 15, fontFamily: "Inter_400Regular", marginBottom: 28 },
  input: {
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 16,
    fontSize: 22,
    fontFamily: "Inter_500Medium",
  },
  hint: { fontSize: 12, fontFamily: "Inter_400Regular", textAlign: "right", marginTop: 8, marginBottom: 16 },
  note: { flexDirection: "row", alignItems: "flex-start", gap: 8 },
  noteText: { flex: 1, fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 18 },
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
  disabled: { opacity: 0.4 },
});
