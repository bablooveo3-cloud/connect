import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Platform,
  ActivityIndicator,
  ScrollView,
} from "react-native";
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
  const botPad = insets.bottom + (Platform.OS === "web" ? 34 : 24);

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
        navigator.geolocation?.getCurrentPosition(
          async (pos) => {
            await updateProfile({
              location: { latitude: pos.coords.latitude, longitude: pos.coords.longitude },
            });
            setStatus("granted");
          },
          () => setStatus("denied")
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
      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingTop: topPad }]}
        showsVerticalScrollIndicator={false}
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

        {/* Icon */}
        <View style={styles.iconWrap}>
          <LinearGradient
            colors={["#7C3AED", "#D946EF"]}
            style={styles.iconCircle}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Ionicons name="location" size={44} color="#fff" />
          </LinearGradient>
          {status === "granted" && (
            <View style={styles.checkBadge}>
              <Ionicons name="checkmark" size={16} color="#fff" />
            </View>
          )}
        </View>

        <Text style={[styles.title, { color: colors.foreground }]}>
          {status === "granted" ? "Location enabled!" : "Enable location"}
        </Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          Connect+ shows you people nearby. We never share your exact location — only approximate distance.
        </Text>

        {status === "granted" && (
          <View style={[styles.banner, { backgroundColor: "#22C55E15", borderColor: "#22C55E40" }]}>
            <Ionicons name="checkmark-circle" size={20} color="#22C55E" />
            <Text style={[styles.bannerText, { color: "#22C55E" }]}>
              Location enabled — you'll see people close to you
            </Text>
          </View>
        )}

        {status === "denied" && (
          <View style={[styles.banner, { backgroundColor: colors.destructive + "15", borderColor: colors.destructive + "40" }]}>
            <Ionicons name="alert-circle" size={20} color={colors.destructive} />
            <Text style={[styles.bannerText, { color: colors.destructive }]}>
              Location denied — you can enable it in your device settings later
            </Text>
          </View>
        )}

        {/* Feature list */}
        <View style={[styles.featureCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {[
            { icon: "people-outline" as const, text: "See who's nearby in real-time" },
            { icon: "shield-outline" as const, text: "Only approximate distance is ever shared" },
            { icon: "eye-off-outline" as const, text: "Your exact location is always private" },
          ].map(({ icon, text }) => (
            <View key={text} style={styles.featureRow}>
              <View style={[styles.featureIcon, { backgroundColor: colors.primary + "15" }]}>
                <Ionicons name={icon} size={18} color={colors.primary} />
              </View>
              <Text style={[styles.featureText, { color: colors.foreground }]}>{text}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: botPad, borderTopColor: colors.border, backgroundColor: colors.background }]}>
        {status !== "granted" && (
          <Pressable
            style={[styles.locationBtn, { backgroundColor: colors.primary }]}
            onPress={requestLocation}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" size="small" />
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
            status === "granted"
              ? { backgroundColor: colors.primary }
              : { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 },
          ]}
          onPress={handleFinish}
        >
          <Text style={[styles.finishBtnText, { color: status === "granted" ? "#fff" : colors.mutedForeground }]}>
            {status === "granted" ? "Get Started 🎉" : "Skip for now"}
          </Text>
          {status === "granted" && <Ionicons name="arrow-forward" size={18} color="#fff" />}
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
  backBtn: { marginBottom: 24, alignSelf: "flex-start", padding: 4 },
  iconWrap: { alignItems: "center", marginBottom: 28, position: "relative" },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  checkBadge: {
    position: "absolute",
    bottom: 0,
    right: "35%",
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#22C55E",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "#fff",
  },
  title: { fontSize: 28, fontFamily: "Inter_700Bold", marginBottom: 10, textAlign: "center" },
  subtitle: { fontSize: 15, fontFamily: "Inter_400Regular", textAlign: "center", lineHeight: 22, marginBottom: 20 },
  banner: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    marginBottom: 20,
  },
  bannerText: { flex: 1, fontSize: 14, fontFamily: "Inter_500Medium", lineHeight: 20 },
  featureCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    gap: 14,
  },
  featureRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  featureIcon: { width: 36, height: 36, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  featureText: { flex: 1, fontSize: 14, fontFamily: "Inter_400Regular", lineHeight: 20 },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 14,
    borderTopWidth: 1,
    gap: 10,
  },
  locationBtn: {
    borderRadius: 14,
    paddingVertical: 17,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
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
