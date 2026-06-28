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
import { useColors } from "@/hooks/useColors";
import { MOCK_CONVERSATIONS, MockConversation, getPhotoSource } from "@/data/mockData";

export default function MessagesScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState("");

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  const filtered = MOCK_CONVERSATIONS.filter((c) =>
    c.user.name.toLowerCase().includes(search.toLowerCase())
  );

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
        <View style={styles.avatarContainer}>
          <View style={[styles.avatar, { borderRadius: 26 }]}>
            <Image
              source={getPhotoSource(item.user.photoKey)}
              style={StyleSheet.absoluteFill}
              contentFit="cover"
            />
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
                item.unread > 0 && styles.boldMessage,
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
        contentContainerStyle={{
          paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 100),
        }}
        ListHeaderComponent={
          <View style={[styles.header, { paddingTop: topPad + 12 }]}>
            <Text style={[styles.headerTitle, { color: colors.foreground }]}>Messages</Text>
            <View style={[styles.searchBar, { backgroundColor: colors.input, borderColor: colors.border }]}>
              <Ionicons name="search-outline" size={18} color={colors.mutedForeground} />
              <TextInput
                style={[styles.searchInput, { color: colors.foreground }]}
                placeholder="Search conversations..."
                placeholderTextColor={colors.mutedForeground}
                value={search}
                onChangeText={setSearch}
              />
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="chatbubbles-outline" size={48} color={colors.mutedForeground} />
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>No messages yet</Text>
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
              Start a conversation from the Nearby tab
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 14,
  },
  headerTitle: { fontSize: 26, fontFamily: "Inter_700Bold" },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 11,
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
  avatarContainer: { position: "relative" },
  avatar: {
    width: 52,
    height: 52,
    overflow: "hidden",
    backgroundColor: "#e0e0e0",
  },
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
  convContent: { flex: 1 },
  convTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  nameRow: { flexDirection: "row", alignItems: "center", gap: 5 },
  userName: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  verifiedBadge: {
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  time: { fontSize: 12, fontFamily: "Inter_400Regular" },
  convBottom: { flexDirection: "row", alignItems: "center", gap: 8 },
  lastMessage: { flex: 1, fontSize: 14, fontFamily: "Inter_400Regular" },
  boldMessage: { fontFamily: "Inter_500Medium" },
  unreadBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 5,
  },
  unreadCount: { fontSize: 11, fontFamily: "Inter_700Bold", color: "#fff" },
  empty: {
    alignItems: "center",
    paddingTop: 80,
    gap: 12,
    paddingHorizontal: 32,
  },
  emptyTitle: { fontSize: 18, fontFamily: "Inter_600SemiBold" },
  emptyText: { fontSize: 14, fontFamily: "Inter_400Regular", textAlign: "center" },
});
