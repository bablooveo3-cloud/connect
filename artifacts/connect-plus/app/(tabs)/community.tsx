import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Platform,
  Modal,
  TouchableOpacity,
  TextInput,
  Share,
  Alert,
  KeyboardAvoidingView,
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
  const [newPostVisible, setNewPostVisible] = useState(false);
  const [newPostText, setNewPostText] = useState("");
  const [commentVisible, setCommentVisible] = useState<string | null>(null);
  const [commentText, setCommentText] = useState("");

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

  async function handleShare(post: MockPost) {
    try {
      await Share.share({
        message: `${post.user.name} on Connect+: "${post.content}"`,
        title: "Connect+ Community",
      });
    } catch {
      // ignore
    }
  }

  function submitPost() {
    if (!newPostText.trim()) return;
    const newPost: MockPost = {
      id: `p${Date.now()}`,
      user: {
        id: "me",
        name: "Alex",
        age: 26,
        photoKey: "placeholder_1",
        gender: "Non-binary",
        pronouns: "they/them",
        bio: "",
        interests: [],
        goals: [],
        distance: 0,
        isOnline: true,
        isVerified: true,
        lastActive: "now",
      },
      content: newPostText.trim(),
      likes: 0,
      comments: 0,
      isLiked: false,
      timestamp: "just now",
    };
    setPosts((prev) => [newPost, ...prev]);
    setNewPostText("");
    setNewPostVisible(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }

  function submitComment(postId: string) {
    if (!commentText.trim()) return;
    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, comments: p.comments + 1 } : p))
    );
    setCommentText("");
    setCommentVisible(null);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }

  const sorted = [...posts].sort((a, b) =>
    sort === "trending" ? b.likes - a.likes : 0
  );

  function PostItem({ post }: { post: MockPost }) {
    return (
      <View style={[styles.post, { backgroundColor: colors.card, borderColor: colors.border }]}>
        {/* Header */}
        <View style={styles.postHeader}>
          <View style={[styles.avatar, { borderRadius: 22 }]}>
            <Image source={getPhotoSource(post.user.photoKey)} style={StyleSheet.absoluteFill} contentFit="cover" />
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
          <Pressable
            style={styles.moreBtn}
            onPress={() =>
              Alert.alert("Post Options", undefined, [
                { text: "Report Post", style: "destructive" },
                { text: "Hide Post", onPress: () => setPosts((prev) => prev.filter((p) => p.id !== post.id)) },
                { text: "Cancel", style: "cancel" },
              ])
            }
          >
            <Ionicons name="ellipsis-horizontal" size={18} color={colors.mutedForeground} />
          </Pressable>
        </View>

        {/* Content */}
        <Text style={[styles.postContent, { color: colors.foreground }]}>{post.content}</Text>

        {/* Image */}
        {post.photoKey && (
          <View style={[styles.postImage, { borderRadius: 12 }]}>
            <Image source={getPhotoSource(post.photoKey)} style={StyleSheet.absoluteFill} contentFit="cover" />
          </View>
        )}

        {/* Stats row */}
        <View style={[styles.statsRow, { borderTopColor: colors.border }]}>
          <Text style={[styles.statText, { color: colors.mutedForeground }]}>
            {post.likes} likes · {post.comments} comments
          </Text>
        </View>

        {/* Actions */}
        <View style={[styles.actions, { borderTopColor: colors.border }]}>
          <Pressable
            style={styles.actionBtn}
            onPress={() => toggleLike(post.id)}
          >
            <Ionicons
              name={post.isLiked ? "heart" : "heart-outline"}
              size={21}
              color={post.isLiked ? "#EF4444" : colors.mutedForeground}
            />
            <Text style={[styles.actionLabel, { color: post.isLiked ? "#EF4444" : colors.mutedForeground }]}>
              Like
            </Text>
          </Pressable>

          <Pressable
            style={styles.actionBtn}
            onPress={() => { setCommentVisible(post.id); setCommentText(""); }}
          >
            <Ionicons name="chatbubble-outline" size={20} color={colors.mutedForeground} />
            <Text style={[styles.actionLabel, { color: colors.mutedForeground }]}>Comment</Text>
          </Pressable>

          <Pressable style={styles.actionBtn} onPress={() => handleShare(post)}>
            <Ionicons name="arrow-redo-outline" size={20} color={colors.mutedForeground} />
            <Text style={[styles.actionLabel, { color: colors.mutedForeground }]}>Share</Text>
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
        contentContainerStyle={{ paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 100) }}
        ListHeaderComponent={
          <View style={[styles.header, { paddingTop: topPad + 14 }]}>
            <View style={styles.headerTop}>
              <Text style={[styles.headerTitle, { color: colors.foreground }]}>Community</Text>
              <Pressable
                style={[styles.newPostBtn, { backgroundColor: colors.primary }]}
                onPress={() => setNewPostVisible(true)}
              >
                <Ionicons name="add" size={18} color="#fff" />
                <Text style={styles.newPostText}>Post</Text>
              </Pressable>
            </View>

            {/* New post preview box */}
            <Pressable
              style={[styles.newPostPreview, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => setNewPostVisible(true)}
            >
              <View style={[styles.previewAvatar, { borderRadius: 20 }]}>
                <Image source={getPhotoSource("placeholder_1")} style={StyleSheet.absoluteFill} contentFit="cover" />
              </View>
              <Text style={[styles.previewPlaceholder, { color: colors.mutedForeground }]}>
                Share something with the community...
              </Text>
            </Pressable>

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

      {/* New Post Modal */}
      <Modal visible={newPostVisible} transparent animationType="slide" onRequestClose={() => setNewPostVisible(false)}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
          <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setNewPostVisible(false)} />
          <View style={[styles.postSheet, { backgroundColor: colors.card, paddingBottom: insets.bottom + 20 }]}>
            <View style={[styles.sheetHandle, { backgroundColor: colors.border }]} />
            <View style={styles.postSheetHeader}>
              <Pressable onPress={() => setNewPostVisible(false)}>
                <Text style={[styles.cancelText, { color: colors.mutedForeground }]}>Cancel</Text>
              </Pressable>
              <Text style={[styles.sheetTitle, { color: colors.foreground }]}>New Post</Text>
              <Pressable
                style={[styles.publishBtn, { backgroundColor: colors.primary }, !newPostText.trim() && { opacity: 0.4 }]}
                onPress={submitPost}
                disabled={!newPostText.trim()}
              >
                <Text style={styles.publishBtnText}>Publish</Text>
              </Pressable>
            </View>

            <View style={styles.postComposer}>
              <View style={[styles.composerAvatar, { borderRadius: 22 }]}>
                <Image source={getPhotoSource("placeholder_1")} style={StyleSheet.absoluteFill} contentFit="cover" />
              </View>
              <TextInput
                style={[styles.composerInput, { color: colors.foreground }]}
                placeholder="What's on your mind?"
                placeholderTextColor={colors.mutedForeground}
                value={newPostText}
                onChangeText={setNewPostText}
                multiline
                autoFocus
                maxLength={500}
              />
            </View>

            <View style={[styles.composerFooter, { borderTopColor: colors.border }]}>
              <Ionicons name="image-outline" size={22} color={colors.mutedForeground} />
              <Text style={[styles.charCount, { color: colors.mutedForeground }]}>
                {newPostText.length}/500
              </Text>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* Comment Modal */}
      <Modal visible={!!commentVisible} transparent animationType="slide" onRequestClose={() => setCommentVisible(null)}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
          <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setCommentVisible(null)} />
          <View style={[styles.commentSheet, { backgroundColor: colors.card, paddingBottom: insets.bottom + 12 }]}>
            <View style={[styles.sheetHandle, { backgroundColor: colors.border }]} />
            <Text style={[styles.sheetTitle, { color: colors.foreground, marginBottom: 16 }]}>Add a comment</Text>
            <View style={[styles.commentInputRow, { borderColor: colors.border, backgroundColor: colors.input }]}>
              <TextInput
                style={[styles.commentInput, { color: colors.foreground }]}
                placeholder="Write something kind..."
                placeholderTextColor={colors.mutedForeground}
                value={commentText}
                onChangeText={setCommentText}
                multiline
                autoFocus
              />
              <Pressable
                style={[styles.sendBtn, { backgroundColor: colors.primary }, !commentText.trim() && { opacity: 0.4 }]}
                onPress={() => commentVisible && submitComment(commentVisible)}
                disabled={!commentText.trim()}
              >
                <Ionicons name="send" size={16} color="#fff" />
              </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 16, paddingBottom: 14, gap: 12 },
  headerTop: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  headerTitle: { fontSize: 28, fontFamily: "Inter_700Bold", letterSpacing: -0.5 },
  newPostBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 100,
  },
  newPostText: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: "#fff" },
  newPostPreview: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
  },
  previewAvatar: { width: 38, height: 38, overflow: "hidden" },
  previewPlaceholder: { fontSize: 14, fontFamily: "Inter_400Regular", flex: 1 },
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
  // Post card
  post: {
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 20,
    borderWidth: 1,
    overflow: "hidden",
  },
  postHeader: { flexDirection: "row", alignItems: "center", gap: 10, padding: 14, paddingBottom: 10 },
  avatar: { width: 44, height: 44, overflow: "hidden" },
  authorRow: { flexDirection: "row", alignItems: "center", gap: 5 },
  authorName: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  verifiedBadge: { width: 16, height: 16, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  postMeta: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  moreBtn: { padding: 6 },
  postContent: {
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    lineHeight: 23,
    paddingHorizontal: 14,
    paddingBottom: 14,
  },
  postImage: {
    height: 220,
    marginHorizontal: 14,
    marginBottom: 14,
    overflow: "hidden",
    backgroundColor: "#1a1a2e",
  },
  statsRow: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderTopWidth: 1,
  },
  statText: { fontSize: 13, fontFamily: "Inter_400Regular" },
  actions: {
    flexDirection: "row",
    borderTopWidth: 1,
  },
  actionBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 12,
  },
  actionLabel: { fontSize: 14, fontFamily: "Inter_500Medium" },
  // Modals
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)" },
  postSheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 16,
    paddingTop: 12,
    minHeight: 280,
  },
  sheetHandle: { width: 40, height: 4, borderRadius: 2, alignSelf: "center", marginBottom: 16 },
  postSheetHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 16 },
  sheetTitle: { fontSize: 18, fontFamily: "Inter_700Bold" },
  cancelText: { fontSize: 15, fontFamily: "Inter_400Regular" },
  publishBtn: { borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8 },
  publishBtnText: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: "#fff" },
  postComposer: { flexDirection: "row", gap: 12, alignItems: "flex-start" },
  composerAvatar: { width: 44, height: 44, overflow: "hidden" },
  composerInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: "Inter_400Regular",
    lineHeight: 24,
    minHeight: 80,
    textAlignVertical: "top",
  },
  composerFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 12,
    marginTop: 12,
    borderTopWidth: 1,
  },
  charCount: { fontSize: 13, fontFamily: "Inter_400Regular" },
  commentSheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  commentInputRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 10,
    borderWidth: 1,
    borderRadius: 16,
    paddingLeft: 14,
    paddingRight: 8,
    paddingVertical: 8,
  },
  commentInput: { flex: 1, fontSize: 15, fontFamily: "Inter_400Regular", maxHeight: 120 },
  sendBtn: { width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center" },
});
