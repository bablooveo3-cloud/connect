import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Platform,
  Alert,
  TextInput,
  KeyboardAvoidingView,
  ScrollView,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import { useAuth } from "@/context/AuthContext";

const STEP = 3;
const TOTAL = 8;

export default function BirthdayStep() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { updateProfile } = useAuth();
  const [month, setMonth] = useState("");
  const [day, setDay] = useState("");
  const [year, setYear] = useState("");

  const dayRef = useRef<TextInput>(null);
  const yearRef = useRef<TextInput>(null);

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 24);
  const botPad = insets.bottom + (Platform.OS === "web" ? 34 : 24);

  function calculateAge() {
    const m = parseInt(month);
    const d = parseInt(day);
    const y = parseInt(year);
    if (!m || !d || !y || y < 1900 || y > new Date().getFullYear()) return null;
    const dob = new Date(y, m - 1, d);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const mDiff = today.getMonth() - dob.getMonth();
    if (mDiff < 0 || (mDiff === 0 && today.getDate() < dob.getDate())) age--;
    return age;
  }

  async function handleNext() {
    const age = calculateAge();
    if (age === null) {
      Alert.alert("Invalid date", "Please enter a valid date of birth.");
      return;
    }
    if (age < 18) {
      Alert.alert("Age requirement", "You must be 18 or older to use Connect+.");
      return;
    }
    await updateProfile({ age });
    router.push("/(auth)/onboarding/identity");
  }

  const age = calculateAge();
  const isValid = age !== null && age >= 18;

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

        <Text style={[styles.title, { color: colors.foreground }]}>When's your birthday?</Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          You must be 18 or older. Your age will be shown on your profile.
        </Text>

        <View style={styles.dateRow}>
          <View style={styles.dateField}>
            <Text style={[styles.fieldLabel, { color: colors.mutedForeground }]}>Month</Text>
            <TextInput
              style={[styles.dateInput, { backgroundColor: colors.input, color: colors.foreground, borderColor: isValid || !month ? colors.border : colors.destructive }]}
              placeholder="MM"
              placeholderTextColor={colors.mutedForeground}
              value={month}
              onChangeText={(v) => {
                const clean = v.replace(/\D/g, "").slice(0, 2);
                setMonth(clean);
                if (clean.length === 2) dayRef.current?.focus();
              }}
              keyboardType="numeric"
              maxLength={2}
              returnKeyType="next"
              onSubmitEditing={() => dayRef.current?.focus()}
            />
          </View>
          <View style={styles.dateField}>
            <Text style={[styles.fieldLabel, { color: colors.mutedForeground }]}>Day</Text>
            <TextInput
              ref={dayRef}
              style={[styles.dateInput, { backgroundColor: colors.input, color: colors.foreground, borderColor: colors.border }]}
              placeholder="DD"
              placeholderTextColor={colors.mutedForeground}
              value={day}
              onChangeText={(v) => {
                const clean = v.replace(/\D/g, "").slice(0, 2);
                setDay(clean);
                if (clean.length === 2) yearRef.current?.focus();
              }}
              keyboardType="numeric"
              maxLength={2}
              returnKeyType="next"
              onSubmitEditing={() => yearRef.current?.focus()}
            />
          </View>
          <View style={[styles.dateField, { flex: 2 }]}>
            <Text style={[styles.fieldLabel, { color: colors.mutedForeground }]}>Year</Text>
            <TextInput
              ref={yearRef}
              style={[styles.dateInput, { backgroundColor: colors.input, color: colors.foreground, borderColor: colors.border }]}
              placeholder="YYYY"
              placeholderTextColor={colors.mutedForeground}
              value={year}
              onChangeText={(v) => setYear(v.replace(/\D/g, "").slice(0, 4))}
              keyboardType="numeric"
              maxLength={4}
              returnKeyType="done"
              onSubmitEditing={handleNext}
            />
          </View>
        </View>

        {age !== null && age >= 18 && (
          <View style={[styles.agePill, { backgroundColor: colors.primary + "15", borderColor: colors.primary + "30" }]}>
            <Ionicons name="checkmark-circle" size={16} color={colors.primary} />
            <Text style={[styles.ageText, { color: colors.primary }]}>Age {age} — Welcome!</Text>
          </View>
        )}
        {age !== null && age < 18 && (
          <View style={[styles.agePill, { backgroundColor: colors.destructive + "12", borderColor: colors.destructive + "30" }]}>
            <Ionicons name="alert-circle" size={16} color={colors.destructive} />
            <Text style={[styles.ageText, { color: colors.destructive }]}>Must be 18 or older</Text>
          </View>
        )}

        <View style={[styles.privacyNote, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Ionicons name="lock-closed-outline" size={16} color={colors.mutedForeground} />
          <Text style={[styles.privacyText, { color: colors.mutedForeground }]}>
            Your full birthday is never shown publicly — only your age.
          </Text>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: botPad, borderTopColor: colors.border, backgroundColor: colors.background }]}>
        <Pressable
          style={[styles.nextBtn, { backgroundColor: colors.primary }, !isValid && styles.disabled]}
          onPress={handleNext}
          disabled={!isValid}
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
  scrollContent: { paddingHorizontal: 24, paddingBottom: 16 },
  progressRow: { flexDirection: "row", gap: 6, marginBottom: 24 },
  progressDot: { flex: 1, height: 3, borderRadius: 2 },
  backBtn: { marginBottom: 24, alignSelf: "flex-start", padding: 4 },
  title: { fontSize: 28, fontFamily: "Inter_700Bold", marginBottom: 8 },
  subtitle: { fontSize: 15, fontFamily: "Inter_400Regular", marginBottom: 28, lineHeight: 22 },
  dateRow: { flexDirection: "row", gap: 12, marginBottom: 16 },
  dateField: { flex: 1 },
  fieldLabel: { fontSize: 12, fontFamily: "Inter_600SemiBold", marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5 },
  dateInput: {
    borderWidth: 1.5,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 16,
    fontSize: 20,
    fontFamily: "Inter_600SemiBold",
    textAlign: "center",
  },
  agePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 16,
  },
  ageText: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  privacyNote: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
  },
  privacyText: { flex: 1, fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 18 },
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
