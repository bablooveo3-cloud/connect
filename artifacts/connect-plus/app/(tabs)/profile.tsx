import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Platform,
  Alert,
  Modal,
  TouchableOpacity,
  TextInput,
  Switch,
} from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useColors } from "@/hooks/useColors";
import { useAuth } from "@/context/AuthContext";
import { getPhotoSource } from "@/data/mockData";
import * as Haptics from "expo-haptics";

function getProfilePhotoSource(key: string) {
  if (key.startsWith("file://") || key.startsWith("content://") || key.startsWith("http")) {
    return { uri: key };
  }
  return getPhotoSource(key);
}

const INTERESTS_ALL = [
  "Photography", "Hiking", "Coffee", "Music", "Art", "Travel",
  "Gaming", "Movies", "Books", "Cooking", "Yoga", "Cycling",
];

export default function MyProfileScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { user, logout, updateProfile } = useAuth();

  const [editVisible, setEditVisible] = useState(false);
  const [editBio, setEditBio] = useState(user?.bio ?? "");
  const [editInterests, setEditInterests] = useState<string[]>(user?.interests ?? []);
  const [notifications, setNotifications] = useState(true);
  const [discoverable, setDiscoverable] = useState(true);

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const botPad = insets.bottom + (Platform.OS === "web" ? 34 : 100);

  function handleLogout() {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: async () => {
          await logout();
          router.replace("/(auth)/welcome");
        },
      },
    ]);
  }

  async function saveEdit() {
    await updateProfile({ bio: editBio, interests: editInterests });
    setEditVisible(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }

  function toggleInterest(i: string) {
    setEditInterests((prev) =>
      prev.includes(i) ? prev.filter((x) => x !== i) : prev.length < 10 ? [...prev, i] : prev
    );
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }

  if (!user) return null;

  const photoKey = user.photos[0] ?? "placeholder_1";
  const displayName = user.name || "Your Name";
  const displayAge = user.age || 0;

  const SETTINGS = [
    {
      icon: "notifications-outline" as const,
      label: "Notifications",
      right: (
        <Switch
          value={notifications}
          onValueChange={setNotifications}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor="#fff"
        />
      ),
    },
    {
      icon: "eye-outline" as const,
      label: "Discoverable",
      right: (
        <Switch
          value={discoverable}
          onValueChange={setDiscoverable}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor="#fff"
        />
      ),
    },
    {
      icon: "shield-checkmark-outline" as const,
      label: "Privacy & Safety",
      right: <Ionicons name="chevron-forward" size={16} color={colors.mutedForeground} />,
      onPress: () => Alert.alert("Privacy & Safety", "Your data is encrypted and never sold. You can block or report any user at any time."),
    },
    {
      icon: "help-circle-outline" as const,
      label: "Help & Support",
      right: <Ionicons name="chevron-forward" size={16} color={colors.mutedForeground} />,
      onPress: () => Alert.alert("Help & Support", "Email us at support@connectplus.app or visit our help center."),
    },
    {
      icon: "star-outline" as const,
      label: "Rate Connect+",
      right: <Ionicons name="chevron-forward" size={16} color={colors.mutedForeground} />,
      onPress: () => Alert.alert("Thank you!", "Ratings help our community grow."),
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: botPad }}>
        {/* Hero */}
        <View style={styles.hero}>
          <Image source={getProfilePhotoSource(photoKey)} style={StyleSheet.absoluteFill} contentFit="cover" />
          <LinearGradient
            colors={["rgba(0,0,0,0.2)", "transparent", "rgba(0,0,0,0.65)"]}
            style={StyleSheet.absoluteFill}
          />

          <View style={[styles.heroContent, { paddingTop: topPad + 14 }]}>
            <View style={styles.heroTopRow}>
              <View />
              <Pressable
                style={[styles.editPhotoBtn, { backgroundColor: "rgba(0,0,0,0.4)" }]}
                onPress={() => setEditVisible(true)}
              >
                <Ionicons name="pencil" size={16} color="#fff" />
                <Text style={styles.editPhotoBtnText}>Edit</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.heroInfo}>
            <View style={styles.nameRow}>
              <Text style={styles.heroName}>
                {displayName}{displayAge > 0 ? `, ${displayAge}` : ""}
              </Text>
              {user.isVerified && (
                <View style={[styles.verifiedBadge, { backgroundColor: colors.primary }]}>
                  <Ionicons name="checkmark" size={12} color="#fff" />
                </View>
              )}
            </View>
            {user.gender ? (
              <Text style={styles.heroSub}>{user.gender}{user.pronouns ? ` · ${user.pronouns}` : ""}</Text>
            ) : null}
          </View>
        </View>

        {/* Premium CTA */}
        <LinearGradient
          colors={["#7C3AED", "#D946EF"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.premiumBanner, { marginHorizontal: 16, marginTop: 16 }]}
        >
          <View style={styles.premiumLeft}>
            <Ionicons name="star" size={22} color="#FFD700" />
            <View>
              <Text style={styles.premiumTitle}>Connect+ Premium</Text>
              <Text style={styles.premiumSub}>See who liked you, unlimited swipes</Text>
            </View>
          </View>
          <Pressable
            style={styles.premiumBtn}
            onPress={() => Alert.alert("Connect+ Premium", "Premium features coming soon!")}
          >
            <Text style={styles.premiumBtnText}>Upgrade</Text>
          </Pressable>
        </LinearGradient>

        {/* Stats */}
        <View style={[styles.statsRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {[
            { label: "Likes", value: "24" },
            { label: "Matches", value: "8" },
            { label: "Chats", value: "4" },
          ].map(({ label, value }, idx) => (
            <React.Fragment key={label}>
              {idx > 0 && <View style={[styles.statDiv, { backgroundColor: colors.border }]} />}
              <View style={styles.stat}>
                <Text style={[styles.statNum, { color: colors.primary }]}>{value}</Text>
                <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{label}</Text>
              </View>
            </React.Fragment>
          ))}
        </View>

        <View style={styles.content}>
          {/* Bio */}
          <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>About</Text>
              <Pressable onPress={() => setEditVisible(true)}>
                <Text style={[styles.editLink, { color: colors.primary }]}>Edit</Text>
              </Pressable>
            </View>
            {user.bio ? (
              <Text style={[styles.bioText, { color: colors.foreground }]}>{user.bio}</Text>
            ) : (
              <Pressable onPress={() => setEditVisible(true)} style={styles.emptyBio}>
                <Ionicons name="add-circle-outline" size={18} color={colors.primary} />
                <Text style={[styles.emptyBioText, { color: colors.primary }]}>Add a bio</Text>
              </Pressable>
            )}
          </View>

          {/* Interests */}
          <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>Interests</Text>
              <Pressable onPress={() => setEditVisible(true)}>
                <Text style={[styles.editLink, { color: colors.primary }]}>Edit</Text>
              </Pressable>
            </View>
            {user.interests.length > 0 ? (
              <View style={styles.chipRow}>
                {user.interests.map((i) => (
                  <View key={i} style={[styles.chip, { backgroundColor: colors.primary + "15", borderColor: colors.primary + "30" }]}>
                    <Text style={[styles.chipText, { color: colors.primary }]}>{i}</Text>
                  </View>
                ))}
              </View>
            ) : (
              <Pressable onPress={() => setEditVisible(true)} style={styles.emptyBio}>
                <Ionicons name="add-circle-outline" size={18} color={colors.primary} />
                <Text style={[styles.emptyBioText, { color: colors.primary }]}>Add interests</Text>
              </Pressable>
            )}
          </View>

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
            <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>Settings</Text>
            {SETTINGS.map(({ icon, label, right, onPress }, idx) => (
              <Pressable
                key={label}
                style={[styles.settingRow, { borderTopColor: colors.border, borderTopWidth: idx > 0 ? 1 : 0 }]}
                onPress={onPress}
              >
                <View style={[styles.settingIconWrap, { backgroundColor: colors.secondary }]}>
                  <Ionicons name={icon} size={18} color={colors.foreground} />
                </View>
                <Text style={[styles.settingLabel, { color: colors.foreground }]}>{label}</Text>
                {right}
              </Pressable>
            ))}
          </View>

          {/* Logout */}
          <Pressable
            style={[styles.logoutBtn, { borderColor: colors.destructive + "40", backgroundColor: colors.destructive + "08" }]}
            onPress={handleLogout}
          >
            <Ionicons name="log-out-outline" size={20} color={colors.destructive} />
            <Text style={[styles.logoutText, { color: colors.destructive }]}>Sign Out</Text>
          </Pressable>

          <Text style={[styles.version, { color: colors.mutedForeground }]}>Connect+ v1.0.0</Text>
        </View>
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal visible={editVisible} transparent animationType="slide" onRequestClose={() => setEditVisible(false)}>
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setEditVisible(false)} />
        <View style={[styles.editSheet, { backgroundColor: colors.card, paddingBottom: insets.bottom + 20 }]}>
          <View style={[styles.sheetHandle, { backgroundColor: colors.border }]} />
          <View style={styles.editSheetHeader}>
            <Pressable onPress={() => setEditVisible(false)}>
              <Text style={[styles.cancelText, { color: colors.mutedForeground }]}>Cancel</Text>
            </Pressable>
            <Text style={[styles.editSheetTitle, { color: colors.foreground }]}>Edit Profile</Text>
            <Pressable onPress={saveEdit}>
              <Text style={[styles.saveText, { color: colors.primary }]}>Save</Text>
            </Pressable>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={[styles.editLabel, { color: colors.mutedForeground }]}>BIO</Text>
            <TextInput
              style={[styles.editTextArea, { backgroundColor: colors.background, color: colors.foreground, borderColor: colors.border }]}
              value={editBio}
              onChangeText={setEditBio}
              placeholder="Tell people about yourself..."
              placeholderTextColor={colors.mutedForeground}
              multiline
              maxLength={500}
              textAlignVertical="top"
            />

            <Text style={[styles.editLabel, { color: colors.mutedForeground, marginTop: 20 }]}>
              INTERESTS ({editInterests.length}/10)
            </Text>
            <View style={styles.interestGrid}>
              {INTERESTS_ALL.map((i) => {
                const active = editInterests.includes(i);
                return (
                  <Pressable
                    key={i}
                    style={[
                      styles.interestChip,
                      { borderColor: colors.border, backgroundColor: colors.background },
                      active && { backgroundColor: colors.primary, borderColor: colors.primary },
                    ]}
                    onPress={() => toggleInterest(i)}
                  >
                    <Text style={[styles.interestText, { color: active ? "#fff" : colors.foreground }]}>{i}</Text>
                  </Pressable>
                );
              })}
            </View>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  hero: { height: 300, position: "relative" },
  heroContent: { flex: 1, paddingHorizontal: 16 },
  heroTopRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  editPhotoBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  editPhotoBtnText: { fontSize: 13, fontFamily: "Inter_500Medium", color: "#fff" },
  heroInfo: { position: "absolute", bottom: 20, left: 20 },
  nameRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  heroName: { fontSize: 26, fontFamily: "Inter_700Bold", color: "#fff" },
  verifiedBadge: { width: 22, height: 22, borderRadius: 11, alignItems: "center", justifyContent: "center" },
  heroSub: { fontSize: 14, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.75)", marginTop: 3 },
  premiumBanner: {
    borderRadius: 18,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  premiumLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  premiumTitle: { fontSize: 15, fontFamily: "Inter_700Bold", color: "#fff" },
  premiumSub: { fontSize: 12, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.8)", marginTop: 2 },
  premiumBtn: {
    backgroundColor: "rgba(255,255,255,0.25)",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  premiumBtnText: { fontSize: 13, fontFamily: "Inter_600SemiBold", color: "#fff" },
  statsRow: {
    flexDirection: "row",
    marginHorizontal: 16,
    marginTop: 14,
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
  },
  stat: { flex: 1, alignItems: "center", paddingVertical: 14 },
  statNum: { fontSize: 22, fontFamily: "Inter_700Bold" },
  statLabel: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  statDiv: { width: 1, marginVertical: 10 },
  content: { paddingHorizontal: 16, paddingTop: 14, gap: 12 },
  section: { borderRadius: 18, borderWidth: 1, padding: 16, gap: 10 },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  sectionTitle: { fontSize: 11, fontFamily: "Inter_600SemiBold", textTransform: "uppercase", letterSpacing: 0.7 },
  editLink: { fontSize: 13, fontFamily: "Inter_500Medium" },
  bioText: { fontSize: 15, fontFamily: "Inter_400Regular", lineHeight: 22 },
  emptyBio: { flexDirection: "row", alignItems: "center", gap: 8 },
  emptyBioText: { fontSize: 14, fontFamily: "Inter_500Medium" },
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: { borderWidth: 1, borderRadius: 100, paddingHorizontal: 12, paddingVertical: 6 },
  chipText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingTop: 12,
    paddingBottom: 2,
  },
  settingIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  settingLabel: { flex: 1, fontSize: 15, fontFamily: "Inter_400Regular" },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 15,
  },
  logoutText: { fontSize: 15, fontFamily: "Inter_500Medium" },
  version: { fontSize: 12, fontFamily: "Inter_400Regular", textAlign: "center", paddingBottom: 8 },
  // Edit modal
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)" },
  editSheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 16,
    paddingTop: 12,
    maxHeight: "80%",
  },
  sheetHandle: { width: 40, height: 4, borderRadius: 2, alignSelf: "center", marginBottom: 16 },
  editSheetHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  editSheetTitle: { fontSize: 18, fontFamily: "Inter_700Bold" },
  cancelText: { fontSize: 15, fontFamily: "Inter_400Regular" },
  saveText: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  editLabel: { fontSize: 11, fontFamily: "Inter_600SemiBold", letterSpacing: 0.7, marginBottom: 8 },
  editTextArea: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    minHeight: 100,
    lineHeight: 22,
  },
  interestGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  interestChip: {
    borderWidth: 1.5,
    borderRadius: 100,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  interestText: { fontSize: 14, fontFamily: "Inter_500Medium" },
});
