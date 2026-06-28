import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Platform,
  Dimensions,
  Alert,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import { useColors } from "@/hooks/useColors";
import UserCard from "@/components/UserCard";
import { EXPLORE_CITIES, CITY_USERS, MockUser } from "@/data/mockData";
import { MOCK_USERS } from "@/data/mockData";

const { width } = Dimensions.get("window");
const CARD_GAP = 8;
const H_PAD = 12;
const CARD_WIDTH = (width - H_PAD * 2 - CARD_GAP) / 2;

export default function CityExploreScreen() {
  const { city: cityId } = useLocalSearchParams<{ city: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());

  const city = EXPLORE_CITIES.find((c) => c.id === cityId);
  const cityUsers: MockUser[] = CITY_USERS[cityId ?? ""] ?? MOCK_USERS.slice(0, 4);

  const leftCol = cityUsers.filter((_, i) => i % 2 === 0);
  const rightCol = cityUsers.filter((_, i) => i % 2 === 1);

  const handleLike = useCallback((userId: string) => {
    setLikedIds((prev) => {
      const next = new Set(prev);
      if (next.has(userId)) next.delete(userId);
      else next.add(userId);
      return next;
    });
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  }, []);

  const handleMessage = useCallback((user: MockUser) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    Alert.alert(
      `Message ${user.name}`,
      `Start a conversation with ${user.name} in ${city?.name}?`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Message", onPress: () => router.push("/messages" as any) },
      ]
    );
  }, [city]);

  if (!city) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.foreground, padding: 20 }}>City not found</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={[city.accentColor + "33", "transparent"]}
        style={[styles.headerBg, { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 0) }]}
      >
        <View style={styles.topBar}>
          <Pressable
            onPress={() => router.back()}
            style={[styles.backBtn, { backgroundColor: colors.card + "CC" }]}
          >
            <Ionicons name="arrow-back" size={20} color={colors.foreground} />
          </Pressable>

          <View style={styles.cityInfo}>
            <Text style={styles.cityFlag}>{city.flag}</Text>
            <View>
              <Text style={[styles.cityName, { color: colors.foreground }]}>{city.name}</Text>
              <Text style={[styles.cityCountry, { color: colors.mutedForeground }]}>{city.country}</Text>
            </View>
          </View>

          <View style={[styles.onlinePill, { backgroundColor: "#22C55E22", borderColor: "#22C55E55" }]}>
            <View style={styles.greenDot} />
            <Text style={styles.onlineCount}>{city.onlineNow}</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.foreground }]}>{city.activeUsers.toLocaleString()}</Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Members</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.foreground }]}>{city.onlineNow}</Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Online Now</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.foreground }]}>{city.region}</Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Region</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: H_PAD, paddingBottom: insets.bottom + 100, paddingTop: 12 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.gridLabel}>
          <Text style={[styles.gridTitle, { color: colors.foreground }]}>
            People in {city.name}
          </Text>
          {city.isHot && <Text style={styles.hotBadge}>🔥 Hot</Text>}
        </View>

        <View style={styles.grid}>
          <View style={styles.col}>
            {leftCol.map((user, idx) => (
              <UserCard
                key={user.id}
                user={user}
                onPress={() => router.push(`/profile/${user.id}` as any)}
                onLike={() => handleLike(user.id)}
                onMessage={() => handleMessage(user)}
                width={CARD_WIDTH}
                tall={idx % 3 === 0}
                isLiked={likedIds.has(user.id)}
              />
            ))}
          </View>
          <View style={styles.col}>
            {rightCol.map((user, idx) => (
              <UserCard
                key={user.id}
                user={user}
                onPress={() => router.push(`/profile/${user.id}` as any)}
                onLike={() => handleLike(user.id)}
                onMessage={() => handleMessage(user)}
                width={CARD_WIDTH}
                tall={idx % 3 === 1}
                isLiked={likedIds.has(user.id)}
              />
            ))}
          </View>
        </View>

        {cityUsers.length === 0 && (
          <View style={styles.empty}>
            <Text style={{ fontSize: 40 }}>🌐</Text>
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
              No profiles in {city.name} yet
            </Text>
          </View>
        )}

        <View style={[styles.travelCta, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={{ fontSize: 24 }}>✈️</Text>
          <View style={{ flex: 1 }}>
            <Text style={[styles.ctaTitle, { color: colors.foreground }]}>Traveling to {city.name}?</Text>
            <Text style={[styles.ctaBody, { color: colors.mutedForeground }]}>
              Unlock Travel Mode with Premium to appear in this city's grid before you arrive.
            </Text>
          </View>
          <Pressable
            onPress={() => router.push("/premium" as any)}
            style={[styles.ctaBtn, { backgroundColor: colors.primary }]}
          >
            <Text style={styles.ctaBtnText}>Unlock</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerBg: { paddingHorizontal: 16, paddingBottom: 16 },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  cityInfo: { flexDirection: "row", alignItems: "center", gap: 10, flex: 1 },
  cityFlag: { fontSize: 30 },
  cityName: { fontSize: 18, fontWeight: "700" },
  cityCountry: { fontSize: 12, marginTop: 1 },
  onlinePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
  },
  greenDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#22C55E" },
  onlineCount: { color: "#22C55E", fontWeight: "700", fontSize: 13 },
  statsRow: { flexDirection: "row", alignItems: "center" },
  statItem: { flex: 1, alignItems: "center", gap: 2 },
  statValue: { fontSize: 17, fontWeight: "700" },
  statLabel: { fontSize: 11 },
  statDivider: { width: 1, height: 28 },
  grid: { flexDirection: "row", gap: CARD_GAP },
  col: { flex: 1 },
  gridLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },
  gridTitle: { fontSize: 16, fontWeight: "600" },
  hotBadge: { fontSize: 13 },
  empty: { alignItems: "center", paddingTop: 40, gap: 10 },
  emptyText: { fontSize: 15 },
  travelCta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginTop: 16,
  },
  ctaTitle: { fontSize: 14, fontWeight: "600", marginBottom: 2 },
  ctaBody: { fontSize: 12, lineHeight: 16 },
  ctaBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10 },
  ctaBtnText: { color: "#fff", fontWeight: "700", fontSize: 13 },
});
