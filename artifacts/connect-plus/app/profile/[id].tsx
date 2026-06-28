import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Platform,
  Alert,
  Dimensions,
} from "react-native";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useColors } from "@/hooks/useColors";
import { MOCK_USERS, MOCK_CONVERSATIONS, getPhotoSource } from "@/data/mockData";
import * as Haptics from "expo-haptics";

const { width } = Dimensions.get("window");

export default function ProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [liked, setLiked] = useState(false);
  const [favorited, setFavorited] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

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

  const photos = user.photos ?? [user.photoKey];

  function handleLike() {
    const wasLiked = liked;
    setLiked(!wasLiked);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (!wasLiked) {
      Alert.alert(
        `❤️ You liked ${user!.name}!`,
        user!.isOnline ? `${user!.name} is online — send them a message!` : "We'll let them know.",
        [
          { text: "Send Message", onPress: handleMessage },
          { text: "Maybe Later", style: "cancel" },
        ]
      );
    }
  }

  function handleFavorite() {
    setFavorited(!favorited);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (!favorited) Alert.alert("⭐ Saved", `${user!.name} added to favorites.`);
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
          onPress: () => { setBlocked(true); router.back(); },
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

  function AttributeRow({ icon, label, value }: { icon: string; label: string; value: string }) {
    return (
      <View style={styles.attrRow}>
        <Ionicons name={icon as any} size={15} color={colors.mutedForeground} />
        <Text style={[styles.attrLabel, { color: colors.mutedForeground }]}>{label}</Text>
        <Text style={[styles.attrValue, { color: colors.foreground }]}>{value}</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: botPad + 90 }}>
        {/* Photo gallery */}
        <View style={styles.heroWrap}>
          <Image source={getPhotoSource(photos[photoIndex])} style={StyleSheet.absoluteFill} contentFit="cover" />
          <LinearGradient
            colors={["rgba(0,0,0,0.45)", "transparent", "rgba(0,0,0,0.75)"]}
            style={StyleSheet.absoluteFill}
          />

          {/* Top bar */}
          <View style={[styles.topBar, { paddingTop: topPad + 12 }]}>
            <Pressable style={[styles.navBtn, { backgroundColor: "rgba(0,0,0,0.4)" }]} onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={22} color="#fff" />
            </Pressable>
            <View style={styles.topRight}>
              <Pressable
                style={[styles.navBtn, { backgroundColor: favorited ? "#F59E0B" : "rgba(0,0,0,0.4)" }]}
                onPress={handleFavorite}
              >
                <Ionicons name={favorited ? "star" : "star-outline"} size={20} color="#fff" />
              </Pressable>
              <Pressable style={[styles.navBtn, { backgroundColor: "rgba(0,0,0,0.4)" }]} onPress={handleReport}>
                <Ionicons name="flag-outline" size={20} color="#fff" />
              </Pressable>
            </View>
          </View>

          {/* Photo dots */}
          {photos.length > 1 && (
            <View style={styles.photoDots}>
              {photos.map((_, i) => (
                <Pressable key={i} onPress={() => setPhotoIndex(i)}>
                  <View style={[styles.dot, i === photoIndex ? styles.dotActive : { backgroundColor: "rgba(255,255,255,0.45)" }]} />
                </Pressable>
              ))}
            </View>
          )}

          {/* Left/right tap zones */}
          {photos.length > 1 && (
            <>
              <Pressable
                style={styles.photoTapLeft}
                onPress={() => setPhotoIndex((p) => Math.max(0, p - 1))}
              />
              <Pressable
                style={styles.photoTapRight}
                onPress={() => setPhotoIndex((p) => Math.min(photos.length - 1, p + 1))}
              />
            </>
          )}

          {/* Hero bottom */}
          <View style={styles.heroBottom}>
            {user.isBoosted && (
              <View style={styles.boostPill}>
                <Ionicons name="flash" size={12} color="#F59E0B" />
                <Text style={styles.boostPillText}>Boosted</Text>
              </View>
            )}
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
                <Ionicons name="location-outline" size={12} color="rgba(255,255,255,0.85)" />
                <Text style={styles.metaChipText}>
                  {user.distance < 1 ? `${Math.round(user.distance * 1000)}m away` : `${user.distance}km away`}
                </Text>
              </View>
              {user.height && (
                <View style={styles.metaChip}>
                  <Text style={styles.metaChipText}>{user.height}</Text>
                </View>
              )}
            </View>

            {/* Photo count pill */}
            {photos.length > 1 && (
              <View style={styles.photoPill}>
                <Ionicons name="images-outline" size={12} color="rgba(255,255,255,0.85)" />
                <Text style={styles.photoPillText}>{photoIndex + 1}/{photos.length}</Text>
              </View>
            )}
          </View>
        </View>

        {/* Identity + goals bar */}
        <View style={[styles.identityBar, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.identityPill, { backgroundColor: colors.primary + "18" }]}>
            <Text style={[styles.identityText, { color: colors.primary }]}>{user.gender}</Text>
          </View>
          <View style={[styles.identityPill, { backgroundColor: colors.muted }]}>
            <Text style={[styles.identityText, { color: colors.foreground }]}>{user.pronouns}</Text>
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

          {/* Attributes */}
          <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>Details</Text>
            {user.height && <AttributeRow icon="resize-outline" label="Height" value={user.height} />}
            {user.weight && <AttributeRow icon="barbell-outline" label="Weight" value={user.weight} />}
            {user.bodyType && <AttributeRow icon="body-outline" label="Body Type" value={user.bodyType} />}
            {user.ethnicity && <AttributeRow icon="people-outline" label="Ethnicity" value={user.ethnicity} />}
            {user.position && <AttributeRow icon="swap-horizontal-outline" label="Position" value={user.position} />}
            {user.relationship && <AttributeRow icon="heart-circle-outline" label="Relationship" value={user.relationship} />}
            {user.hivStatus && <AttributeRow icon="medkit-outline" label="HIV Status" value={user.hivStatus} />}
          </View>

          {/* Tribes */}
          {user.tribes && user.tribes.length > 0 && (
            <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>Tribes</Text>
              <View style={styles.chipRow}>
                {user.tribes.map((tribe) => (
                  <View key={tribe} style={[styles.chip, { backgroundColor: "#7C3AED15", borderColor: "#7C3AED30" }]}>
                    <Text style={[styles.chipText, { color: "#7C3AED" }]}>{tribe}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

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

          {/* Profile views (premium stat) */}
          {user.profileViews !== undefined && (
            <View style={[styles.statsRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.stat}>
                <Text style={[styles.statNum, { color: colors.primary }]}>{user.profileViews.toLocaleString()}</Text>
                <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Profile Views</Text>
              </View>
              <View style={[styles.statDiv, { backgroundColor: colors.border }]} />
              <View style={styles.stat}>
                <Text style={[styles.statNum, { color: colors.primary }]}>{user.photos.length}</Text>
                <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Photos</Text>
              </View>
              <View style={[styles.statDiv, { backgroundColor: colors.border }]} />
              <View style={styles.stat}>
                <Text style={[styles.statNum, { color: colors.primary }]}>
                  {user.isVerified ? "✓" : "—"}
                </Text>
                <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Verified</Text>
              </View>
            </View>
          )}

          {/* Safety notice */}
          <View style={[styles.safetyNotice, { backgroundColor: colors.muted, borderColor: colors.border }]}>
            <Ionicons name="shield-checkmark-outline" size={18} color={colors.mutedForeground} />
            <Text style={[styles.safetyText, { color: colors.mutedForeground }]}>
              Connect+ verifies profiles and has zero tolerance for harassment. If anything feels off, report it.
            </Text>
          </View>

          {/* Block */}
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
          style={[styles.secondaryBtn, {
            borderColor: liked ? "#EF4444" : colors.border,
            backgroundColor: liked ? "#EF444415" : colors.card,
          }]}
          onPress={handleLike}
        >
          <Ionicons name={liked ? "heart" : "heart-outline"} size={22} color={liked ? "#EF4444" : colors.mutedForeground} />
        </Pressable>

        <Pressable
          style={[styles.messageBtn, { backgroundColor: colors.primary }]}
          onPress={handleMessage}
        >
          <Ionicons name="chatbubble-ellipses-outline" size={20} color="#fff" />
          <Text style={styles.messageBtnText}>Message</Text>
        </Pressable>

        <Pressable
          style={[styles.secondaryBtn, {
            borderColor: favorited ? "#F59E0B" : colors.border,
            backgroundColor: favorited ? "#F59E0B15" : colors.card,
          }]}
          onPress={handleFavorite}
        >
          <Ionicons name={favorited ? "star" : "star-outline"} size={22} color={favorited ? "#F59E0B" : colors.mutedForeground} />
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
  heroWrap: { height: 480, position: "relative" },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  topRight: { flexDirection: "row", gap: 8 },
  navBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
  },
  photoDots: {
    position: "absolute",
    top: 14,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  dotActive: {
    width: 18,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#fff",
  },
  photoTapLeft: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "35%",
    height: "100%",
  },
  photoTapRight: {
    position: "absolute",
    top: 0,
    right: 0,
    width: "35%",
    height: "100%",
  },
  boostPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(0,0,0,0.45)",
    borderRadius: 100,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignSelf: "flex-start",
    marginBottom: 6,
  },
  boostPillText: { fontSize: 11, fontFamily: "Inter_600SemiBold", color: "#F59E0B" },
  heroBottom: { position: "absolute", bottom: 20, left: 20, right: 20 },
  heroNameRow: { flexDirection: "row", alignItems: "center", gap: 8, flexWrap: "wrap" },
  heroName: { fontSize: 30, fontFamily: "Inter_700Bold", color: "#fff", letterSpacing: -0.5 },
  verifiedBadge: { width: 24, height: 24, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  heroMeta: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 10 },
  onlinePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(34,197,94,0.25)",
    borderRadius: 100,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  onlineDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "#22C55E" },
  onlineText: { fontSize: 13, fontFamily: "Inter_500Medium", color: "#fff" },
  lastActive: { fontSize: 13, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.7)" },
  metaChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(0,0,0,0.35)",
    borderRadius: 100,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  metaChipText: { fontSize: 12, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.85)" },
  photoPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(0,0,0,0.4)",
    borderRadius: 100,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignSelf: "flex-end",
    marginTop: 8,
  },
  photoPillText: { fontSize: 11, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.85)" },
  identityBar: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    padding: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
  },
  identityPill: { borderRadius: 100, paddingHorizontal: 12, paddingVertical: 6 },
  identityText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  content: { padding: 16, gap: 12 },
  section: { borderRadius: 18, borderWidth: 1, padding: 16, gap: 10 },
  sectionLabel: { fontSize: 11, fontFamily: "Inter_600SemiBold", textTransform: "uppercase", letterSpacing: 0.7 },
  bioText: { fontSize: 15, fontFamily: "Inter_400Regular", lineHeight: 23 },
  attrRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  attrLabel: { fontSize: 13, fontFamily: "Inter_400Regular", width: 90 },
  attrValue: { fontSize: 14, fontFamily: "Inter_500Medium", flex: 1 },
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: { borderWidth: 1, borderRadius: 100, paddingHorizontal: 12, paddingVertical: 6 },
  chipText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  statsRow: {
    flexDirection: "row",
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
  },
  stat: { flex: 1, alignItems: "center", paddingVertical: 14 },
  statNum: { fontSize: 20, fontFamily: "Inter_700Bold" },
  statLabel: { fontSize: 11, fontFamily: "Inter_400Regular", marginTop: 3 },
  statDiv: { width: 1, marginVertical: 10 },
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
  secondaryBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  messageBtn: {
    flex: 1,
    height: 52,
    borderRadius: 26,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  messageBtnText: { fontSize: 16, fontFamily: "Inter_600SemiBold", color: "#fff" },
});
