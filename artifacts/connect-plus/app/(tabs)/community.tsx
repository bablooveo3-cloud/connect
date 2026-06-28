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
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import { MOCK_POSTS, MockPost, getPhotoSource } from "@/data/mockData";
import * as Haptics from "expo-haptics";

export default function CommunityScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [posts, setPosts] = useState(MOCK_POSTS);
  const [sort, setSort] = useState<"newest" | "trending">("newest");

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  function toggleLike(postId: string) {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, isLiked: !p.isLiked, likes: p.isLiked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }

  const sorted = [...posts].sort((a, b) => {
    if (sort === "trending") return b.likes - a.likes;
    return 0;
  });

  function PostItem({ post }: { post: MockPost }) {
    return (
      <View style={[styles.post, { backgroundColor: colors.card, borderColor: colors.border }]}>
        {/* Author row */}
        <View style={styles.postHeader}>
          <View style={[styles.avatar, { backgroundColor: colors.primary + "20" }]}>
            <Image
              source={getPhotoSource(post.user.photoKey)}
              style={StyleSheet.absoluteFill}
              contentFit="cover"
            />
          </View>
          <View style={{ flex: 1 }}>
            <View style={styles.authorRow}>
              <Text style={[styles.authorName, { color: colors.foreground }]}>{post.user.name}</Text>
              {post.user.isVerified && (
                <View style={[styles.verifiedBadge, { backgroundColor: colors.primary }]}>
                  <Ionicons name="checkmark" size={9} color="#fff" />
                </View>
              )}
            </View>
            <Text style={[styles.postMeta, { color: colors.mutedForeground }]}>
              {post.user.gender} · {post.timestamp}
            </Text>
          </View>
          <Pressable style={styles.moreBtn}>
            <Ionicons name="ellipsis-horizontal" size={18} color={colors.mutedForeground} />
          </Pressable>
        </View>

        {/* Content */}
        <Text style={[styles.postContent, { color: colors.foreground }]}>{post.content}</Text>

        {/* Image */}
        {post.photoKey && (
          <View style={[styles.postImage, { borderRadius: colors.radius - 4 }]}>
            <Image
              source={getPhotoSource(post.photoKey)}
              style={StyleSheet.absoluteFill}
              contentFit="cover"
            />
          </View>
        )}

        {/* Actions */}
        <View style={styles.postActions}>
          <Pressable style={styles.actionBtn} onPress={() => toggleLike(post.id)}>
            <Ionicons
              name={post.isLiked ? "heart" : "heart-outline"}
              size={20}
              color={post.isLiked ? "#EF4444" : colors.mutedForeground}
            />
            <Text style={[styles.actionCount, { color: colors.mutedForeground }]}>{post.likes}</Text>
          </Pressable>
          <Pressable style={styles.actionBtn}>
            <Ionicons name="chatbubble-outline" size={19} color={colors.mutedForeground} />
            <Text style={[styles.actionCount, { color: colors.mutedForeground }]}>{post.comments}</Text>
          </Pressable>
          <Pressable style={styles.actionBtn}>
            <Ionicons name="share-social-outline" size={19} color={colors.mutedForeground} />
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={sorted}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PostItem post={item} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 100) },
        ]}
        ListHeaderComponent={
          <View style={[styles.header, { paddingTop: topPad + 12 }]}>
            <View style={styles.headerTop}>
              <Text style={[styles.headerTitle, { color: colors.foreground }]}>Community</Text>
              <Pressable style={[styles.newPostBtn, { backgroundColor: colors.primary }]}>
                <Ionicons name="add" size={20} color="#fff" />
                <Text style={styles.newPostText}>Post</Text>
              </Pressable>
            </View>

            {/* Sort chips */}
            <View style={styles.sortRow}>
              {(["newest", "trending"] as const).map((s) => (
                <Pressable
                  key={s}
                  style={[
                    styles.sortChip,
                    { borderColor: colors.border, backgroundColor: colors.card },
                    sort === s && { backgroundColor: colors.primary, borderColor: colors.primary },
                  ]}
                  onPress={() => setSort(s)}
                >
                  <Ionicons
                    name={s === "trending" ? "flame-outline" : "time-outline"}
                    size={14}
                    color={sort === s ? "#fff" : colors.mutedForeground}
                  />
                  <Text style={[styles.sortChipText, { color: sort === s ? "#fff" : colors.foreground }]}>
                    {s === "newest" ? "Recent" : "Trending"}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  listContent: { gap: 0 },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 12,
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerTitle: { fontSize: 26, fontFamily: "Inter_700Bold" },
  newPostBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 100,
  },
  newPostText: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: "#fff" },
  sortRow: { flexDirection: "row", gap: 8 },
  sortChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
    borderRadius: 100,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  sortChipText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  post: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 20,
    borderWidth: 1,
    overflow: "hidden",
  },
  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 14,
    paddingBottom: 10,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    overflow: "hidden",
  },
  authorRow: { flexDirection: "row", alignItems: "center", gap: 5 },
  authorName: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  verifiedBadge: {
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  postMeta: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  moreBtn: { padding: 6 },
  postContent: {
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    lineHeight: 22,
    paddingHorizontal: 14,
    paddingBottom: 14,
  },
  postImage: {
    height: 200,
    marginHorizontal: 14,
    marginBottom: 14,
    overflow: "hidden",
    backgroundColor: "#e0e0e0",
  },
  postActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    paddingHorizontal: 14,
    paddingBottom: 14,
    paddingTop: 2,
    borderTopWidth: 1,
  },
  actionBtn: { flexDirection: "row", alignItems: "center", gap: 5 },
  actionCount: { fontSize: 14, fontFamily: "Inter_400Regular" },
});
