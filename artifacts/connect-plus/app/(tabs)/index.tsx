import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Platform,
  Dimensions,
  TextInput,
  Modal,
  TouchableOpacity,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useColors } from "@/hooks/useColors";
import UserCard from "@/components/UserCard";
import { MOCK_USERS, MockUser } from "@/data/mockData";
import * as Haptics from "expo-haptics";

const { width } = Dimensions.get("window");
const CARD_GAP = 8;
const H_PAD = 12;
const CARD_WIDTH = (width - H_PAD * 2 - CARD_GAP) / 2;

const DISTANCE_OPTIONS = ["0.5 km", "1 km", "2 km", "5 km", "10 km", "Any"];
const SORT_OPTIONS = ["Nearest", "Recently Active", "New Members"];
const AGE_OPTIONS = ["18-25", "26-32", "33-40", "40+", "Any"];
const BODY_OPTIONS = ["Slim", "Average", "Athletic", "Muscular", "Large", "Any"];

export default function NearbyScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState("");
  const [onlineOnly, setOnlineOnly] = useState(false);
  const [filterVisible, setFilterVisible] = useState(false);
  const [selectedDistance, setSelectedDistance] = useState("Any");
  const [selectedSort, setSelectedSort] = useState("Nearest");
  const [selectedAge, setSelectedAge] = useState("Any");
  const [selectedBody, setSelectedBody] = useState("Any");
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());
  const [boosted, setBoosted] = useState(false);

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  const filtered = MOCK_USERS.filter((u) => {
    const matchName = u.name.toLowerCase().includes(search.toLowerCase());
    const matchOnline = !onlineOnly || u.isOnline;
    const matchDist =
      selectedDistance === "Any" || u.distance <= parseFloat(selectedDistance);
    const matchBody =
      selectedBody === "Any" || u.bodyType === selectedBody;
    const matchAge = (() => {
      if (selectedAge === "Any") return true;
      if (selectedAge === "18-25") return u.age >= 18 && u.age <= 25;
      if (selectedAge === "26-32") return u.age >= 26 && u.age <= 32;
      if (selectedAge === "33-40") return u.age >= 33 && u.age <= 40;
      if (selectedAge === "40+") return u.age > 40;
      return true;
    })();
    return matchName && matchOnline && matchDist && matchBody && matchAge;
  }).sort((a, b) => {
    if (a.isBoosted && !b.isBoosted) return -1;
    if (!a.isBoosted && b.isBoosted) return 1;
    if (selectedSort === "Nearest") return a.distance - b.distance;
    if (selectedSort === "Recently Active") return a.isOnline ? -1 : 1;
    return 0;
  });

  const leftCol = filtered.filter((_, i) => i % 2 === 0);
  const rightCol = filtered.filter((_, i) => i % 2 === 1);

  const handleLike = useCallback((userId: string) => {
    setLikedIds((prev) => {
      const next = new Set(prev);
      if (next.has(userId)) {
        next.delete(userId);
      } else {
        next.add(userId);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      return next;
    });
  }, []);

  const handleMessage = useCallback((userId: string) => {
    router.push(`/chat/conv-${userId}`);
  }, []);

  const handleBoost = () => {
    if (!boosted) {
      Alert.alert(
        "Boost Profile",
        "Get 3x more views for 30 minutes! Your profile will appear at the top of everyone's grid.",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Boost Now",
            onPress: () => {
              setBoosted(true);
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              Alert.alert("🚀 Boosted!", "Your profile is now at the top of the grid for 30 minutes.");
              setTimeout(() => setBoosted(false), 30 * 60 * 1000);
            },
          },
        ]
      );
    }
  };

  function renderColumn(items: MockUser[], offset = false) {
    return (
      <View style={{ width: CARD_WIDTH, gap: 0, marginTop: offset ? 18 : 0 }}>
        {items.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            onPress={() => router.push(`/profile/${user.id}`)}
            onLike={() => handleLike(user.id)}
            onMessage={() => handleMessage(user.id)}
            width={CARD_WIDTH}
            tall={user.id === "1" || user.id === "4" || user.id === "9"}
            isLiked={likedIds.has(user.id)}
          />
        ))}
      </View>
    );
  }

  const activeFilters = [
    onlineOnly && "Online",
    selectedDistance !== "Any" && selectedDistance,
    selectedSort !== "Nearest" && selectedSort,
    selectedAge !== "Any" && selectedAge,
    selectedBody !== "Any" && selectedBody,
  ].filter(Boolean);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 12, backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <View style={styles.headerTop}>
          <View>
            <Text style={[styles.title, { color: colors.foreground }]}>Nearby</Text>
            <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
              {filtered.filter((u) => u.isOnline).length} online now
            </Text>
          </View>
          <View style={styles.headerActions}>
            {/* Boost button */}
            <Pressable
              style={[styles.boostBtn, { backgroundColor: boosted ? "#F59E0B" : colors.card, borderColor: boosted ? "#F59E0B" : colors.border }]}
              onPress={handleBoost}
            >
              <Ionicons name="flash" size={18} color={boosted ? "#fff" : colors.foreground} />
              {boosted && <Text style={styles.boostingText}>Boosting</Text>}
            </Pressable>
            {/* Filter button */}
            <Pressable
              style={[styles.filterIconBtn, { backgroundColor: colors.card, borderColor: colors.border },
                activeFilters.length > 0 && { backgroundColor: colors.primary + "18", borderColor: colors.primary }]}
              onPress={() => setFilterVisible(true)}
            >
              <Ionicons name="options-outline" size={20} color={activeFilters.length > 0 ? colors.primary : colors.foreground} />
              {activeFilters.length > 0 && (
                <View style={[styles.filterBadge, { backgroundColor: colors.primary }]}>
                  <Text style={styles.filterBadgeText}>{activeFilters.length}</Text>
                </View>
              )}
            </Pressable>
          </View>
        </View>

        {/* Search bar */}
        <View style={[styles.searchBar, { backgroundColor: colors.input, borderColor: colors.border }]}>
          <Ionicons name="search-outline" size={17} color={colors.mutedForeground} />
          <TextInput
            style={[styles.searchInput, { color: colors.foreground }]}
            placeholder="Search by name..."
            placeholderTextColor={colors.mutedForeground}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch("")}>
              <Ionicons name="close-circle" size={17} color={colors.mutedForeground} />
            </Pressable>
          )}
        </View>

        {/* Quick chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          <Pressable
            style={[styles.chip, { borderColor: colors.border, backgroundColor: colors.card },
              onlineOnly && { backgroundColor: "#22C55E18", borderColor: "#22C55E" }]}
            onPress={() => { setOnlineOnly(!onlineOnly); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); }}
          >
            <View style={[styles.onlineDotSmall, !onlineOnly && { backgroundColor: colors.mutedForeground }]} />
            <Text style={[styles.chipText, { color: onlineOnly ? "#22C55E" : colors.foreground }]}>Online</Text>
          </Pressable>

          {activeFilters.filter((f) => f !== "Online").map((f) => (
            <View key={f as string} style={[styles.chip, { backgroundColor: colors.primary + "18", borderColor: colors.primary }]}>
              <Text style={[styles.chipText, { color: colors.primary }]}>{f as string}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Grid */}
      <ScrollView
        contentContainerStyle={[styles.grid, { paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 100) }]}
        showsVerticalScrollIndicator={false}
      >
        {filtered.length === 0 ? (
          <View style={styles.empty}>
            <Ionicons name="people-outline" size={52} color={colors.mutedForeground} />
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>No one found</Text>
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>Try adjusting your filters</Text>
          </View>
        ) : (
          <View style={styles.columns}>
            {renderColumn(leftCol)}
            {renderColumn(rightCol, true)}
          </View>
        )}
      </ScrollView>

      {/* Filter Modal */}
      <Modal visible={filterVisible} transparent animationType="slide" onRequestClose={() => setFilterVisible(false)}>
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setFilterVisible(false)} />
        <View style={[styles.filterSheet, { backgroundColor: colors.card, paddingBottom: insets.bottom + 20 }]}>
          <View style={[styles.sheetHandle, { backgroundColor: colors.border }]} />
          <View style={styles.sheetHeader}>
            <Text style={[styles.sheetTitle, { color: colors.foreground }]}>Filters</Text>
            <Pressable
              onPress={() => {
                setSelectedDistance("Any");
                setSelectedSort("Nearest");
                setOnlineOnly(false);
                setSelectedAge("Any");
                setSelectedBody("Any");
              }}
            >
              <Text style={[styles.resetText, { color: colors.primary }]}>Reset</Text>
            </Pressable>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={[styles.filterLabel, { color: colors.mutedForeground }]}>MAX DISTANCE</Text>
            <View style={styles.optionGrid}>
              {DISTANCE_OPTIONS.map((d) => (
                <Pressable
                  key={d}
                  style={[styles.optionBtn, { borderColor: colors.border, backgroundColor: colors.background },
                    selectedDistance === d && { backgroundColor: colors.primary, borderColor: colors.primary }]}
                  onPress={() => { setSelectedDistance(d); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); }}
                >
                  <Text style={[styles.optionText, { color: selectedDistance === d ? "#fff" : colors.foreground }]}>{d}</Text>
                </Pressable>
              ))}
            </View>

            <Text style={[styles.filterLabel, { color: colors.mutedForeground, marginTop: 20 }]}>AGE RANGE</Text>
            <View style={styles.optionGrid}>
              {AGE_OPTIONS.map((a) => (
                <Pressable
                  key={a}
                  style={[styles.optionBtn, { borderColor: colors.border, backgroundColor: colors.background },
                    selectedAge === a && { backgroundColor: colors.primary, borderColor: colors.primary }]}
                  onPress={() => { setSelectedAge(a); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); }}
                >
                  <Text style={[styles.optionText, { color: selectedAge === a ? "#fff" : colors.foreground }]}>{a}</Text>
                </Pressable>
              ))}
            </View>

            <Text style={[styles.filterLabel, { color: colors.mutedForeground, marginTop: 20 }]}>BODY TYPE</Text>
            <View style={styles.optionGrid}>
              {BODY_OPTIONS.map((b) => (
                <Pressable
                  key={b}
                  style={[styles.optionBtn, { borderColor: colors.border, backgroundColor: colors.background },
                    selectedBody === b && { backgroundColor: colors.primary, borderColor: colors.primary }]}
                  onPress={() => { setSelectedBody(b); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); }}
                >
                  <Text style={[styles.optionText, { color: selectedBody === b ? "#fff" : colors.foreground }]}>{b}</Text>
                </Pressable>
              ))}
            </View>

            <Text style={[styles.filterLabel, { color: colors.mutedForeground, marginTop: 20 }]}>SORT BY</Text>
            <View style={styles.optionCol}>
              {SORT_OPTIONS.map((s) => (
                <Pressable
                  key={s}
                  style={[styles.sortRow, { borderColor: colors.border }]}
                  onPress={() => { setSelectedSort(s); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); }}
                >
                  <Text style={[styles.sortText, { color: colors.foreground }]}>{s}</Text>
                  {selectedSort === s && <Ionicons name="checkmark-circle" size={22} color={colors.primary} />}
                </Pressable>
              ))}
            </View>
          </ScrollView>

          <Pressable
            style={[styles.applyBtn, { backgroundColor: colors.primary }]}
            onPress={() => setFilterVisible(false)}
          >
            <Text style={styles.applyBtnText}>Apply Filters</Text>
          </Pressable>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: H_PAD,
    paddingBottom: 10,
    gap: 8,
    borderBottomWidth: 1,
  },
  headerTop: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  headerActions: { flexDirection: "row", alignItems: "center", gap: 8 },
  title: { fontSize: 26, fontFamily: "Inter_700Bold", letterSpacing: -0.5 },
  subtitle: { fontSize: 13, fontFamily: "Inter_400Regular", marginTop: 2 },
  boostBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  boostingText: { fontSize: 12, fontFamily: "Inter_600SemiBold", color: "#fff" },
  filterIconBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  filterBadge: {
    position: "absolute",
    top: -4,
    right: -4,
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  filterBadgeText: { fontSize: 10, fontFamily: "Inter_700Bold", color: "#fff" },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  searchInput: { flex: 1, fontSize: 15, fontFamily: "Inter_400Regular" },
  chips: { gap: 8, paddingRight: 4 },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    borderWidth: 1,
    borderRadius: 100,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipText: { fontSize: 12, fontFamily: "Inter_500Medium" },
  onlineDotSmall: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#22C55E" },
  grid: { paddingHorizontal: H_PAD, paddingTop: 12 },
  columns: { flexDirection: "row", gap: CARD_GAP },
  empty: { alignItems: "center", paddingTop: 80, gap: 10 },
  emptyTitle: { fontSize: 18, fontFamily: "Inter_600SemiBold" },
  emptyText: { fontSize: 14, fontFamily: "Inter_400Regular" },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)" },
  filterSheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 12,
    maxHeight: "80%",
  },
  sheetHandle: { width: 40, height: 4, borderRadius: 2, alignSelf: "center", marginBottom: 16 },
  sheetHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  sheetTitle: { fontSize: 20, fontFamily: "Inter_700Bold" },
  resetText: { fontSize: 15, fontFamily: "Inter_500Medium" },
  filterLabel: { fontSize: 11, fontFamily: "Inter_600SemiBold", letterSpacing: 0.8, marginBottom: 10 },
  optionGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  optionBtn: {
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  optionText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  optionCol: { gap: 0 },
  sortRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 13,
    borderBottomWidth: 1,
  },
  sortText: { fontSize: 15, fontFamily: "Inter_400Regular" },
  applyBtn: {
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 20,
  },
  applyBtnText: { fontSize: 16, fontFamily: "Inter_600SemiBold", color: "#fff" },
});
