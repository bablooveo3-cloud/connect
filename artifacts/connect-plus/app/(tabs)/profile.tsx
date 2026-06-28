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
  "Fitness", "Fashion", "Food", "Tech", "Dancing", "Nature",
];

const PROFILE_COMPLETENESS_ITEMS = [
  { label: "Name", key: "name" },
  { label: "Age", key: "age" },
  { label: "Bio", key: "bio" },
  { label: "Interests", key: "interests" },
  { label: "Photo", key: "photos" },
  { label: "Goals", key: "goals" },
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
  const [incognito, setIncognito] = useState(false);
  const [boosting, setBoosting] = useState(false);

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

  function handleBoost() {
    if (boosting) {
      Alert.alert("Already Boosting", "Your profile is currently being boosted!");
      return;
    }
    Alert.alert(
      "🚀 Boost Your Profile",
      "Get 3x more views for 30 minutes. You'll appear at the top of everyone's grid.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Boost Now",
          onPress: () => {
            setBoosting(true);
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            Alert.alert("🔥 Boosted!", "You're now at the top of the grid for 30 minutes!");
            setTimeout(() => setBoosting(false), 30 * 60 * 1000);
          },
        },
      ]
    );
  }

  if (!user) return null;

  const photoKey = user.photos[0] ?? "placeholder_1";
  const displayName = user.name || "Your Name";
  const displayAge = user.age || 0;

  // Profile completeness
  const completed = PROFILE_COMPLETENESS_ITEMS.filter(({ key }) => {
    const val = (user as any)[key];
    if (Array.isArray(val)) return val.length > 0;
    return !!val;
  }).length;
  const completeness = Math.round((completed / PROFILE_COMPLETENESS_ITEMS.length) * 100);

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
      icon: "glasses-outline" as const,
      label: "Incognito Mode",
      sublabel: "Browse without being seen (Premium)",
      right: (
        <Switch
          value={incognito}
          onValueChange={(val) => {
            if (val) {
              Alert.alert("Premium Feature", "Incognito Mode is a Premium feature. Upgrade to browse invisibly.", [
                { text: "Upgrade", onPress: () => router.push("/premium") },
                { text: "Cancel", style: "cancel" },
              ]);
            } else {
              setIncognito(false);
            }
          }}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor="#fff"
        />
      ),
    },
    {
      icon: "shield-checkmark-outline" as const,
      label: "Privacy & Safety",
      right: <Ionicons name="chevron-forward" size={16} color={colors.mutedForeground} />,
      onPress: () => Alert.alert("Privacy & Safety", "Your data is encrypted and never sold. Block or report any user at any time."),
    },
    {
      icon: "key-outline" as const,
      label: "Account & Security",
      right: <Ionicons name="chevron-forward" size={16} color={colors.mutedForeground} />,
      onPress: () => Alert.alert("Account & Security", "Manage your password, email and linked accounts."),
    },
    {
      icon: "help-circle-outline" as const,
      label: "Help & Support",
      right: <Ionicons name="chevron-forward" size={16} color={colors.mutedForeground} />,
      onPress: () => Alert.alert("Help & Support", "Email us at support@connectplus.app"),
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
            colors={["rgba(0,0,0,0.2)", "transparent", "rgba(0,0,0,0.7)"]}
            style={StyleSheet.absoluteFill}
          />

          <View style={[styles.heroContent, { paddingTop: topPad + 14 }]}>
            <View style={styles.heroTopRow}>
              {incognito ? (
                <View style={styles.incognitoBadge}>
                  <Ionicons name="glasses" size={14} color="#fff" />
                  <Text style={styles.incognitoText}>Incognito</Text>
                </View>
              ) : <View />}
              <Pressable
                style={[styles.editPhotoBtn, { backgroundColor: "rgba(0,0,0,0.4)" }]}
                onPress={() => setEditVisible(true)}
              >
                <Ionicons name="pencil" size={15} color="#fff" />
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

        {/* Profile completeness */}
        {completeness < 100 && (
          <View style={[styles.completenessBanner, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.completenessTop}>
              <Text style={[styles.completenessTitle, { color: colors.foreground }]}>
                Profile {completeness}% complete
              </Text>
              <Pressable onPress={() => setEditVisible(true)}>
                <Text style={[styles.completenessAction, { color: colors.primary }]}>Finish</Text>
              </Pressable>
            </View>
            <View style={[styles.completenessBar, { backgroundColor: colors.border }]}>
              <View style={[styles.completenessProgress, { width: `${completeness}%` as any, backgroundColor: colors.primary }]} />
            </View>
            <Text style={[styles.complenessSub, { color: colors.mutedForeground }]}>
              Complete profiles get 3x more views
            </Text>
          </View>
        )}

        {/* Boost + Premium row */}
        <View style={styles.actionRow}>
          <Pressable
            style={[styles.boostActionBtn, { backgroundColor: boosting ? "#F59E0B" : colors.card, borderColor: boosting ? "#F59E0B" : colors.border }]}
            onPress={handleBoost}
          >
            <Ionicons name="flash" size={20} color={boosting ? "#fff" : "#F59E0B"} />
            <Text style={[styles.boostActionText, { color: boosting ? "#fff" : colors.foreground }]}>
              {boosting ? "Boosting..." : "Boost"}
            </Text>
          </Pressable>

          <Pressable
            style={[styles.premiumActionBtn]}
            onPress={() => router.push("/premium")}
          >
            <LinearGradient
              colors={["#7C3AED", "#D946EF"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[StyleSheet.absoluteFill, { borderRadius: 16 }]}
            />
            <Ionicons name="star" size={18} color="#FFD700" />
            <Text style={styles.premiumActionText}>Go Premium</Text>
          </Pressable>
        </View>

        {/* Stats */}
        <View style={[styles.statsRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {[
            { label: "Profile Views", value: "342", icon: "eye-outline" },
            { label: "Likes", value: "24", icon: "heart-outline" },
            { label: "Favorites", value: "8", icon: "star-outline" },
            { label: "Chats", value: "4", icon: "chatbubble-outline" },
          ].map(({ label, value, icon }, idx) => (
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
              <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>Looking For</Text>
              <View style={styles.chipRow}>
                {user.goals.map((g) => (
                  <View key={g} style={[styles.chip, { backgroundColor: colors.accent + "15", borderColor: colors.accent + "30" }]}>
                    <Text style={[styles.chipText, { color: colors.accent }]}>{g}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Who viewed me teaser */}
          <Pressable
            style={[styles.viewedTeaser, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => router.push("/(tabs)/messages")}
          >
            <LinearGradient
              colors={["#7C3AED12", "#D946EF08"]}
              style={StyleSheet.absoluteFill}
            />
            <View style={[styles.viewedIconWrap, { backgroundColor: colors.primary + "20" }]}>
              <Ionicons name="eye" size={22} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.viewedTitle, { color: colors.foreground }]}>4 people viewed your profile</Text>
              <Text style={[styles.viewedSub, { color: colors.mutedForeground }]}>Upgrade to see who →</Text>
            </View>
            <View style={[styles.lockBadge, { backgroundColor: "#F59E0B" }]}>
              <Ionicons name="lock-closed" size={12} color="#fff" />
            </View>
          </Pressable>

          {/* Settings */}
          <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>Settings</Text>
            {SETTINGS.map(({ icon, label, sublabel, right, onPress }, idx) => (
              <Pressable
                key={label}
                style={[styles.settingRow, { borderTopColor: colors.border, borderTopWidth: idx > 0 ? 1 : 0 }]}
                onPress={onPress}
              >
                <View style={[styles.settingIconWrap, { backgroundColor: colors.secondary }]}>
                  <Ionicons name={icon} size={17} color={colors.foreground} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.settingLabel, { color: colors.foreground }]}>{label}</Text>
                  {sublabel && (
                    <Text style={[styles.settingSublabel, { color: colors.mutedForeground }]}>{sublabel}</Text>
                  )}
                </View>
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

          <Text style={[styles.version, { color: colors.mutedForeground }]}>Connect+ v2.0.0</Text>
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
  incognitoBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(0,0,0,0.5)",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  incognitoText: { fontSize: 12, fontFamily: "Inter_500Medium", color: "#fff" },
  editPhotoBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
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
  completenessBanner: {
    marginHorizontal: 16,
    marginTop: 14,
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    gap: 8,
  },
  completenessTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  completenessTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  completenessAction: { fontSize: 13, fontFamily: "Inter_500Medium" },
  completenessBar: { height: 6, borderRadius: 3, overflow: "hidden" },
  completenessProgress: { height: "100%", borderRadius: 3 },
  complenessSub: { fontSize: 12, fontFamily: "Inter_400Regular" },
  actionRow: {
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 16,
    marginTop: 14,
  },
  boostActionBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    borderRadius: 16,
    borderWidth: 1.5,
    paddingVertical: 13,
  },
  boostActionText: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  premiumActionBtn: {
    flex: 1.5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    borderRadius: 16,
    paddingVertical: 13,
    overflow: "hidden",
  },
  premiumActionText: { fontSize: 15, fontFamily: "Inter_700Bold", color: "#fff" },
  statsRow: {
    flexDirection: "row",
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
  },
  stat: { flex: 1, alignItems: "center", paddingVertical: 12 },
  statNum: { fontSize: 18, fontFamily: "Inter_700Bold" },
  statLabel: { fontSize: 10, fontFamily: "Inter_400Regular", marginTop: 2, textAlign: "center" },
  statDiv: { width: 1, marginVertical: 10 },
  content: { paddingHorizontal: 16, paddingTop: 12, gap: 12 },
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
  viewedTeaser: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    overflow: "hidden",
  },
  viewedIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  viewedTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  viewedSub: { fontSize: 13, fontFamily: "Inter_400Regular", marginTop: 2 },
  lockBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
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
  settingLabel: { fontSize: 15, fontFamily: "Inter_400Regular" },
  settingSublabel: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 1 },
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
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)" },
  editSheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 16,
    paddingTop: 12,
    maxHeight: "85%",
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
  interestGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8, paddingBottom: 20 },
  interestChip: {
    borderWidth: 1.5,
    borderRadius: 100,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  interestText: { fontSize: 14, fontFamily: "Inter_500Medium" },
});
