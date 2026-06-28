import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Platform,
  Dimensions,
  Alert,
} from "react-native";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useColors } from "@/hooks/useColors";
import { MOCK_USERS, getPhotoSource } from "@/data/mockData";
import * as Haptics from "expo-haptics";

const { width } = Dimensions.get("window");

export default function ProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [liked, setLiked] = useState(false);

  const user = MOCK_USERS.find((u) => u.id === id);

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const botPad = insets.bottom + (Platform.OS === "web" ? 34 : 24);

  if (!user) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.foreground, textAlign: "center", marginTop: 100 }}>User not found</Text>
      </View>
    );
  }

  function handleLike() {
    setLiked(!liked);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (!liked) {
      setTimeout(() => Alert.alert("Liked!", `You liked ${user!.name}'s profile.`), 200);
    }
  }

  function handleMessage() {
    router.push(`/chat/conv-${user!.id}`);
  }

  function handleReport() {
    Alert.alert("Report User", "Why are you reporting this profile?", [
      { text: "Spam", onPress: () => {} },
      { text: "Fake Profile", onPress: () => {} },
      { text: "Harassment", onPress: () => {} },
      { text: "Inappropriate Content", onPress: () => {} },
      { text: "Cancel", style: "cancel" },
    ]);
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: botPad + 90 }}>
        {/* Hero photo */}
        <View style={{ height: 440, position: "relative" }}>
          <Image
            source={getPhotoSource(user.photoKey)}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
          />
          <LinearGradient
            colors={["rgba(0,0,0,0.3)", "transparent", "rgba(0,0,0,0.65)"]}
            style={StyleSheet.absoluteFill}
          />

          {/* Nav buttons */}
          <View style={[styles.topNav, { paddingTop: topPad + 12 }]}>
            <Pressable
              style={[styles.navBtn, { backgroundColor: "rgba(0,0,0,0.35)" }]}
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={22} color="#fff" />
            </Pressable>
            <Pressable
              style={[styles.navBtn, { backgroundColor: "rgba(0,0,0,0.35)" }]}
              onPress={handleReport}
            >
              <Ionicons name="ellipsis-horizontal" size={22} color="#fff" />
            </Pressable>
          </View>

          {/* User info overlay */}
          <View style={styles.photoOverlay}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>{user.name}, {user.age}</Text>
              {user.isVerified && (
                <View style={[styles.verifiedBadge, { backgroundColor: colors.primary }]}>
                  <Ionicons name="checkmark" size={12} color="#fff" />
                </View>
              )}
              {user.isOnline && (
                <View style={styles.onlinePill}>
                  <View style={styles.onlineDot} />
                  <Text style={styles.onlineText}>Online</Text>
                </View>
              )}
            </View>
            <View style={styles.metaRow}>
              <Ionicons name="location-outline" size={14} color="rgba(255,255,255,0.8)" />
              <Text style={styles.metaText}>{user.distance} km away</Text>
              <Text style={styles.separator}>·</Text>
              <Text style={styles.metaText}>{user.pronouns}</Text>
            </View>
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Identity */}
          <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.identityRow}>
              <View style={[styles.identityBadge, { backgroundColor: colors.primary + "15" }]}>
                <Text style={[styles.identityText, { color: colors.primary }]}>{user.gender}</Text>
              </View>
            </View>
          </View>

          {/* Bio */}
          {user.bio ? (
            <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>About</Text>
              <Text style={[styles.bioText, { color: colors.foreground }]}>{user.bio}</Text>
            </View>
          ) : null}

          {/* Interests */}
          <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>Interests</Text>
            <View style={styles.chipRow}>
              {user.interests.map((interest) => (
                <View
                  key={interest}
                  style={[styles.chip, { backgroundColor: colors.secondary, borderColor: colors.border }]}
                >
                  <Text style={[styles.chipText, { color: colors.foreground }]}>{interest}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Looking for */}
          <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>Looking for</Text>
            <View style={styles.chipRow}>
              {user.goals.map((goal) => (
                <View
                  key={goal}
                  style={[styles.chip, { backgroundColor: colors.accent + "15", borderColor: colors.accent + "30" }]}
                >
                  <Text style={[styles.chipText, { color: colors.accent }]}>{goal}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Action bar */}
      <View
        style={[
          styles.actionBar,
          {
            backgroundColor: colors.background,
            borderTopColor: colors.border,
            paddingBottom: botPad + 12,
          },
        ]}
      >
        <Pressable
          style={[styles.actionBtnSecondary, { borderColor: colors.border, backgroundColor: colors.card }]}
          onPress={() => Alert.alert("Blocked", `${user.name} has been blocked.`)}
        >
          <Ionicons name="close" size={24} color={colors.mutedForeground} />
        </Pressable>

        <Pressable
          style={[styles.messageBtn, { backgroundColor: colors.primary, flex: 1 }]}
          onPress={handleMessage}
        >
          <Ionicons name="chatbubble-outline" size={20} color="#fff" />
          <Text style={styles.messageBtnText}>Message</Text>
        </Pressable>

        <Pressable
          style={[
            styles.actionBtnSecondary,
            liked
              ? { backgroundColor: "#EF4444", borderColor: "#EF4444" }
              : { borderColor: colors.border, backgroundColor: colors.card },
          ]}
          onPress={handleLike}
        >
          <Ionicons name={liked ? "heart" : "heart-outline"} size={24} color={liked ? "#fff" : colors.mutedForeground} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topNav: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  navBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  photoOverlay: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
  },
  nameRow: { flexDirection: "row", alignItems: "center", gap: 8, flexWrap: "wrap" },
  name: { fontSize: 28, fontFamily: "Inter_700Bold", color: "#fff" },
  verifiedBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  onlinePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(0,0,0,0.4)",
    borderRadius: 100,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  onlineDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "#22C55E" },
  onlineText: { fontSize: 12, fontFamily: "Inter_500Medium", color: "#fff" },
  metaRow: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 6 },
  metaText: { fontSize: 13, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.8)" },
  separator: { color: "rgba(255,255,255,0.5)" },
  content: { padding: 16, gap: 12 },
  section: { borderRadius: 16, borderWidth: 1, padding: 16, gap: 10 },
  sectionLabel: { fontSize: 12, fontFamily: "Inter_600SemiBold", textTransform: "uppercase", letterSpacing: 0.5 },
  identityRow: { flexDirection: "row", gap: 8 },
  identityBadge: { borderRadius: 100, paddingHorizontal: 14, paddingVertical: 7 },
  identityText: { fontSize: 14, fontFamily: "Inter_500Medium" },
  bioText: { fontSize: 15, fontFamily: "Inter_400Regular", lineHeight: 22 },
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    borderWidth: 1,
    borderRadius: 100,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  actionBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  actionBtnSecondary: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  messageBtn: {
    height: 52,
    borderRadius: 26,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  messageBtnText: { fontSize: 16, fontFamily: "Inter_600SemiBold", color: "#fff" },
});
