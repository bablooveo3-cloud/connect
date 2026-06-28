import React from "react";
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
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useColors } from "@/hooks/useColors";
import { useAuth } from "@/context/AuthContext";
import { getPhotoSource } from "@/data/mockData";

export default function MyProfileScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuth();

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const botPad = insets.bottom + (Platform.OS === "web" ? 34 : 100);

  function handleLogout() {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      { text: "Sign Out", style: "destructive", onPress: () => { logout(); router.replace("/(auth)/welcome"); } },
    ]);
  }

  if (!user) return null;

  const photoKey = user.photos[0] ?? "placeholder_1";

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingBottom: botPad }}
      showsVerticalScrollIndicator={false}
    >
      {/* Hero */}
      <View style={[styles.hero, { height: 280 }]}>
        <Image source={getPhotoSource(photoKey)} style={StyleSheet.absoluteFill} contentFit="cover" />
        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.7)"]}
          style={StyleSheet.absoluteFill}
        />
        <View style={[styles.heroContent, { paddingTop: topPad + 12 }]}>
          <View style={styles.heroTop}>
            <View style={{ flex: 1 }} />
            <Pressable style={[styles.editBtn, { backgroundColor: "rgba(255,255,255,0.2)" }]}>
              <Ionicons name="pencil-outline" size={18} color="#fff" />
            </Pressable>
          </View>
        </View>
        <View style={styles.heroBottom}>
          <View style={styles.nameVerified}>
            <Text style={styles.heroName}>{user.name || "Your Name"}, {user.age || "--"}</Text>
            {user.isVerified && (
              <View style={[styles.verifiedBadge, { backgroundColor: colors.primary }]}>
                <Ionicons name="checkmark" size={11} color="#fff" />
              </View>
            )}
          </View>
          <Text style={styles.heroSub}>{user.gender}{user.pronouns ? ` · ${user.pronouns}` : ""}</Text>
        </View>
      </View>

      {/* Stats */}
      <View style={[styles.statsRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={styles.stat}>
          <Text style={[styles.statNum, { color: colors.primary }]}>0</Text>
          <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Likes</Text>
        </View>
        <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
        <View style={styles.stat}>
          <Text style={[styles.statNum, { color: colors.primary }]}>0</Text>
          <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Matches</Text>
        </View>
        <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
        <View style={styles.stat}>
          <Text style={[styles.statNum, { color: colors.primary }]}>0</Text>
          <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Chats</Text>
        </View>
      </View>

      <View style={styles.content}>
        {/* Bio */}
        {user.bio ? (
          <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>About</Text>
            <Text style={[styles.bioText, { color: colors.foreground }]}>{user.bio}</Text>
          </View>
        ) : (
          <Pressable style={[styles.section, styles.emptySection, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Ionicons name="create-outline" size={20} color={colors.primary} />
            <Text style={[styles.emptySectionText, { color: colors.primary }]}>Add a bio</Text>
          </Pressable>
        )}

        {/* Interests */}
        {user.interests.length > 0 && (
          <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>Interests</Text>
            <View style={styles.chipRow}>
              {user.interests.map((i) => (
                <View key={i} style={[styles.chip, { backgroundColor: colors.primary + "15", borderColor: colors.primary + "30" }]}>
                  <Text style={[styles.chipText, { color: colors.primary }]}>{i}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Goals */}
        {user.goals.length > 0 && (
          <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>Looking for</Text>
            <View style={styles.chipRow}>
              {user.goals.map((g) => (
                <View key={g} style={[styles.chip, { backgroundColor: colors.accent + "15", borderColor: colors.accent + "30" }]}>
                  <Text style={[styles.chipText, { color: colors.accent }]}>{g}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Settings */}
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>Account</Text>
          {[
            { icon: "notifications-outline" as const, label: "Notifications" },
            { icon: "shield-checkmark-outline" as const, label: "Privacy & Safety" },
            { icon: "help-circle-outline" as const, label: "Help & Support" },
          ].map(({ icon, label }) => (
            <Pressable
              key={label}
              style={[styles.settingRow, { borderTopColor: colors.border }]}
            >
              <Ionicons name={icon} size={20} color={colors.foreground} />
              <Text style={[styles.settingLabel, { color: colors.foreground }]}>{label}</Text>
              <Ionicons name="chevron-forward" size={16} color={colors.mutedForeground} />
            </Pressable>
          ))}
        </View>

        {/* Logout */}
        <Pressable
          style={[styles.logoutBtn, { borderColor: colors.destructive + "50" }]}
          onPress={handleLogout}
        >
          <Ionicons name="log-out-outline" size={20} color={colors.destructive} />
          <Text style={[styles.logoutText, { color: colors.destructive }]}>Sign Out</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  hero: { position: "relative" },
  heroContent: { flex: 1 },
  heroTop: {
    flexDirection: "row",
    paddingHorizontal: 16,
  },
  editBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  heroBottom: {
    padding: 20,
    paddingTop: 8,
  },
  nameVerified: { flexDirection: "row", alignItems: "center", gap: 8 },
  heroName: { fontSize: 26, fontFamily: "Inter_700Bold", color: "#fff" },
  verifiedBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  heroSub: { fontSize: 14, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.75)", marginTop: 2 },
  statsRow: {
    flexDirection: "row",
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
  },
  stat: { flex: 1, alignItems: "center", paddingVertical: 14 },
  statNum: { fontSize: 22, fontFamily: "Inter_700Bold" },
  statLabel: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  statDivider: { width: 1, marginVertical: 10 },
  content: { paddingHorizontal: 16, paddingTop: 16, gap: 12 },
  section: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    gap: 10,
  },
  sectionTitle: { fontSize: 12, fontFamily: "Inter_600SemiBold", textTransform: "uppercase", letterSpacing: 0.5 },
  bioText: { fontSize: 15, fontFamily: "Inter_400Regular", lineHeight: 22 },
  emptySection: { flexDirection: "row", alignItems: "center", gap: 8 },
  emptySectionText: { fontSize: 15, fontFamily: "Inter_500Medium" },
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    borderWidth: 1,
    borderRadius: 100,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  settingLabel: { flex: 1, fontSize: 15, fontFamily: "Inter_400Regular" },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 14,
    marginTop: 4,
  },
  logoutText: { fontSize: 15, fontFamily: "Inter_500Medium" },
});
