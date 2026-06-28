import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Platform,
  Alert,
  ScrollView,
} from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import { useAuth } from "@/context/AuthContext";
import * as ImagePicker from "expo-image-picker";
import * as Haptics from "expo-haptics";

const STEP = 1;
const TOTAL = 8;

export default function PhotosStep() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { updateProfile } = useAuth();
  const [photos, setPhotos] = useState<string[]>([]);

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 24);
  const botPad = insets.bottom + (Platform.OS === "web" ? 34 : 24);

  async function pickPhoto(index: number) {
    // If slot already has photo, remove it
    if (photos[index]) {
      setPhotos((prev) => {
        const next = [...prev];
        next.splice(index, 1);
        return next;
      });
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      return;
    }

    if (photos.length >= 6) return;

    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permission needed",
        "Please allow access to your photo library to add photos.",
        [{ text: "OK" }]
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: "images",
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.85,
    });

    if (!result.canceled && result.assets[0]) {
      setPhotos((prev) => {
        const next = [...prev];
        next[index] = result.assets[0].uri;
        return next;
      });
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
  }

  async function handleNext() {
    if (photos.filter(Boolean).length < 1) {
      Alert.alert("Add at least 1 photo", "A photo helps people get to know you.");
      return;
    }
    await updateProfile({ photos: photos.filter(Boolean) });
    router.push("/(auth)/onboarding/name");
  }

  const slots = Array.from({ length: 6 });

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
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

        <Text style={[styles.title, { color: colors.foreground }]}>Add your photos</Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          Add at least 1 photo. Your main photo is shown first.
        </Text>

        {/* Photo grid */}
        <View style={styles.grid}>
          {slots.map((_, i) => {
            const hasPhoto = !!photos[i];
            return (
              <Pressable
                key={i}
                style={[
                  styles.photoSlot,
                  {
                    borderRadius: colors.radius,
                    borderColor: hasPhoto ? colors.primary : colors.border,
                    backgroundColor: colors.card,
                  },
                ]}
                onPress={() => pickPhoto(i)}
              >
                {hasPhoto ? (
                  <>
                    <Image
                      source={{ uri: photos[i] }}
                      style={StyleSheet.absoluteFill}
                      contentFit="cover"
                    />
                    {/* Remove overlay */}
                    <View style={styles.removeBtn}>
                      <Ionicons name="close" size={14} color="#fff" />
                    </View>
                    {i === 0 && (
                      <View style={styles.mainBadge}>
                        <Text style={styles.mainBadgeText}>Main</Text>
                      </View>
                    )}
                  </>
                ) : (
                  <View style={styles.emptySlot}>
                    <View style={[styles.addCircle, { backgroundColor: colors.primary + "15", borderColor: colors.primary + "30" }]}>
                      <Ionicons name="add" size={24} color={colors.primary} />
                    </View>
                    {i === 0 && (
                      <Text style={[styles.slotLabel, { color: colors.mutedForeground }]}>Main photo</Text>
                    )}
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>

        <Text style={[styles.hint, { color: colors.mutedForeground }]}>
          {photos.filter(Boolean).length}/6 photos · Tap a photo to remove it
        </Text>

        {/* Tips */}
        <View style={[styles.tips, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {[
            "Use clear, recent photos of yourself",
            "Show your face — profiles with face photos get 3x more matches",
            "Be yourself — authenticity matters most",
          ].map((tip) => (
            <View key={tip} style={styles.tipRow}>
              <Ionicons name="checkmark-circle" size={16} color={colors.primary} />
              <Text style={[styles.tipText, { color: colors.mutedForeground }]}>{tip}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Sticky footer button */}
      <View style={[styles.footer, { paddingBottom: botPad, borderTopColor: colors.border, backgroundColor: colors.background }]}>
        <Pressable
          style={[styles.nextBtn, { backgroundColor: colors.primary }]}
          onPress={handleNext}
        >
          <Text style={styles.nextBtnText}>
            {photos.filter(Boolean).length === 0 ? "Skip for now" : "Continue"}
          </Text>
          <Ionicons name="arrow-forward" size={18} color="#fff" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingHorizontal: 24, paddingBottom: 16 },
  progressRow: { flexDirection: "row", gap: 6, marginBottom: 28 },
  progressDot: { flex: 1, height: 3, borderRadius: 2 },
  title: { fontSize: 28, fontFamily: "Inter_700Bold", marginBottom: 8 },
  subtitle: { fontSize: 15, fontFamily: "Inter_400Regular", marginBottom: 24 },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  photoSlot: {
    width: "30.5%",
    aspectRatio: 3 / 4,
    borderWidth: 1.5,
    overflow: "hidden",
    position: "relative",
  },
  emptySlot: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  addCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  slotLabel: { fontSize: 11, fontFamily: "Inter_500Medium" },
  removeBtn: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "rgba(0,0,0,0.55)",
    alignItems: "center",
    justifyContent: "center",
  },
  mainBadge: {
    position: "absolute",
    bottom: 6,
    left: 6,
    backgroundColor: "rgba(0,0,0,0.55)",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  mainBadgeText: { fontSize: 11, fontFamily: "Inter_600SemiBold", color: "#fff" },
  hint: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 12, marginBottom: 20 },
  tips: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    gap: 10,
    marginBottom: 8,
  },
  tipRow: { flexDirection: "row", alignItems: "flex-start", gap: 8 },
  tipText: { flex: 1, fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 18 },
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
