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
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useColors } from "@/hooks/useColors";
import * as Haptics from "expo-haptics";
import { EXPLORE_CITIES, ExploreCity } from "@/data/mockData";

const PLANS = [
  { id: "monthly", label: "1 Month", price: "$19.99", perMonth: "$19.99/mo", popular: false },
  { id: "quarterly", label: "3 Months", price: "$14.99", perMonth: "$14.99/mo", popular: true, save: "Save 25%" },
  { id: "yearly", label: "12 Months", price: "$9.99", perMonth: "$9.99/mo", popular: false, save: "Save 50%" },
];

const FEATURES = [
  { icon: "eye-outline", title: "See Who Viewed You", desc: "Know exactly who checked out your profile.", premium: true },
  { icon: "heart-outline", title: "See Who Liked You", desc: "See the full list of people who tapped your heart.", premium: true },
  { icon: "flash-outline", title: "Boost Profile", desc: "Appear at the top of the grid for 30 minutes.", premium: true },
  { icon: "glasses-outline", title: "Incognito Browsing", desc: "Browse profiles without showing up in their views.", premium: true },
  { icon: "infinite-outline", title: "Unlimited Favorites", desc: "Save as many profiles as you want.", premium: true },
  { icon: "location-outline", title: "Explore Mode", desc: "Browse profiles in any city around the world.", premium: true },
  { icon: "filter-outline", title: "Advanced Filters", desc: "Filter by body type, tribe, position, and more.", premium: true },
  { icon: "shield-checkmark-outline", title: "Read Receipts", desc: "Know when your messages have been read.", premium: false },
  { icon: "chatbubble-outline", title: "Unlimited Messages", desc: "Chat with anyone, no restrictions.", premium: false },
  { icon: "person-outline", title: "Extended Profiles", desc: "See full profiles including private photos.", premium: true },
];

export default function PremiumScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [selectedPlan, setSelectedPlan] = useState("quarterly");
  const [travelCity, setTravelCity] = useState<ExploreCity | null>(null);

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const botPad = insets.bottom + (Platform.OS === "web" ? 34 : 20);

  function handleSubscribe() {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert(
      "Connect+ Premium",
      "Premium subscription flow coming soon! This would open the in-app purchase flow.",
      [{ text: "Got it" }]
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: botPad + 100 }}
      >
        {/* Hero gradient */}
        <LinearGradient
          colors={["#7C3AED", "#D946EF", "#F59E0B"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.hero, { paddingTop: topPad + 20 }]}
        >
          <Pressable style={styles.closeBtn} onPress={() => router.back()}>
            <Ionicons name="close" size={22} color="#fff" />
          </Pressable>

          <View style={styles.crownWrap}>
            <Text style={styles.crownEmoji}>👑</Text>
          </View>
          <Text style={styles.heroTitle}>Connect+ Premium</Text>
          <Text style={styles.heroSub}>
            Unlock the full experience — see who wants you, boost your profile, and browse the world.
          </Text>
        </LinearGradient>

        {/* Plan selector */}
        <View style={styles.plansSection}>
          <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>CHOOSE YOUR PLAN</Text>
          <View style={styles.plansRow}>
            {PLANS.map((plan) => {
              const isSelected = selectedPlan === plan.id;
              return (
                <Pressable
                  key={plan.id}
                  style={[
                    styles.planCard,
                    { borderColor: isSelected ? colors.primary : colors.border, backgroundColor: colors.card },
                    isSelected && { borderWidth: 2 },
                  ]}
                  onPress={() => {
                    setSelectedPlan(plan.id);
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  }}
                >
                  {plan.popular && (
                    <View style={[styles.popularBadge, { backgroundColor: colors.primary }]}>
                      <Text style={styles.popularText}>BEST VALUE</Text>
                    </View>
                  )}
                  {plan.save && !plan.popular && (
                    <View style={[styles.popularBadge, { backgroundColor: "#22C55E" }]}>
                      <Text style={styles.popularText}>{plan.save}</Text>
                    </View>
                  )}
                  <Text style={[styles.planLabel, { color: colors.mutedForeground }]}>{plan.label}</Text>
                  <Text style={[styles.planPrice, { color: isSelected ? colors.primary : colors.foreground }]}>
                    {plan.price}
                  </Text>
                  <Text style={[styles.planPer, { color: colors.mutedForeground }]}>/month</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Features list */}
        <View style={[styles.featuresSection, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionLabel, { color: colors.mutedForeground, marginBottom: 4 }]}>WHAT YOU GET</Text>
          {FEATURES.map((f, i) => (
            <View
              key={f.title}
              style={[styles.featureRow, { borderTopColor: colors.border, borderTopWidth: i > 0 ? 1 : 0 }]}
            >
              <View style={[styles.featureIconWrap, {
                backgroundColor: f.premium ? colors.primary + "18" : colors.secondary,
              }]}>
                <Ionicons
                  name={f.icon as any}
                  size={20}
                  color={f.premium ? colors.primary : colors.mutedForeground}
                />
              </View>
              <View style={styles.featureText}>
                <Text style={[styles.featureTitle, { color: colors.foreground }]}>{f.title}</Text>
                <Text style={[styles.featureDesc, { color: colors.mutedForeground }]}>{f.desc}</Text>
              </View>
              {f.premium ? (
                <Ionicons name="star" size={16} color={colors.primary} />
              ) : (
                <Ionicons name="checkmark-circle" size={18} color="#22C55E" />
              )}
            </View>
          ))}
        </View>

        {/* Travel Mode */}
        <View style={[styles.travelSection, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <LinearGradient
            colors={["#0EA5E933", "#7C3AED22"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.travelGradientBg}
          />
          <View style={styles.travelHeader}>
            <View style={styles.travelIconWrap}>
              <Text style={{ fontSize: 22 }}>✈️</Text>
            </View>
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                <Text style={[styles.travelTitle, { color: colors.foreground }]}>Travel Mode</Text>
                <View style={[styles.premiumTag, { backgroundColor: colors.primary }]}>
                  <Text style={styles.premiumTagText}>PREMIUM</Text>
                </View>
              </View>
              <Text style={[styles.travelSub, { color: colors.mutedForeground }]}>
                Appear in any city's grid before you arrive
              </Text>
            </View>
          </View>

          {travelCity ? (
            <View style={[styles.activeTravelBanner, { backgroundColor: "#22C55E18", borderColor: "#22C55E44" }]}>
              <View style={styles.activeTravelLeft}>
                <Text style={{ fontSize: 26 }}>{travelCity.flag}</Text>
                <View>
                  <Text style={[styles.activeTravelCity, { color: colors.foreground }]}>
                    {travelCity.name}
                  </Text>
                  <Text style={[styles.activeTravelLabel, { color: "#22C55E" }]}>
                    ● Now showing here
                  </Text>
                </View>
              </View>
              <Pressable
                onPress={() => { setTravelCity(null); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); }}
                style={[styles.cancelTravelBtn, { borderColor: colors.border }]}
              >
                <Text style={[styles.cancelTravelText, { color: colors.mutedForeground }]}>Cancel</Text>
              </Pressable>
            </View>
          ) : (
            <Text style={[styles.travelPrompt, { color: colors.mutedForeground }]}>
              Pick a city to appear in their grid:
            </Text>
          )}

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 8, paddingTop: 12 }}
          >
            {EXPLORE_CITIES.map((city) => {
              const isActive = travelCity?.id === city.id;
              return (
                <Pressable
                  key={city.id}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                    setTravelCity(isActive ? null : city);
                    if (!isActive) {
                      Alert.alert(
                        `✈️ Travel Mode — ${city.name}`,
                        `Your profile will now appear in ${city.name}'s Nearby grid. Members there will see you as a traveler.`,
                        [{ text: "Got it!" }]
                      );
                    }
                  }}
                  style={[
                    styles.cityChip,
                    {
                      backgroundColor: isActive ? city.accentColor + "22" : colors.background,
                      borderColor: isActive ? city.accentColor : colors.border,
                    },
                  ]}
                >
                  <Text style={{ fontSize: 18 }}>{city.flag}</Text>
                  <View>
                    <Text style={[styles.chipCityName, { color: colors.foreground }]} numberOfLines={1}>
                      {city.name}
                    </Text>
                    <View style={styles.chipOnlineRow}>
                      <View style={[styles.chipDot, { backgroundColor: "#22C55E" }]} />
                      <Text style={[styles.chipOnline, { color: colors.mutedForeground }]}>
                        {city.onlineNow}
                      </Text>
                    </View>
                  </View>
                  {city.isHot && <Text style={{ fontSize: 12 }}>🔥</Text>}
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {/* Testimonials */}
        <View style={styles.testimonialSection}>
          <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>MEMBERS LOVE IT</Text>
          {[
            { name: "Jordan M.", text: "The boost feature got me 3x more views instantly. Worth every penny.", stars: 5 },
            { name: "Casey T.", text: "Incognito mode is a game changer — I can browse without pressure.", stars: 5 },
          ].map((t) => (
            <View key={t.name} style={[styles.testimonial, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.testimonialStars}>
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Ionicons key={i} name="star" size={13} color="#F59E0B" />
                ))}
              </View>
              <Text style={[styles.testimonialText, { color: colors.foreground }]}>"{t.text}"</Text>
              <Text style={[styles.testimonialName, { color: colors.mutedForeground }]}>— {t.name}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Sticky subscribe button */}
      <View style={[styles.footer, { backgroundColor: colors.background, borderTopColor: colors.border, paddingBottom: botPad + 8 }]}>
        <LinearGradient
          colors={["#7C3AED", "#D946EF"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.subscribeGradient}
        >
          <Pressable style={styles.subscribeBtn} onPress={handleSubscribe}>
            <Ionicons name="star" size={18} color="#FFD700" />
            <Text style={styles.subscribeBtnText}>Subscribe Now</Text>
          </Pressable>
        </LinearGradient>
        <Text style={[styles.footerNote, { color: colors.mutedForeground }]}>
          Cancel anytime · Secure payment · No hidden fees
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  hero: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    alignItems: "center",
  },
  closeBtn: {
    alignSelf: "flex-start",
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.25)",
    marginBottom: 16,
  },
  crownWrap: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  crownEmoji: { fontSize: 40 },
  heroTitle: {
    fontSize: 30,
    fontFamily: "Inter_700Bold",
    color: "#fff",
    letterSpacing: -0.5,
    textAlign: "center",
  },
  heroSub: {
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    color: "rgba(255,255,255,0.85)",
    textAlign: "center",
    marginTop: 10,
    lineHeight: 22,
  },
  plansSection: { paddingHorizontal: 16, paddingTop: 24, gap: 12 },
  sectionLabel: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.8,
    marginBottom: 12,
  },
  plansRow: { flexDirection: "row", gap: 10 },
  planCard: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1.5,
    padding: 14,
    alignItems: "center",
    gap: 4,
    position: "relative",
    overflow: "hidden",
  },
  popularBadge: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    paddingVertical: 3,
    alignItems: "center",
  },
  popularText: { fontSize: 9, fontFamily: "Inter_700Bold", color: "#fff", letterSpacing: 0.5 },
  planLabel: { fontSize: 12, fontFamily: "Inter_500Medium", marginTop: 14 },
  planPrice: { fontSize: 22, fontFamily: "Inter_700Bold" },
  planPer: { fontSize: 11, fontFamily: "Inter_400Regular" },
  featuresSection: {
    margin: 16,
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
    gap: 0,
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
  },
  featureIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  featureText: { flex: 1 },
  featureTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  featureDesc: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2, lineHeight: 17 },
  testimonialSection: { paddingHorizontal: 16, gap: 10 },
  testimonial: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    gap: 8,
  },
  testimonialStars: { flexDirection: "row", gap: 3 },
  testimonialText: { fontSize: 14, fontFamily: "Inter_400Regular", lineHeight: 21, fontStyle: "italic" },
  testimonialName: { fontSize: 13, fontFamily: "Inter_500Medium" },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    gap: 8,
  },
  subscribeGradient: { borderRadius: 16, overflow: "hidden" },
  subscribeBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
  },
  subscribeBtnText: { fontSize: 17, fontFamily: "Inter_700Bold", color: "#fff" },
  footerNote: { fontSize: 12, fontFamily: "Inter_400Regular", textAlign: "center" },

  travelSection: {
    margin: 16,
    marginTop: 0,
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
    overflow: "hidden",
  },
  travelGradientBg: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 18,
  },
  travelHeader: { flexDirection: "row", alignItems: "flex-start", gap: 12, marginBottom: 12 },
  travelIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "rgba(14,165,233,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },
  travelTitle: { fontSize: 17, fontFamily: "Inter_700Bold" },
  travelSub: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2, lineHeight: 17 },
  premiumTag: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  premiumTagText: { fontSize: 9, fontFamily: "Inter_700Bold", color: "#fff", letterSpacing: 0.5 },
  travelPrompt: { fontSize: 13, fontFamily: "Inter_400Regular" },
  activeTravelBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  activeTravelLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  activeTravelCity: { fontSize: 15, fontFamily: "Inter_700Bold" },
  activeTravelLabel: { fontSize: 12, fontFamily: "Inter_500Medium", marginTop: 2 },
  cancelTravelBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
  },
  cancelTravelText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  cityChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1.5,
    minWidth: 110,
  },
  chipCityName: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  chipOnlineRow: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 2 },
  chipDot: { width: 5, height: 5, borderRadius: 3 },
  chipOnline: { fontSize: 11, fontFamily: "Inter_400Regular" },
});
