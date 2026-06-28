import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Platform,
  TextInput,
  Alert,
} from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useColors } from "@/hooks/useColors";
import { MOCK_CONVERSATIONS, MOCK_USERS, MOCK_WHO_VIEWED, MockConversation, getPhotoSource } from "@/data/mockData";
import * as Haptics from "expo-haptics";

type Tab = "chats" | "favorites" | "viewed";

export default function MessagesScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<Tab>("chats");
  const [favoritedIds, setFavoritedIds] = useState<Set<string>>(
    new Set(MOCK_CONVERSATIONS.filter((c) => c.isFavorited).map((c) => c.id))
  );

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  const allConversations = MOCK_CONVERSATIONS;
  const favorites = allConversations.filter((c) => favoritedIds.has(c.id));
  const onlineUsers = MOCK_USERS.filter((u) => u.isOnline).slice(0, 8);

  const displayList = (() => {
    const base = activeTab === "favorites" ? favorites : allConversations;
    return base.filter((c) => c.user.name.toLowerCase().includes(search.toLowerCase()));
  })();

  const totalUnread = allConversations.reduce((sum, c) => sum + c.unread, 0);

  function toggleFavorite(convId: string) {
    setFavoritedIds((prev) => {
      const next = new Set(prev);
      if (next.has(convId)) next.delete(convId);
      else next.add(convId);
      return next;
    });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }

  function ConversationItem({ item }: { item: MockConversation }) {
    const isFav = favoritedIds.has(item.id);
    const isTap = item.messages[item.messages.length - 1]?.type === "tap";

    return (
      <Pressable
        style={({ pressed }) => [
          styles.convItem,
          { borderBottomColor: colors.border },
          pressed && { backgroundColor: colors.card },
        ]}
        onPress={() => router.push(`/chat/${item.id}`)}
        onLongPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          Alert.alert(item.user.name, undefined, [
            { text: isFav ? "Remove from Favorites" : "Add to Favorites", onPress: () => toggleFavorite(item.id) },
            { text: "View Profile", onPress: () => router.push(`/profile/${item.user.id}`) },
            { text: "Block", style: "destructive", onPress: () => {} },
            { text: "Cancel", style: "cancel" },
          ]);
        }}
      >
        <View style={styles.avatarWrap}>
          <View style={[styles.avatar, { borderRadius: 27 }]}>
            <Image source={getPhotoSource(item.user.photoKey)} style={StyleSheet.absoluteFill} contentFit="cover" />
          </View>
          {item.user.isOnline && <View style={styles.onlineDot} />}
        </View>

        <View style={styles.convContent}>
          <View style={styles.convTop}>
            <View style={styles.nameRow}>
              <Text style={[styles.userName, { color: colors.foreground }]}>{item.user.name}</Text>
              {item.user.isVerified && (
                <View style={[styles.verifiedBadge, { backgroundColor: colors.primary }]}>
                  <Ionicons name="checkmark" size={9} color="#fff" />
                </View>
              )}
              {isFav && <Ionicons name="star" size={13} color="#F59E0B" />}
            </View>
            <Text style={[styles.time, { color: colors.mutedForeground }]}>{item.lastMessageTime}</Text>
          </View>
          <View style={styles.convBottom}>
            <Text
              style={[
                styles.lastMessage,
                { color: item.unread > 0 ? colors.foreground : colors.mutedForeground },
                item.unread > 0 && { fontFamily: "Inter_500Medium" },
                isTap && { color: colors.primary, fontStyle: "italic" },
              ]}
              numberOfLines={1}
            >
              {item.lastMessage}
            </Text>
            {item.unread > 0 && (
              <View style={[styles.unreadBadge, { backgroundColor: colors.primary }]}>
                <Text style={styles.unreadCount}>{item.unread}</Text>
              </View>
            )}
          </View>
        </View>
      </Pressable>
    );
  }

  function ViewedMeSection() {
    return (
      <View style={{ paddingTop: 16 }}>
        <View style={[styles.premiumGateBanner, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <LinearGradient
            colors={["#7C3AED20", "#D946EF10"]}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.premiumGateContent}>
            <Ionicons name="eye" size={32} color={colors.primary} />
            <Text style={[styles.premiumGateTitle, { color: colors.foreground }]}>
              {MOCK_WHO_VIEWED.length} people viewed your profile
            </Text>
            <Text style={[styles.premiumGateSub, { color: colors.mutedForeground }]}>
              Upgrade to Premium to see who's been checking you out.
            </Text>
            <Pressable
              style={[styles.premiumGateBtn, { backgroundColor: colors.primary }]}
              onPress={() => router.push("/premium")}
            >
              <Ionicons name="star" size={15} color="#FFD700" />
              <Text style={styles.premiumGateBtnText}>Unlock with Premium</Text>
            </Pressable>
          </View>
        </View>

        {/* Blurred preview */}
        <Text style={[styles.sectionLabel, { color: colors.mutedForeground, paddingHorizontal: 16, marginBottom: 10 }]}>
          RECENT VIEWERS (BLURRED)
        </Text>
        <View style={styles.viewedGrid}>
          {MOCK_WHO_VIEWED.map((u) => (
            <View key={u.id} style={styles.viewedCard}>
              <View style={styles.viewedAvatarWrap}>
                <Image source={getPhotoSource(u.photoKey)} style={[StyleSheet.absoluteFill, { borderRadius: 12 }]} contentFit="cover" />
                <View style={[StyleSheet.absoluteFill, styles.blur, { borderRadius: 12 }]} />
                <Ionicons name="lock-closed" size={20} color="#fff" style={styles.lockIcon} />
              </View>
              <Text style={[styles.viewedName, { color: colors.mutedForeground }]}>???</Text>
            </View>
          ))}
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.headerWrap, { paddingTop: topPad + 14, backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <View style={[styles.titleRow, { paddingHorizontal: 16 }]}>
          <Text style={[styles.title, { color: colors.foreground }]}>Messages</Text>
          <View style={styles.titleActions}>
            {totalUnread > 0 && (
              <View style={[styles.totalUnread, { backgroundColor: colors.primary }]}>
                <Text style={styles.totalUnreadText}>{totalUnread}</Text>
              </View>
            )}
            <Pressable style={[styles.iconBtn, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Ionicons name="create-outline" size={18} color={colors.foreground} />
            </Pressable>
          </View>
        </View>

        {/* Online now row */}
        <View style={{ paddingLeft: 16, marginTop: 14, marginBottom: 4 }}>
          <Text style={[styles.sectionLabel, { color: colors.mutedForeground, paddingBottom: 10 }]}>ONLINE NOW</Text>
          <FlatList
            horizontal
            data={onlineUsers}
            keyExtractor={(u) => u.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 14, paddingRight: 16 }}
            renderItem={({ item: u }) => (
              <Pressable style={styles.onlineUser} onPress={() => router.push(`/profile/${u.id}`)}>
                <View style={styles.onlineAvatarWrap}>
                  <View style={[styles.onlineAvatar, { borderColor: colors.primary }]}>
                    <Image source={getPhotoSource(u.photoKey)} style={StyleSheet.absoluteFill} contentFit="cover" />
                  </View>
                  <View style={styles.onlineAvatarDot} />
                </View>
                <Text style={[styles.onlineName, { color: colors.foreground }]} numberOfLines={1}>
                  {u.name.split(" ")[0]}
                </Text>
              </Pressable>
            )}
          />
        </View>

        {/* Tabs */}
        <View style={[styles.tabs, { borderBottomColor: colors.border }]}>
          {(["chats", "favorites", "viewed"] as Tab[]).map((tab) => (
            <Pressable
              key={tab}
              style={[styles.tab, activeTab === tab && { borderBottomColor: colors.primary, borderBottomWidth: 2 }]}
              onPress={() => { setActiveTab(tab); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); }}
            >
              <Text style={[styles.tabText, { color: activeTab === tab ? colors.primary : colors.mutedForeground }]}>
                {tab === "chats" ? "Chats" : tab === "favorites" ? "Favorites" : "Viewed Me"}
              </Text>
              {tab === "chats" && totalUnread > 0 && (
                <View style={[styles.tabBadge, { backgroundColor: colors.primary }]}>
                  <Text style={styles.tabBadgeText}>{totalUnread}</Text>
                </View>
              )}
              {tab === "viewed" && (
                <View style={[styles.tabBadge, { backgroundColor: "#F59E0B" }]}>
                  <Ionicons name="lock-closed" size={9} color="#fff" />
                </View>
              )}
            </Pressable>
          ))}
        </View>

        {/* Search (only for chats/favorites) */}
        {activeTab !== "viewed" && (
          <View style={[styles.searchBar, { backgroundColor: colors.input, borderColor: colors.border, marginHorizontal: 16, marginTop: 8, marginBottom: 4 }]}>
            <Ionicons name="search-outline" size={17} color={colors.mutedForeground} />
            <TextInput
              style={[styles.searchInput, { color: colors.foreground }]}
              placeholder="Search conversations..."
              placeholderTextColor={colors.mutedForeground}
              value={search}
              onChangeText={setSearch}
            />
          </View>
        )}
      </View>

      {/* Content */}
      {activeTab === "viewed" ? (
        <FlatList
          data={[]}
          renderItem={() => null}
          ListHeaderComponent={<ViewedMeSection />}
          contentContainerStyle={{ paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 100) }}
        />
      ) : (
        <FlatList
          data={displayList}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ConversationItem item={item} />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 100) }}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Ionicons
                name={activeTab === "favorites" ? "star-outline" : "chatbubbles-outline"}
                size={52}
                color={colors.mutedForeground}
              />
              <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
                {activeTab === "favorites" ? "No favorites yet" : "No messages yet"}
              </Text>
              <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
                {activeTab === "favorites"
                  ? "Long press a conversation to add it to favorites"
                  : "Like someone's profile to start a conversation"}
              </Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerWrap: { borderBottomWidth: 1 },
  titleRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  title: { fontSize: 26, fontFamily: "Inter_700Bold", letterSpacing: -0.5 },
  titleActions: { flexDirection: "row", alignItems: "center", gap: 8 },
  totalUnread: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
  },
  totalUnreadText: { fontSize: 12, fontFamily: "Inter_700Bold", color: "#fff" },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  sectionLabel: { fontSize: 11, fontFamily: "Inter_600SemiBold", textTransform: "uppercase", letterSpacing: 0.6 },
  onlineUser: { alignItems: "center", gap: 6, width: 58 },
  onlineAvatarWrap: { position: "relative" },
  onlineAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    overflow: "hidden",
    borderWidth: 2.5,
  },
  onlineAvatarDot: {
    position: "absolute",
    bottom: 1,
    right: 1,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#22C55E",
    borderWidth: 2,
    borderColor: "#fff",
  },
  onlineName: { fontSize: 11, fontFamily: "Inter_500Medium", textAlign: "center" },
  tabs: { flexDirection: "row", borderBottomWidth: 1, marginTop: 14 },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 5,
  },
  tabText: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  tabBadge: {
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  tabBadgeText: { fontSize: 9, fontFamily: "Inter_700Bold", color: "#fff" },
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
  convItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  avatarWrap: { position: "relative" },
  avatar: { width: 54, height: 54, overflow: "hidden", backgroundColor: "#e0e0e0" },
  onlineDot: {
    position: "absolute",
    bottom: 1,
    right: 1,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#22C55E",
    borderWidth: 2,
    borderColor: "#fff",
  },
  convContent: { flex: 1, gap: 4 },
  convTop: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  nameRow: { flexDirection: "row", alignItems: "center", gap: 5 },
  userName: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  verifiedBadge: { width: 16, height: 16, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  time: { fontSize: 12, fontFamily: "Inter_400Regular" },
  convBottom: { flexDirection: "row", alignItems: "center", gap: 8 },
  lastMessage: { flex: 1, fontSize: 14, fontFamily: "Inter_400Regular" },
  unreadBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 5,
  },
  unreadCount: { fontSize: 11, fontFamily: "Inter_700Bold", color: "#fff" },
  empty: { alignItems: "center", paddingTop: 60, gap: 12, paddingHorizontal: 32 },
  emptyTitle: { fontSize: 18, fontFamily: "Inter_600SemiBold" },
  emptyText: { fontSize: 14, fontFamily: "Inter_400Regular", textAlign: "center", lineHeight: 20 },
  premiumGateBanner: {
    margin: 16,
    borderRadius: 20,
    borderWidth: 1,
    overflow: "hidden",
    minHeight: 200,
  },
  premiumGateContent: {
    alignItems: "center",
    padding: 24,
    gap: 10,
  },
  premiumGateTitle: { fontSize: 18, fontFamily: "Inter_700Bold", textAlign: "center" },
  premiumGateSub: { fontSize: 14, fontFamily: "Inter_400Regular", textAlign: "center", lineHeight: 20 },
  premiumGateBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderRadius: 14,
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginTop: 4,
  },
  premiumGateBtnText: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: "#fff" },
  viewedGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12, paddingHorizontal: 16 },
  viewedCard: { alignItems: "center", gap: 6 },
  viewedAvatarWrap: {
    width: 70,
    height: 70,
    borderRadius: 12,
    overflow: "hidden",
    position: "relative",
    backgroundColor: "#e0e0e0",
    alignItems: "center",
    justifyContent: "center",
  },
  blur: { backgroundColor: "rgba(0,0,0,0.65)" },
  lockIcon: { position: "absolute" },
  viewedName: { fontSize: 12, fontFamily: "Inter_500Medium" },
});
