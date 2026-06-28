import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Platform,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useColors } from "@/hooks/useColors";
import { useAuth } from "@/context/AuthContext";
import * as Haptics from "expo-haptics";

const STEP = 1;
const TOTAL = 8;

export default function PhotosStep() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { updateProfile } = useAuth();
  const [photos, setPhotos] = useState<string[]>([]);

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 24);
  const botPad = insets.bottom + (Platform.OS === "web" ? 34 : 32);

  function addPhoto() {
    if (photos.length >= 6) return;
    // Simulate photo addition with placeholder keys
    const keys = ["placeholder_1", "placeholder_2", "placeholder_3"];
    setPhotos((prev) => [...prev, keys[prev.length % 3]]);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }

  function removePhoto(idx: number) {
    setPhotos((prev) => prev.filter((_, i) => i !== idx));
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }

  async function handleNext() {
    if (photos.length < 1) {
      Alert.alert("Add at least 1 photo", "A photo helps people get to know you.");
      return;
    }
    await updateProfile({ photos });
    router.push("/(auth)/onboarding/name");
  }

  const slots = Array.from({ length: 6 });

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.inner, { paddingTop: topPad, paddingBottom: botPad }]}>
        {/* Progress */}
        <View style={styles.progressRow}>
          {Array.from({ length: TOTAL }).map((_, i) => (
            <View
              key={i}
              style={[
                styles.progressDot,
                { backgroundColor: i < STEP ? colors.primary : colors.border },
              ]}
            />
          ))}
        </View>

        <Text style={[styles.title, { color: colors.foreground }]}>Add your photos</Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          Add at least 2 photos so people can see you
        </Text>

        <View style={styles.grid}>
          {slots.map((_, i) => (
            <Pressable
              key={i}
              style={[
                styles.photoSlot,
                { borderRadius: colors.radius, borderColor: colors.border, backgroundColor: colors.card },
                photos[i] && styles.photoFilled,
              ]}
              onPress={() => (photos[i] ? removePhoto(i) : addPhoto())}
            >
              {photos[i] ? (
                <>
                  <LinearGradient
                    colors={["#7C3AED", "#D946EF"]}
                    style={StyleSheet.absoluteFill}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  />
                  <View style={styles.photoFillIndicator}>
                    <Ionicons name="person" size={28} color="rgba(255,255,255,0.8)" />
                  </View>
                  <View style={styles.removeBtn}>
                    <Ionicons name="close" size={14} color="#fff" />
                  </View>
                </>
              ) : (
                <>
                  <Ionicons name="add" size={28} color={colors.mutedForeground} />
                  {i === 0 && (
                    <Text style={[styles.mainLabel, { color: colors.mutedForeground }]}>Main</Text>
                  )}
                </>
              )}
            </Pressable>
          ))}
        </View>

        <View style={styles.spacer} />

        <Pressable
          style={[styles.nextBtn, { backgroundColor: colors.primary }]}
          onPress={handleNext}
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
  progressRow: { flexDirection: "row", gap: 6, marginBottom: 32 },
  progressDot: { flex: 1, height: 3, borderRadius: 2 },
  title: { fontSize: 28, fontFamily: "Inter_700Bold", marginBottom: 8 },
  subtitle: { fontSize: 15, fontFamily: "Inter_400Regular", marginBottom: 28 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  photoSlot: {
    width: "30%",
    aspectRatio: 3 / 4,
    borderWidth: 1.5,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    position: "relative",
  },
  photoFilled: { borderStyle: "solid", borderColor: "transparent" },
  photoFillIndicator: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
  },
  removeBtn: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
  },
  mainLabel: { fontSize: 11, fontFamily: "Inter_500Medium", marginTop: 4 },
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
});
