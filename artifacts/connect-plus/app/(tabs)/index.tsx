import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Platform,
  Dimensions,
  TextInput,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useColors } from "@/hooks/useColors";
import UserCard from "@/components/UserCard";
import { MOCK_USERS, MockUser } from "@/data/mockData";

const { width } = Dimensions.get("window");
const CARD_GAP = 12;
const HORIZONTAL_PADDING = 16;
const CARD_WIDTH = (width - HORIZONTAL_PADDING * 2 - CARD_GAP) / 2;

export default function NearbyScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "online">("all");

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  const filtered = MOCK_USERS.filter((u) => {
    const matchName = u.name.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || u.isOnline;
    return matchName && matchFilter;
  });

  // Split into two columns manually for masonry-like effect
  const leftCol = filtered.filter((_, i) => i % 2 === 0);
  const rightCol = filtered.filter((_, i) => i % 2 === 1);

  function renderColumn(items: MockUser[]) {
    return (
      <View style={{ width: CARD_WIDTH, gap: 0 }}>
        {items.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            onPress={() => router.push(`/profile/${user.id}`)}
            width={CARD_WIDTH}
          />
        ))}
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <LinearGradient
        colors={[colors.background, colors.background]}
        style={[styles.header, { paddingTop: topPad + 12 }]}
      >
        <View style={styles.headerTop}>
          <View>
            <Text style={[styles.headerTitle, { color: colors.foreground }]}>Nearby</Text>
            <Text style={[styles.headerSub, { color: colors.mutedForeground }]}>
              {filtered.filter((u) => u.isOnline).length} people online
            </Text>
          </View>
          <Pressable style={[styles.filterBtn, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Ionicons name="options-outline" size={20} color={colors.foreground} />
          </Pressable>
        </View>

        {/* Search */}
        <View style={[styles.searchBar, { backgroundColor: colors.input, borderColor: colors.border }]}>
          <Ionicons name="search-outline" size={18} color={colors.mutedForeground} />
          <TextInput
            style={[styles.searchInput, { color: colors.foreground }]}
            placeholder="Search people..."
            placeholderTextColor={colors.mutedForeground}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch("")}>
              <Ionicons name="close-circle" size={18} color={colors.mutedForeground} />
            </Pressable>
          )}
        </View>

        {/* Filter chips */}
        <View style={styles.filterChips}>
          {(["all", "online"] as const).map((f) => (
            <Pressable
              key={f}
              style={[
                styles.filterChip,
                { borderColor: colors.border, backgroundColor: colors.card },
                filter === f && { backgroundColor: colors.primary, borderColor: colors.primary },
              ]}
              onPress={() => setFilter(f)}
            >
              {f === "online" && (
                <View style={styles.onlineDotSmall} />
              )}
              <Text style={[styles.filterChipText, { color: filter === f ? "#fff" : colors.foreground }]}>
                {f === "all" ? "Everyone" : "Online"}
              </Text>
            </Pressable>
          ))}
        </View>
      </LinearGradient>

      {/* Grid */}
      <FlatList
        data={[1]}
        keyExtractor={() => "grid"}
        renderItem={() => (
          <View style={styles.grid}>
            {renderColumn(leftCol)}
            {renderColumn(rightCol)}
          </View>
        )}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 100) },
        ]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="people-outline" size={48} color={colors.mutedForeground} />
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>No one nearby</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingBottom: 12,
    gap: 12,
    borderBottomWidth: 0,
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerTitle: { fontSize: 26, fontFamily: "Inter_700Bold" },
  headerSub: { fontSize: 13, fontFamily: "Inter_400Regular", marginTop: 2 },
  filterBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
  },
  filterChips: { flexDirection: "row", gap: 8 },
  filterChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
    borderRadius: 100,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  filterChipText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  onlineDotSmall: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#22C55E",
  },
  listContent: {
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingTop: 12,
  },
  grid: {
    flexDirection: "row",
    gap: CARD_GAP,
  },
  empty: {
    alignItems: "center",
    paddingTop: 80,
    gap: 12,
  },
  emptyText: { fontSize: 16, fontFamily: "Inter_400Regular" },
});
