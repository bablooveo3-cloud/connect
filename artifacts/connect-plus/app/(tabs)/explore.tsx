import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  Platform,
  Dimensions,
  FlatList,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import { useColors } from "@/hooks/useColors";
import { EXPLORE_CITIES, ExploreCity, CityRegion } from "@/data/mockData";

const { width } = Dimensions.get("window");
const CARD_W = (width - 12 * 2 - 10) / 2;

const REGIONS: Array<"All" | CityRegion> = ["All", "Americas", "Europe", "Asia", "Oceania", "Africa", "Middle East"];

const AVATAR_COLORS = ["#7C3AED", "#EC4899", "#3B82F6", "#10B981", "#F59E0B", "#EF4444"];

function MiniAvatars({ count }: { count: number }) {
  const shown = Math.min(count, 4);
  return (
    <View style={styles.avatarRow}>
      {Array.from({ length: shown }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.miniAvatar,
            { backgroundColor: AVATAR_COLORS[i % AVATAR_COLORS.length], marginLeft: i > 0 ? -6 : 0, zIndex: shown - i },
          ]}
        />
      ))}
      {count > 4 && (
        <View style={[styles.miniAvatar, { backgroundColor: "#374151", marginLeft: -6, zIndex: 0 }]}>
          <Text style={{ color: "#fff", fontSize: 7, fontWeight: "700" }}>+</Text>
        </View>
      )}
    </View>
  );
}

function HotCityCard({ city, onPress }: { city: ExploreCity; onPress: () => void }) {
  const colors = useColors();
  return (
    <Pressable onPress={onPress} style={styles.hotCard}>
      <LinearGradient
        colors={[city.accentColor + "DD", city.accentColor + "88"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hotGradient}
      >
        <Text style={styles.hotFlag}>{city.flag}</Text>
        <Text style={styles.hotCity}>{city.name}</Text>
        <View style={styles.hotOnlineRow}>
          <View style={styles.greenDot} />
          <Text style={styles.hotOnlineText}>{city.onlineNow} online</Text>
        </View>
        <MiniAvatars count={5} />
      </LinearGradient>
    </Pressable>
  );
}

function CityCard({ city, onPress }: { city: ExploreCity; onPress: () => void }) {
  const colors = useColors();
  return (
    <Pressable onPress={onPress} style={[styles.cityCard, { backgroundColor: colors.card, borderColor: colors.border, width: CARD_W }]}>
      <View style={[styles.cityFlagContainer, { backgroundColor: city.accentColor + "22" }]}>
        <Text style={styles.cityFlag}>{city.flag}</Text>
      </View>
      <Text style={[styles.cityName, { color: colors.foreground }]} numberOfLines={1}>{city.name}</Text>
      <Text style={[styles.cityCountry, { color: colors.mutedForeground }]} numberOfLines={1}>{city.country}</Text>
      <View style={styles.cityOnlineRow}>
        <View style={styles.greenDot} />
        <Text style={[styles.cityOnlineText, { color: colors.mutedForeground }]}>{city.onlineNow.toLocaleString()} online</Text>
      </View>
      <MiniAvatars count={Math.min(city.activeUsers, 5)} />
      {city.isHot && (
        <View style={styles.hotBadge}>
          <Text style={styles.hotBadgeText}>🔥</Text>
        </View>
      )}
    </Pressable>
  );
}

export default function ExploreScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState<"All" | CityRegion>("All");
  const [searchFocused, setSearchFocused] = useState(false);

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  const hotCities = useMemo(() => EXPLORE_CITIES.filter((c) => c.isHot), []);

  const filtered = useMemo(() => {
    return EXPLORE_CITIES.filter((c) => {
      const matchSearch =
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.country.toLowerCase().includes(search.toLowerCase());
      const matchRegion = region === "All" || c.region === region;
      return matchSearch && matchRegion;
    });
  }, [search, region]);

  const handleCityPress = (city: ExploreCity) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.push(`/explore/${city.id}` as any);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.header, { paddingTop: topPad + 12 }]}>
          <View>
            <Text style={[styles.headerTitle, { color: colors.foreground }]}>Explore</Text>
            <Text style={[styles.headerSub, { color: colors.mutedForeground }]}>Browse profiles worldwide</Text>
          </View>
          <View style={[styles.locationPill, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Ionicons name="location" size={13} color={colors.primary} />
            <Text style={[styles.locationText, { color: colors.foreground }]}>New York</Text>
          </View>
        </View>

        <View style={[styles.searchBar, { backgroundColor: colors.card, borderColor: searchFocused ? colors.primary : colors.border, marginHorizontal: 12 }]}>
          <Ionicons name="search" size={17} color={colors.mutedForeground} />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search cities..."
            placeholderTextColor={colors.mutedForeground}
            style={[styles.searchInput, { color: colors.foreground }]}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch("")}>
              <Ionicons name="close-circle" size={16} color={colors.mutedForeground} />
            </Pressable>
          )}
        </View>

        {!search && (
          <>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.foreground }]}>🔥 Hot Right Now</Text>
              <Text style={[styles.sectionSub, { color: colors.mutedForeground }]}>Trending cities</Text>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 12, gap: 10 }}
              style={{ marginBottom: 20 }}
            >
              {hotCities.map((city) => (
                <HotCityCard key={city.id} city={city} onPress={() => handleCityPress(city)} />
              ))}
            </ScrollView>
          </>
        )}

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
            {search ? `Results for "${search}"` : "Browse by Region"}
          </Text>
        </View>

        {!search && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 12, gap: 8, paddingBottom: 12 }}
          >
            {REGIONS.map((r) => (
              <Pressable
                key={r}
                onPress={() => setRegion(r)}
                style={[
                  styles.regionTab,
                  {
                    backgroundColor: region === r ? colors.primary : colors.card,
                    borderColor: region === r ? colors.primary : colors.border,
                  },
                ]}
              >
                <Text style={[styles.regionText, { color: region === r ? "#fff" : colors.mutedForeground }]}>{r}</Text>
              </Pressable>
            ))}
          </ScrollView>
        )}

        {filtered.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={{ fontSize: 40 }}>🌍</Text>
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>No cities found</Text>
          </View>
        ) : (
          <View style={styles.cityGrid}>
            {filtered.map((city) => (
              <CityCard key={city.id} city={city} onPress={() => handleCityPress(city)} />
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  headerTitle: { fontSize: 26, fontWeight: "700" },
  headerSub: { fontSize: 13, marginTop: 2 },
  locationPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  locationText: { fontSize: 13, fontWeight: "500" },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 20,
  },
  searchInput: { flex: 1, fontSize: 15 },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 8,
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  sectionTitle: { fontSize: 17, fontWeight: "700" },
  sectionSub: { fontSize: 12 },
  hotCard: { width: 140, borderRadius: 14, overflow: "hidden" },
  hotGradient: { padding: 14, height: 120, justifyContent: "space-between" },
  hotFlag: { fontSize: 26 },
  hotCity: { color: "#fff", fontWeight: "700", fontSize: 15 },
  hotOnlineRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  hotOnlineText: { color: "rgba(255,255,255,0.85)", fontSize: 11 },
  regionTab: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
  },
  regionText: { fontSize: 13, fontWeight: "500" },
  cityGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 12,
    gap: 10,
  },
  cityCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    marginBottom: 2,
    position: "relative",
  },
  cityFlagContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  cityFlag: { fontSize: 24 },
  cityName: { fontSize: 15, fontWeight: "700", marginBottom: 2 },
  cityCountry: { fontSize: 12, marginBottom: 8 },
  cityOnlineRow: { flexDirection: "row", alignItems: "center", gap: 4, marginBottom: 8 },
  cityOnlineText: { fontSize: 11 },
  avatarRow: { flexDirection: "row", alignItems: "center" },
  miniAvatar: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.5,
    borderColor: "#1a1a2e",
    alignItems: "center",
    justifyContent: "center",
  },
  greenDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#22C55E" },
  hotBadge: {
    position: "absolute",
    top: 10,
    right: 10,
  },
  hotBadgeText: { fontSize: 14 },
  emptyState: { alignItems: "center", paddingTop: 60, gap: 8 },
  emptyText: { fontSize: 15 },
});
