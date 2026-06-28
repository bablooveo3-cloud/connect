import React, { useState } from "react";
import { View, Text, StyleSheet, Pressable, Platform, ActivityIndicator } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useColors } from "@/hooks/useColors";
import { useAuth } from "@/context/AuthContext";
import * as Haptics from "expo-haptics";

const STEP = 8;
const TOTAL = 8;

export default function LocationStep() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { updateProfile, completeOnboarding } = useAuth();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "granted" | "denied">("idle");

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 24);
  const botPad = insets.bottom + (Platform.OS === "web" ? 34 : 32);

  async function requestLocation() {
    setLoading(true);
    try {
      if (Platform.OS !== "web") {
        const Location = await import("expo-location");
        const { status: s } = await Location.requestForegroundPermissionsAsync();
        if (s === "granted") {
          const loc = await Location.getCurrentPositionAsync({});
          await updateProfile({
            location: { latitude: loc.coords.latitude, longitude: loc.coords.longitude },
          });
          setStatus("granted");
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        } else {
          setStatus("denied");
        }
      } else {
        // Web geolocation
        navigator.geolocation?.getCurrentPosition(
          async (pos) => {
            await updateProfile({
              location: { latitude: pos.coords.latitude, longitude: pos.coords.longitude },
            });
            setStatus("granted");
          },
          () => setStatus("denied"),
        );
      }
    } catch {
      setStatus("denied");
    } finally {
      setLoading(false);
    }
  }

  async function handleFinish() {
    await completeOnboarding();
    router.replace("/(tabs)");
  }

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

        <View style={styles.iconContainer}>
          <LinearGradient
            colors={["#7C3AED", "#D946EF"]}
            style={styles.iconCircle}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Ionicons name="location" size={40} color="#fff" />
          </LinearGradient>
        </View>

        <Text style={[styles.title, { color: colors.foreground }]}>Enable location</Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          Connect+ shows you people nearby. We never share your exact location — only approximate distance.
        </Text>

        {status === "granted" && (
          <View style={[styles.statusBanner, { backgroundColor: "#22C55E18", borderColor: "#22C55E40" }]}>
            <Ionicons name="checkmark-circle" size={18} color="#22C55E" />
            <Text style={[styles.statusText, { color: "#22C55E" }]}>Location enabled</Text>
          </View>
        )}

        {status === "denied" && (
          <View style={[styles.statusBanner, { backgroundColor: colors.destructive + "18", borderColor: colors.destructive + "40" }]}>
            <Ionicons name="alert-circle" size={18} color={colors.destructive} />
            <Text style={[styles.statusText, { color: colors.destructive }]}>Location denied — you can enable it in settings</Text>
          </View>
        )}

        <View style={styles.spacer} />

        {status !== "granted" && (
          <Pressable
            style={[styles.locationBtn, { backgroundColor: colors.primary }]}
            onPress={requestLocation}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <Ionicons name="location" size={18} color="#fff" />
                <Text style={styles.locationBtnText}>Enable Location</Text>
              </>
            )}
          </Pressable>
        )}

        <Pressable
          style={[
            styles.finishBtn,
            { backgroundColor: status === "granted" ? colors.primary : colors.secondary },
          ]}
          onPress={handleFinish}
        >
          <Text style={[styles.finishBtnText, { color: status === "granted" ? "#fff" : colors.mutedForeground }]}>
            {status === "granted" ? "Get Started" : "Skip for now"}
          </Text>
          {status === "granted" && <Ionicons name="arrow-forward" size={18} color="#fff" />}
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
  iconContainer: { alignItems: "center", marginBottom: 28 },
  iconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { fontSize: 28, fontFamily: "Inter_700Bold", marginBottom: 12, textAlign: "center" },
  subtitle: { fontSize: 15, fontFamily: "Inter_400Regular", textAlign: "center", lineHeight: 22 },
  statusBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginTop: 20,
  },
  statusText: { fontSize: 14, fontFamily: "Inter_500Medium", flex: 1 },
  spacer: { flex: 1 },
  locationBtn: {
    borderRadius: 14,
    paddingVertical: 17,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    marginBottom: 12,
  },
  locationBtnText: { fontSize: 16, fontFamily: "Inter_600SemiBold", color: "#fff" },
  finishBtn: {
    borderRadius: 14,
    paddingVertical: 17,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  finishBtnText: { fontSize: 16, fontFamily: "Inter_600SemiBold" },
});
