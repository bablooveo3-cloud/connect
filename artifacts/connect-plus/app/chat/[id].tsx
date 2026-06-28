import React, { useState, useRef, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  TextInput,
  Platform,
  KeyboardAvoidingView,
  Alert,
  Animated,
} from "react-native";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import { MOCK_CONVERSATIONS, MOCK_USERS, MockMessage, getPhotoSource } from "@/data/mockData";
import * as Haptics from "expo-haptics";

const QUICK_REPLIES = ["Hey! 👋", "How are you?", "You're cute 😊", "Want to meet up?", "What are you up to?"];
const EMOJI_REACTIONS = ["❤️", "😂", "😮", "👏", "🔥", "👍"];

export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();

  const conversation = MOCK_CONVERSATIONS.find((c) => c.id === id);
  const convUserId = id?.replace("conv-", "");
  const fallbackUser = MOCK_USERS.find((u) => u.id === convUserId);
  const chatUser = conversation?.user ?? fallbackUser;

  const [messages, setMessages] = useState<MockMessage[]>(
    conversation?.messages ? [...conversation.messages].reverse() : []
  );
  const [inputText, setInputText] = useState("");
  const [showQuickReplies, setShowQuickReplies] = useState(!conversation?.messages?.length);
  const [isTyping, setIsTyping] = useState(false);
  const [reactionTarget, setReactionTarget] = useState<string | null>(null);
  const [messageReactions, setMessageReactions] = useState<Record<string, string[]>>({});
  const flatListRef = useRef<FlatList>(null);
  const typingOpacity = useRef(new Animated.Value(0)).current;

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const botPad = insets.bottom + (Platform.OS === "web" ? 34 : 0);

  function showTyping() {
    setIsTyping(true);
    Animated.sequence([
      Animated.timing(typingOpacity, { toValue: 1, duration: 200, useNativeDriver: true }),
      Animated.delay(1200),
      Animated.timing(typingOpacity, { toValue: 0, duration: 200, useNativeDriver: true }),
    ]).start(() => setIsTyping(false));
  }

  const sendMessage = useCallback((text?: string) => {
    const content = (text ?? inputText).trim();
    if (!content) return;
    const newMsg: MockMessage = {
      id: Date.now().toString(),
      senderId: "me",
      content,
      timestamp: "Just now",
      isRead: false,
      type: "text",
    };
    setMessages((prev) => [newMsg, ...prev]);
    if (!text) setInputText("");
    setShowQuickReplies(false);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    if (chatUser && Math.random() > 0.3) {
      showTyping();
      const responses = [
        "That sounds great! 😊",
        "I'd love that!",
        "Tell me more!",
        "Haha, really? 😂",
        "When are you free?",
        "You seem really interesting!",
        "Same! We should hang out",
      ];
      setTimeout(() => {
        const reply: MockMessage = {
          id: (Date.now() + 1).toString(),
          senderId: chatUser.id,
          content: responses[Math.floor(Math.random() * responses.length)],
          timestamp: "Just now",
          isRead: true,
          type: "text",
        };
        setMessages((prev) => [reply, ...prev]);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }, 1800);
    }
  }, [inputText, chatUser]);

  function handleSendTap() {
    if (!chatUser) return;
    const tapMsg: MockMessage = {
      id: Date.now().toString(),
      senderId: "me",
      content: "👋 Tapped you",
      timestamp: "Just now",
      isRead: false,
      type: "tap",
    };
    setMessages((prev) => [tapMsg, ...prev]);
    setShowQuickReplies(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert("👋 Tap sent!", `${chatUser.name} will be notified.`);
  }

  function addReaction(msgId: string, emoji: string) {
    setMessageReactions((prev) => {
      const existing = prev[msgId] ?? [];
      if (existing.includes(emoji)) {
        return { ...prev, [msgId]: existing.filter((e) => e !== emoji) };
      }
      return { ...prev, [msgId]: [...existing, emoji] };
    });
    setReactionTarget(null);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }

  if (!chatUser) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, justifyContent: "center", alignItems: "center" }]}>
        <Text style={{ color: colors.mutedForeground }}>Conversation not found</Text>
      </View>
    );
  }

  function MessageBubble({ msg }: { msg: MockMessage }) {
    const isMe = msg.senderId === "me";
    const isTap = msg.type === "tap";
    const reactions = messageReactions[msg.id] ?? msg.reactions ?? [];

    return (
      <Pressable
        onLongPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          setReactionTarget(msg.id);
        }}
      >
        <View style={[styles.msgRow, isMe && styles.msgRowMe]}>
          {!isMe && (
            <View style={[styles.msgAvatar, { borderRadius: 16 }]}>
              <Image source={getPhotoSource(chatUser!.photoKey)} style={StyleSheet.absoluteFill} contentFit="cover" />
            </View>
          )}
          <View style={styles.bubbleWrap}>
            {isTap ? (
              <View style={[styles.tapBubble, { backgroundColor: colors.primary + "20", borderColor: colors.primary }]}>
                <Text style={[styles.tapText, { color: colors.primary }]}>{msg.content}</Text>
              </View>
            ) : (
              <View
                style={[
                  styles.bubble,
                  isMe
                    ? { backgroundColor: colors.primary, borderBottomRightRadius: 4 }
                    : { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1, borderBottomLeftRadius: 4 },
                ]}
              >
                <Text style={[styles.bubbleText, { color: isMe ? "#fff" : colors.foreground }]}>
                  {msg.content}
                </Text>
              </View>
            )}

            {/* Reactions */}
            {reactions.length > 0 && (
              <View style={[styles.reactionsRow, isMe && { justifyContent: "flex-end" }]}>
                {reactions.map((r, i) => (
                  <View key={i} style={[styles.reactionPill, { backgroundColor: colors.card, borderColor: colors.border }]}>
                    <Text style={styles.reactionEmoji}>{r}</Text>
                  </View>
                ))}
              </View>
            )}

            <View style={[styles.msgMeta, isMe && { alignItems: "flex-end" }]}>
              <Text style={[styles.timestamp, { color: colors.mutedForeground }]}>
                {msg.timestamp}
              </Text>
              {isMe && (
                <Ionicons
                  name={msg.isRead ? "checkmark-done" : "checkmark"}
                  size={13}
                  color={msg.isRead ? colors.primary : colors.mutedForeground}
                />
              )}
            </View>
          </View>
        </View>

        {/* Reaction picker */}
        {reactionTarget === msg.id && (
          <View style={[styles.reactionPicker, {
            backgroundColor: colors.card,
            borderColor: colors.border,
            alignSelf: isMe ? "flex-end" : "flex-start",
            marginLeft: isMe ? 0 : 42,
            marginRight: isMe ? 0 : 0,
          }]}>
            {EMOJI_REACTIONS.map((e) => (
              <Pressable key={e} onPress={() => addReaction(msg.id, e)} style={styles.reactionBtn}>
                <Text style={styles.reactionPickerEmoji}>{e}</Text>
              </Pressable>
            ))}
            <Pressable onPress={() => setReactionTarget(null)} style={styles.reactionBtn}>
              <Ionicons name="close" size={18} color={colors.mutedForeground} />
            </Pressable>
          </View>
        )}
      </Pressable>
    );
  }

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={0}
    >
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 12, backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={colors.foreground} />
        </Pressable>

        <Pressable style={styles.headerUser} onPress={() => router.push(`/profile/${chatUser.id}`)}>
          <View style={styles.headerAvatarWrap}>
            <View style={[styles.headerAvatar, { borderRadius: 22 }]}>
              <Image source={getPhotoSource(chatUser.photoKey)} style={StyleSheet.absoluteFill} contentFit="cover" />
            </View>
            {chatUser.isOnline && <View style={styles.onlineDot} />}
          </View>
          <View>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
              <Text style={[styles.headerName, { color: colors.foreground }]}>{chatUser.name}</Text>
              {chatUser.isVerified && (
                <View style={[styles.verifiedBadge, { backgroundColor: colors.primary }]}>
                  <Ionicons name="checkmark" size={9} color="#fff" />
                </View>
              )}
            </View>
            <Text style={[styles.headerStatus, { color: chatUser.isOnline ? "#22C55E" : colors.mutedForeground }]}>
              {isTyping ? "typing..." : chatUser.isOnline ? "Online now" : `Active ${chatUser.lastActive}`}
            </Text>
          </View>
        </Pressable>

        <View style={styles.headerActions}>
          <Pressable
            style={[styles.headerActionBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => router.push(`/profile/${chatUser.id}`)}
          >
            <Ionicons name="person-outline" size={18} color={colors.foreground} />
          </Pressable>
          <Pressable
            style={[styles.headerActionBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() =>
              Alert.alert("Chat Options", undefined, [
                { text: "View Profile", onPress: () => router.push(`/profile/${chatUser.id}`) },
                { text: "Block user", style: "destructive", onPress: () => router.back() },
                { text: "Report", onPress: () => Alert.alert("Reported", "Thank you.") },
                { text: "Cancel", style: "cancel" },
              ])
            }
          >
            <Ionicons name="ellipsis-horizontal" size={18} color={colors.foreground} />
          </Pressable>
        </View>
      </View>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MessageBubble msg={item} />}
        inverted
        contentContainerStyle={styles.messageList}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive"
        ListFooterComponent={
          <>
            {isTyping && (
              <Animated.View style={[styles.typingRow, { opacity: typingOpacity }]}>
                <View style={[styles.typingAvatar, { borderRadius: 14 }]}>
                  <Image source={getPhotoSource(chatUser.photoKey)} style={StyleSheet.absoluteFill} contentFit="cover" />
                </View>
                <View style={[styles.typingBubble, { backgroundColor: colors.card, borderColor: colors.border }]}>
                  <Text style={[styles.typingDots, { color: colors.mutedForeground }]}>● ● ●</Text>
                </View>
              </Animated.View>
            )}
            {messages.length === 0 && (
              <View style={styles.emptyChat}>
                <View style={[styles.emptyChatAvatar, { borderRadius: 36, borderColor: colors.primary }]}>
                  <Image source={getPhotoSource(chatUser.photoKey)} style={StyleSheet.absoluteFill} contentFit="cover" />
                </View>
                <Text style={[styles.emptyChatName, { color: colors.foreground }]}>{chatUser.name}</Text>
                {chatUser.distance !== undefined && (
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                    <Ionicons name="location-outline" size={13} color={colors.mutedForeground} />
                    <Text style={[styles.emptyChatSub, { color: colors.mutedForeground }]}>
                      {chatUser.distance < 1 ? `${Math.round(chatUser.distance * 1000)}m away` : `${chatUser.distance}km away`}
                    </Text>
                  </View>
                )}
                <Text style={[styles.emptyChatSub, { color: colors.mutedForeground, marginTop: 6 }]}>
                  Start a conversation with {chatUser.name.split(" ")[0]}
                </Text>
              </View>
            )}
          </>
        }
      />

      {/* Quick replies */}
      {showQuickReplies && (
        <View style={[styles.quickReplies, { borderTopColor: colors.border }]}>
          <FlatList
            horizontal
            data={QUICK_REPLIES}
            keyExtractor={(q) => q}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 14, gap: 8 }}
            renderItem={({ item }) => (
              <Pressable
                style={[styles.quickReply, { borderColor: colors.primary, backgroundColor: colors.primary + "12" }]}
                onPress={() => sendMessage(item)}
              >
                <Text style={[styles.quickReplyText, { color: colors.primary }]}>{item}</Text>
              </Pressable>
            )}
          />
        </View>
      )}

      {/* Input */}
      <View style={[styles.inputContainer, { backgroundColor: colors.background, borderTopColor: colors.border, paddingBottom: botPad + 8 }]}>
        {/* Tap button */}
        <Pressable
          style={[styles.tapBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
          onPress={handleSendTap}
        >
          <Text style={styles.tapBtnText}>👋</Text>
        </Pressable>

        <View style={[styles.inputBar, { backgroundColor: colors.input, borderColor: colors.border }]}>
          <TextInput
            style={[styles.input, { color: colors.foreground }]}
            placeholder={`Message ${chatUser.name.split(" ")[0]}...`}
            placeholderTextColor={colors.mutedForeground}
            value={inputText}
            onChangeText={setInputText}
            multiline
            maxLength={500}
          />
          {/* Emoji button */}
          <Pressable style={styles.emojiBtn}>
            <Ionicons name="happy-outline" size={20} color={colors.mutedForeground} />
          </Pressable>
        </View>

        <Pressable
          style={[
            styles.sendBtn,
            { backgroundColor: colors.primary },
            !inputText.trim() && { backgroundColor: colors.muted },
          ]}
          onPress={() => sendMessage()}
          disabled={!inputText.trim()}
        >
          <Ionicons name="send" size={17} color={inputText.trim() ? "#fff" : colors.mutedForeground} />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  backBtn: { padding: 6 },
  headerUser: { flex: 1, flexDirection: "row", alignItems: "center", gap: 10 },
  headerAvatarWrap: { position: "relative" },
  headerAvatar: { width: 44, height: 44, overflow: "hidden" },
  onlineDot: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: "#22C55E",
    borderWidth: 2,
    borderColor: "#fff",
  },
  verifiedBadge: { width: 15, height: 15, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  headerName: { fontSize: 16, fontFamily: "Inter_600SemiBold" },
  headerStatus: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 1 },
  headerActions: { flexDirection: "row", gap: 8 },
  headerActionBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  messageList: { paddingHorizontal: 14, paddingBottom: 14, paddingTop: 14, gap: 10 },
  msgRow: { flexDirection: "row", alignItems: "flex-end", gap: 8, maxWidth: "80%", marginBottom: 2 },
  msgRowMe: { alignSelf: "flex-end", flexDirection: "row-reverse" },
  msgAvatar: { width: 28, height: 28, overflow: "hidden" },
  bubbleWrap: { gap: 3, maxWidth: 280 },
  bubble: {
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  tapBubble: {
    borderRadius: 20,
    borderWidth: 1.5,
    paddingHorizontal: 16,
    paddingVertical: 10,
    alignSelf: "flex-start",
  },
  tapText: { fontSize: 14, fontFamily: "Inter_500Medium" },
  bubbleText: { fontSize: 15, fontFamily: "Inter_400Regular", lineHeight: 22 },
  msgMeta: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 4 },
  timestamp: { fontSize: 11, fontFamily: "Inter_400Regular" },
  reactionsRow: {
    flexDirection: "row",
    gap: 4,
    marginTop: 2,
    flexWrap: "wrap",
  },
  reactionPill: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  reactionEmoji: { fontSize: 14 },
  reactionPicker: {
    flexDirection: "row",
    borderRadius: 24,
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 6,
    gap: 4,
    marginVertical: 4,
    alignSelf: "flex-start",
  },
  reactionBtn: { padding: 4 },
  reactionPickerEmoji: { fontSize: 22 },
  typingRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    marginBottom: 8,
  },
  typingAvatar: { width: 28, height: 28, overflow: "hidden" },
  typingBubble: {
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomLeftRadius: 4,
  },
  typingDots: { fontSize: 11, letterSpacing: 3 },
  emptyChat: { alignItems: "center", paddingTop: 40, paddingBottom: 20, gap: 8 },
  emptyChatAvatar: {
    width: 72,
    height: 72,
    overflow: "hidden",
    borderWidth: 2.5,
  },
  emptyChatName: { fontSize: 18, fontFamily: "Inter_600SemiBold", marginTop: 4 },
  emptyChatSub: { fontSize: 14, fontFamily: "Inter_400Regular" },
  quickReplies: { paddingVertical: 10, borderTopWidth: 1 },
  quickReply: {
    borderWidth: 1.5,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  quickReplyText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    paddingHorizontal: 12,
    paddingTop: 10,
    borderTopWidth: 1,
  },
  tapBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  tapBtnText: { fontSize: 20 },
  inputBar: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 22,
    paddingHorizontal: 14,
    paddingRight: 8,
    paddingVertical: 8,
    maxHeight: 120,
    flexDirection: "row",
    alignItems: "flex-end",
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    lineHeight: 22,
  },
  emojiBtn: { padding: 4, marginLeft: 4 },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
});
