import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Platform,
  Alert,
} from "react-native";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useColors } from "@/hooks/useColors";
import { MOCK_USERS, MOCK_CONVERSATIONS, getPhotoSource } from "@/data/mockData";
import * as Haptics from "expo-haptics";

export default function ProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [liked, setLiked] = useState(false);
  const [blocked, setBlocked] = useState(false);

  const user = MOCK_USERS.find((u) => u.id === id);
  const existingConv = MOCK_CONVERSATIONS.find((c) => c.user.id === id);

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const botPad = insets.bottom + (Platform.OS === "web" ? 34 : 20);

  if (!user || blocked) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, justifyContent: "center", alignItems: "center" }]}>
        <Ionicons name="person-remove-outline" size={48} color={colors.mutedForeground} />
        <Text style={[styles.notFoundText, { color: colors.mutedForeground }]}>
          {blocked ? "User blocked" : "Profile not found"}
        </Text>
        <Pressable style={[styles.backLink, { backgroundColor: colors.card }]} onPress={() => router.back()}>
          <Text style={[styles.backLinkText, { color: colors.foreground }]}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  function handleLike() {
    const wasLiked = liked;
    setLiked(!wasLiked);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (!wasLiked) {
      Alert.alert(
        `You liked ${user!.name}!`,
        user!.isOnline ? `${user!.name} is online — send them a message!` : "We'll let them know.",
        [
          { text: "Send Message", onPress: handleMessage },
          { text: "Maybe Later", style: "cancel" },
        ]
      );
    }
  }

  function handleMessage() {
    const convId = existingConv ? existingConv.id : `conv-${user!.id}`;
    router.push(`/chat/${convId}`);
  }

  function handleBlock() {
    Alert.alert(
      `Block ${user!.name}?`,
      "They won't be able to see your profile or contact you.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Block",
          style: "destructive",
          onPress: () => {
            setBlocked(true);
            router.back();
          },
        },
      ]
    );
  }

  function handleReport() {
    Alert.alert("Report Profile", "Why are you reporting this profile?", [
      { text: "Fake or spam", onPress: () => Alert.alert("Reported", "Thank you. We'll review this profile.") },
      { text: "Harassment or abuse", onPress: () => Alert.alert("Reported", "Thank you. We take this seriously.") },
      { text: "Inappropriate content", onPress: () => Alert.alert("Reported", "Thank you for keeping the community safe.") },
      { text: "Cancel", style: "cancel" },
    ]);
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: botPad + 90 }}>
        {/* Hero */}
        <View style={styles.heroWrap}>
          <Image source={getPhotoSource(user.photoKey)} style={StyleSheet.absoluteFill} contentFit="cover" />
          <LinearGradient
            colors={["rgba(0,0,0,0.4)", "transparent", "rgba(0,0,0,0.7)"]}
            style={StyleSheet.absoluteFill}
          />

          <View style={[styles.topBar, { paddingTop: topPad + 12 }]}>
            <Pressable style={[styles.navBtn, { backgroundColor: "rgba(0,0,0,0.4)" }]} onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={22} color="#fff" />
            </Pressable>
            <Pressable style={[styles.navBtn, { backgroundColor: "rgba(0,0,0,0.4)" }]} onPress={handleReport}>
              <Ionicons name="flag-outline" size={20} color="#fff" />
            </Pressable>
          </View>

          <View style={styles.heroBottom}>
            <View style={styles.heroNameRow}>
              <Text style={styles.heroName}>{user.name}, {user.age}</Text>
              {user.isVerified && (
                <View style={[styles.verifiedBadge, { backgroundColor: colors.primary }]}>
                  <Ionicons name="checkmark" size={13} color="#fff" />
                </View>
              )}
            </View>

            <View style={styles.heroMeta}>
              {user.isOnline ? (
                <View style={styles.onlinePill}>
                  <View style={styles.onlineDot} />
                  <Text style={styles.onlineText}>Online now</Text>
                </View>
              ) : (
                <Text style={styles.lastActive}>Active {user.lastActive}</Text>
              )}
              <View style={styles.metaChip}>
                <Ionicons name="location-outline" size={13} color="rgba(255,255,255,0.85)" />
                <Text style={styles.metaChipText}>{user.distance} km away</Text>
              </View>
              <View style={styles.metaChip}>
                <Ionicons name="person-outline" size={13} color="rgba(255,255,255,0.85)" />
                <Text style={styles.metaChipText}>{user.pronouns}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Identity */}
        <View style={[styles.identityBar, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.identityPill, { backgroundColor: colors.primary + "18" }]}>
            <Text style={[styles.identityText, { color: colors.primary }]}>{user.gender}</Text>
          </View>
          {user.goals.slice(0, 2).map((g) => (
            <View key={g} style={[styles.identityPill, { backgroundColor: colors.accent + "15" }]}>
              <Text style={[styles.identityText, { color: colors.accent }]}>Looking for {g}</Text>
            </View>
          ))}
        </View>

        <View style={styles.content}>
          {/* Bio */}
          {user.bio ? (
            <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>About {user.name}</Text>
              <Text style={[styles.bioText, { color: colors.foreground }]}>{user.bio}</Text>
            </View>
          ) : null}

          {/* Interests */}
          <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>Interests</Text>
            <View style={styles.chipRow}>
              {user.interests.map((interest) => (
                <View key={interest} style={[styles.chip, { backgroundColor: colors.secondary, borderColor: colors.border }]}>
                  <Text style={[styles.chipText, { color: colors.foreground }]}>{interest}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Safety notice */}
          <View style={[styles.safetyNotice, { backgroundColor: colors.muted, borderColor: colors.border }]}>
            <Ionicons name="shield-checkmark-outline" size={18} color={colors.mutedForeground} />
            <Text style={[styles.safetyText, { color: colors.mutedForeground }]}>
              Connect+ verifies profiles and has zero tolerance for harassment. If anything feels off, report it.
            </Text>
          </View>

          {/* Block option */}
          <Pressable
            style={[styles.blockBtn, { borderColor: colors.destructive + "40" }]}
            onPress={handleBlock}
          >
            <Ionicons name="ban-outline" size={18} color={colors.destructive} />
            <Text style={[styles.blockText, { color: colors.destructive }]}>Block {user.name}</Text>
          </Pressable>
        </View>
      </ScrollView>

      {/* Bottom action bar */}
      <View style={[styles.actionBar, { backgroundColor: colors.background, borderTopColor: colors.border, paddingBottom: botPad + 8 }]}>
        <Pressable
          style={[styles.secondaryActionBtn, { borderColor: colors.border, backgroundColor: colors.card }]}
          onPress={handleBlock}
        >
          <Ionicons name="close" size={22} color={colors.mutedForeground} />
        </Pressable>

        <Pressable
          style={[styles.messageActionBtn, { backgroundColor: colors.primary }]}
          onPress={handleMessage}
        >
          <Ionicons name="chatbubble-ellipses-outline" size={20} color="#fff" />
          <Text style={styles.messageBtnText}>Send Message</Text>
        </Pressable>

        <Pressable
          style={[
            styles.secondaryActionBtn,
            liked
              ? { backgroundColor: "#EF4444", borderColor: "#EF4444" }
              : { borderColor: colors.border, backgroundColor: colors.card },
          ]}
          onPress={handleLike}
        >
          <Ionicons name={liked ? "heart" : "heart-outline"} size={22} color={liked ? "#fff" : colors.mutedForeground} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  notFoundText: { fontSize: 16, fontFamily: "Inter_400Regular", marginTop: 12 },
  backLink: { marginTop: 20, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 12 },
  backLinkText: { fontSize: 15, fontFamily: "Inter_500Medium" },
  heroWrap: { height: 460, position: "relative" },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  navBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
  },
  heroBottom: { position: "absolute", bottom: 20, left: 20, right: 20 },
  heroNameRow: { flexDirection: "row", alignItems: "center", gap: 8, flexWrap: "wrap" },
  heroName: { fontSize: 30, fontFamily: "Inter_700Bold", color: "#fff", letterSpacing: -0.5 },
  verifiedBadge: { width: 24, height: 24, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  heroMeta: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 10 },
  onlinePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(34,197,94,0.25)",
    borderRadius: 100,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  onlineDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#22C55E" },
  onlineText: { fontSize: 13, fontFamily: "Inter_500Medium", color: "#fff" },
  lastActive: { fontSize: 13, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.7)" },
  metaChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(0,0,0,0.35)",
    borderRadius: 100,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  metaChipText: { fontSize: 13, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.85)" },
  identityBar: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    padding: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
  },
  identityPill: { borderRadius: 100, paddingHorizontal: 14, paddingVertical: 7 },
  identityText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  content: { padding: 16, gap: 12 },
  section: { borderRadius: 18, borderWidth: 1, padding: 16, gap: 10 },
  sectionLabel: { fontSize: 11, fontFamily: "Inter_600SemiBold", textTransform: "uppercase", letterSpacing: 0.7 },
  bioText: { fontSize: 15, fontFamily: "Inter_400Regular", lineHeight: 23 },
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: { borderWidth: 1, borderRadius: 100, paddingHorizontal: 12, paddingVertical: 6 },
  chipText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  safetyNotice: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
  },
  safetyText: { flex: 1, fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 19 },
  blockBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 13,
  },
  blockText: { fontSize: 14, fontFamily: "Inter_500Medium" },
  actionBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 14,
    borderTopWidth: 1,
  },
  secondaryActionBtn: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  messageActionBtn: {
    flex: 1,
    height: 54,
    borderRadius: 27,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  messageBtnText: { fontSize: 16, fontFamily: "Inter_600SemiBold", color: "#fff" },
});
