import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Platform,
  TextInput,
} from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useColors } from "@/hooks/useColors";
import { MOCK_CONVERSATIONS, MOCK_USERS, MockConversation, getPhotoSource } from "@/data/mockData";

export default function MessagesScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState("");

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  const filtered = MOCK_CONVERSATIONS.filter((c) =>
    c.user.name.toLowerCase().includes(search.toLowerCase())
  );

  const onlineUsers = MOCK_USERS.filter((u) => u.isOnline).slice(0, 6);

  function ConversationItem({ item }: { item: MockConversation }) {
    return (
      <Pressable
        style={({ pressed }) => [
          styles.convItem,
          { borderBottomColor: colors.border },
          pressed && { backgroundColor: colors.card },
        ]}
        onPress={() => router.push(`/chat/${item.id}`)}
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
            </View>
            <Text style={[styles.time, { color: colors.mutedForeground }]}>{item.lastMessageTime}</Text>
          </View>
          <View style={styles.convBottom}>
            <Text
              style={[
                styles.lastMessage,
                { color: item.unread > 0 ? colors.foreground : colors.mutedForeground },
                item.unread > 0 && { fontFamily: "Inter_500Medium" },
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

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ConversationItem item={item} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 100) }}
        ListHeaderComponent={
          <View style={{ paddingTop: topPad + 14, paddingBottom: 4 }}>
            {/* Title */}
            <View style={[styles.titleRow, { paddingHorizontal: 16, paddingBottom: 14 }]}>
              <Text style={[styles.title, { color: colors.foreground }]}>Messages</Text>
              <Pressable style={[styles.newChatBtn, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <Ionicons name="create-outline" size={20} color={colors.foreground} />
              </Pressable>
            </View>

            {/* Online now row */}
            <View style={{ paddingLeft: 16, marginBottom: 16 }}>
              <Text style={[styles.sectionLabel, { color: colors.mutedForeground, paddingBottom: 12 }]}>
                Online Now
              </Text>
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

            {/* Search */}
            <View style={[styles.searchBar, { backgroundColor: colors.input, borderColor: colors.border, marginHorizontal: 16, marginBottom: 8 }]}>
              <Ionicons name="search-outline" size={17} color={colors.mutedForeground} />
              <TextInput
                style={[styles.searchInput, { color: colors.foreground }]}
                placeholder="Search conversations..."
                placeholderTextColor={colors.mutedForeground}
                value={search}
                onChangeText={setSearch}
              />
            </View>

            {filtered.length > 0 && (
              <Text style={[styles.sectionLabel, { color: colors.mutedForeground, paddingHorizontal: 16, paddingTop: 8 }]}>
                All Messages
              </Text>
            )}
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="chatbubbles-outline" size={52} color={colors.mutedForeground} />
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>No messages yet</Text>
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
              Like someone's profile to start a conversation
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  titleRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  title: { fontSize: 28, fontFamily: "Inter_700Bold", letterSpacing: -0.5 },
  newChatBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  sectionLabel: { fontSize: 12, fontFamily: "Inter_600SemiBold", textTransform: "uppercase", letterSpacing: 0.6 },
  onlineUser: { alignItems: "center", gap: 6, width: 60 },
  onlineAvatarWrap: { position: "relative" },
  onlineAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    overflow: "hidden",
    borderWidth: 2.5,
  },
  onlineAvatarDot: {
    position: "absolute",
    bottom: 1,
    right: 1,
    width: 13,
    height: 13,
    borderRadius: 7,
    backgroundColor: "#22C55E",
    borderWidth: 2,
    borderColor: "#fff",
  },
  onlineName: { fontSize: 12, fontFamily: "Inter_500Medium", textAlign: "center" },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  searchInput: { flex: 1, fontSize: 15, fontFamily: "Inter_400Regular" },
  // Conversation item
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
    width: 13,
    height: 13,
    borderRadius: 7,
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
});
