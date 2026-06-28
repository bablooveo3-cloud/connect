import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Platform,
  Alert,
  TextInput,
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

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 24);
  const botPad = insets.bottom + (Platform.OS === "web" ? 34 : 32);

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
    if (!age) {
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
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.inner, { paddingTop: topPad, paddingBottom: botPad }]}>
        <View style={styles.progressRow}>
          {Array.from({ length: TOTAL }).map((_, i) => (
            <View key={i} style={[styles.progressDot, { backgroundColor: i < STEP ? colors.primary : colors.border }]} />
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
              style={[styles.dateInput, { backgroundColor: colors.input, color: colors.foreground, borderColor: colors.border }]}
              placeholder="MM"
              placeholderTextColor={colors.mutedForeground}
              value={month}
              onChangeText={(v) => setMonth(v.replace(/\D/g, "").slice(0, 2))}
              keyboardType="numeric"
              maxLength={2}
            />
          </View>
          <View style={styles.dateField}>
            <Text style={[styles.fieldLabel, { color: colors.mutedForeground }]}>Day</Text>
            <TextInput
              style={[styles.dateInput, { backgroundColor: colors.input, color: colors.foreground, borderColor: colors.border }]}
              placeholder="DD"
              placeholderTextColor={colors.mutedForeground}
              value={day}
              onChangeText={(v) => setDay(v.replace(/\D/g, "").slice(0, 2))}
              keyboardType="numeric"
              maxLength={2}
            />
          </View>
          <View style={[styles.dateField, { flex: 2 }]}>
            <Text style={[styles.fieldLabel, { color: colors.mutedForeground }]}>Year</Text>
            <TextInput
              style={[styles.dateInput, { backgroundColor: colors.input, color: colors.foreground, borderColor: colors.border }]}
              placeholder="YYYY"
              placeholderTextColor={colors.mutedForeground}
              value={year}
              onChangeText={(v) => setYear(v.replace(/\D/g, "").slice(0, 4))}
              keyboardType="numeric"
              maxLength={4}
            />
          </View>
        </View>

        {age !== null && age >= 18 && (
          <Text style={[styles.ageHint, { color: colors.primary }]}>Age: {age}</Text>
        )}
        {age !== null && age < 18 && (
          <Text style={[styles.ageHint, { color: colors.destructive }]}>Must be 18 or older</Text>
        )}

        <View style={styles.spacer} />

        <Pressable
          style={[styles.nextBtn, { backgroundColor: colors.primary }, !isValid && styles.disabled]}
          onPress={handleNext}
          disabled={!isValid}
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
  inner: { flex: 1, paddingHorizontal: 24 },
  progressRow: { flexDirection: "row", gap: 6, marginBottom: 24 },
  progressDot: { flex: 1, height: 3, borderRadius: 2 },
  backBtn: { marginBottom: 24, alignSelf: "flex-start", padding: 4 },
  title: { fontSize: 28, fontFamily: "Inter_700Bold", marginBottom: 8 },
  subtitle: { fontSize: 15, fontFamily: "Inter_400Regular", marginBottom: 28 },
  dateRow: { flexDirection: "row", gap: 12 },
  dateField: { flex: 1 },
  fieldLabel: { fontSize: 12, fontFamily: "Inter_500Medium", marginBottom: 6 },
  dateInput: {
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 18,
    fontFamily: "Inter_500Medium",
    textAlign: "center",
  },
  ageHint: { fontSize: 14, fontFamily: "Inter_500Medium", marginTop: 12 },
  spacer: { flex: 1 },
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
