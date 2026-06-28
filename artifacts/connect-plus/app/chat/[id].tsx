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
} from "react-native";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useColors } from "@/hooks/useColors";
import { MOCK_CONVERSATIONS, MOCK_USERS, MockMessage, getPhotoSource } from "@/data/mockData";
import * as Haptics from "expo-haptics";

const QUICK_REPLIES = ["Hey!", "How are you?", "Want to meet up?", "Sounds fun!"];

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
  const flatListRef = useRef<FlatList>(null);

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const botPad = insets.bottom + (Platform.OS === "web" ? 34 : 0);

  const sendMessage = useCallback((text?: string) => {
    const content = (text ?? inputText).trim();
    if (!content) return;
    const newMsg: MockMessage = {
      id: Date.now().toString(),
      senderId: "me",
      content,
      timestamp: "Just now",
      isRead: false,
    };
    setMessages((prev) => [newMsg, ...prev]);
    if (!text) setInputText("");
    setShowQuickReplies(false);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    // Simulate response after 1.5s
    if (chatUser && Math.random() > 0.3) {
      const responses = [
        "That sounds great!",
        "I'd love that!",
        "Tell me more!",
        "Haha, really?",
        "When are you free?",
      ];
      setTimeout(() => {
        const reply: MockMessage = {
          id: (Date.now() + 1).toString(),
          senderId: chatUser.id,
          content: responses[Math.floor(Math.random() * responses.length)],
          timestamp: "Just now",
          isRead: true,
        };
        setMessages((prev) => [reply, ...prev]);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }, 1500);
    }
  }, [inputText, chatUser]);

  if (!chatUser) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, justifyContent: "center", alignItems: "center" }]}>
        <Text style={{ color: colors.mutedForeground }}>Conversation not found</Text>
      </View>
    );
  }

  function MessageBubble({ msg }: { msg: MockMessage }) {
    const isMe = msg.senderId === "me";
    return (
      <View style={[styles.msgRow, isMe && styles.msgRowMe]}>
        {!isMe && (
          <View style={[styles.msgAvatar, { borderRadius: 16 }]}>
            <Image source={getPhotoSource(chatUser!.photoKey)} style={StyleSheet.absoluteFill} contentFit="cover" />
          </View>
        )}
        <View style={styles.bubbleWrap}>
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
          <Text style={[styles.timestamp, { color: colors.mutedForeground, textAlign: isMe ? "right" : "left" }]}>
            {msg.timestamp}
          </Text>
        </View>
      </View>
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
            <Text style={[styles.headerName, { color: colors.foreground }]}>{chatUser.name}</Text>
            <Text style={[styles.headerStatus, { color: chatUser.isOnline ? "#22C55E" : colors.mutedForeground }]}>
              {chatUser.isOnline ? "Online now" : `Active ${chatUser.lastActive}`}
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
          messages.length === 0 ? (
            <View style={styles.emptyChat}>
              <View style={[styles.emptyChatAvatar, { borderRadius: 36, borderColor: colors.primary }]}>
                <Image source={getPhotoSource(chatUser.photoKey)} style={StyleSheet.absoluteFill} contentFit="cover" />
              </View>
              <Text style={[styles.emptyChatName, { color: colors.foreground }]}>{chatUser.name}</Text>
              <Text style={[styles.emptyChatSub, { color: colors.mutedForeground }]}>
                Start a conversation with {chatUser.name}
              </Text>
            </View>
          ) : null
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
        <Pressable style={[styles.attachBtn, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Ionicons name="add" size={20} color={colors.foreground} />
        </Pressable>

        <View style={[styles.inputBar, { backgroundColor: colors.input, borderColor: colors.border }]}>
          <TextInput
            style={[styles.input, { color: colors.foreground }]}
            placeholder={`Message ${chatUser.name}...`}
            placeholderTextColor={colors.mutedForeground}
            value={inputText}
            onChangeText={setInputText}
            multiline
            maxLength={500}
          />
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
          <Ionicons name="send" size={18} color={inputText.trim() ? "#fff" : colors.mutedForeground} />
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
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#22C55E",
    borderWidth: 2,
    borderColor: "#fff",
  },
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
  msgRow: { flexDirection: "row", alignItems: "flex-end", gap: 8, maxWidth: "80%" },
  msgRowMe: { alignSelf: "flex-end", flexDirection: "row-reverse" },
  msgAvatar: { width: 32, height: 32, overflow: "hidden" },
  bubbleWrap: { gap: 3 },
  bubble: {
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 10,
    maxWidth: 280,
  },
  bubbleText: { fontSize: 15, fontFamily: "Inter_400Regular", lineHeight: 22 },
  timestamp: { fontSize: 11, fontFamily: "Inter_400Regular", paddingHorizontal: 4 },
  emptyChat: { alignItems: "center", paddingTop: 40, paddingBottom: 20, gap: 10 },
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
  quickReplyText: { fontSize: 14, fontFamily: "Inter_500Medium" },
  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    paddingHorizontal: 12,
    paddingTop: 10,
    borderTopWidth: 1,
  },
  attachBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  inputBar: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 22,
    paddingHorizontal: 14,
    paddingVertical: 8,
    maxHeight: 120,
  },
  input: {
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    lineHeight: 22,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
});
