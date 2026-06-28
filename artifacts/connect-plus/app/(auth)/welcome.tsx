import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withDelay,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const { width, height } = Dimensions.get("window");

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();

  const logoScale = useSharedValue(0.8);
  const logoOpacity = useSharedValue(0);
  const contentOpacity = useSharedValue(0);
  const buttonsTranslate = useSharedValue(24);
  const buttonsOpacity = useSharedValue(0);

  useEffect(() => {
    logoOpacity.value = withTiming(1, { duration: 500 });
    logoScale.value = withSpring(1, { damping: 12 });
    contentOpacity.value = withDelay(300, withTiming(1, { duration: 500 }));
    buttonsOpacity.value = withDelay(500, withTiming(1, { duration: 400 }));
    buttonsTranslate.value = withDelay(500, withSpring(0, { damping: 14 }));
  }, []);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));
  const contentStyle = useAnimatedStyle(() => ({ opacity: contentOpacity.value }));
  const buttonsStyle = useAnimatedStyle(() => ({
    opacity: buttonsOpacity.value,
    transform: [{ translateY: buttonsTranslate.value }],
  }));

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 48);
  const botPad = insets.bottom + (Platform.OS === "web" ? 34 : 40);

  return (
    <LinearGradient
      colors={["#0D0010", "#2D0052", "#5B21B6", "#7C3AED"]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 0.6, y: 1 }}
    >
      {/* Decorative blobs */}
      <View style={[styles.blob, styles.blob1]} />
      <View style={[styles.blob, styles.blob2]} />
      <View style={[styles.blob, styles.blob3]} />

      <View style={[styles.content, { paddingTop: topPad, paddingBottom: botPad }]}>
        {/* Logo */}
        <Animated.View style={[styles.logoWrap, logoStyle]}>
          <View style={styles.logoRing}>
            <LinearGradient
              colors={["#fff", "#F3E8FF"]}
              style={styles.logoCircle}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons name="heart" size={44} color="#7C3AED" />
            </LinearGradient>
          </View>
        </Animated.View>

        {/* Title */}
        <Animated.View style={[styles.titleWrap, contentStyle]}>
          <Text style={styles.appName}>Connect+</Text>
          <Text style={styles.tagline}>Your authentic community</Text>
        </Animated.View>

        {/* Feature highlights */}
        <Animated.View style={[styles.features, contentStyle]}>
          {[
            { icon: "shield-checkmark-outline" as const, text: "Safe & inclusive space" },
            { icon: "location-outline" as const, text: "Meet people nearby" },
            { icon: "heart-outline" as const, text: "Authentic connections" },
          ].map(({ icon, text }) => (
            <View key={text} style={styles.featureRow}>
              <View style={styles.featureIcon}>
                <Ionicons name={icon} size={16} color="rgba(255,255,255,0.9)" />
              </View>
              <Text style={styles.featureText}>{text}</Text>
            </View>
          ))}
        </Animated.View>

        <View style={styles.spacer} />

        {/* Buttons */}
        <Animated.View style={[styles.buttons, buttonsStyle]}>
          <Pressable
            style={({ pressed }) => [styles.primaryBtn, pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] }]}
            onPress={() => router.push("/(auth)/register")}
          >
            <Text style={styles.primaryBtnText}>Get Started</Text>
            <View style={styles.primaryBtnArrow}>
              <Ionicons name="arrow-forward" size={18} color="#7C3AED" />
            </View>
          </Pressable>

          <Pressable
            style={({ pressed }) => [styles.secondaryBtn, pressed && { opacity: 0.8 }]}
            onPress={() => router.push("/(auth)/login")}
          >
            <Text style={styles.secondaryBtnText}>I already have an account</Text>
          </Pressable>

          <Text style={styles.terms}>
            By continuing, you agree to our Terms of Service and Privacy Policy
          </Text>
        </Animated.View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  blob: {
    position: "absolute",
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.06)",
  },
  blob1: {
    width: width * 0.85,
    height: width * 0.85,
    top: -width * 0.25,
    right: -width * 0.2,
  },
  blob2: {
    width: width * 0.6,
    height: width * 0.6,
    bottom: height * 0.15,
    left: -width * 0.25,
  },
  blob3: {
    width: width * 0.4,
    height: width * 0.4,
    bottom: height * 0.05,
    right: -width * 0.05,
  },
  content: {
    flex: 1,
    paddingHorizontal: 28,
    alignItems: "center",
  },
  logoWrap: { marginBottom: 32 },
  logoRing: {
    width: 108,
    height: 108,
    borderRadius: 54,
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.25)",
    alignItems: "center",
    justifyContent: "center",
  },
  logoCircle: {
    width: 92,
    height: 92,
    borderRadius: 46,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#7C3AED",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.5,
    shadowRadius: 24,
    elevation: 12,
  },
  titleWrap: { alignItems: "center", marginBottom: 36 },
  appName: {
    fontSize: 52,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
    letterSpacing: -2,
  },
  tagline: {
    fontSize: 16,
    fontFamily: "Inter_400Regular",
    color: "rgba(255,255,255,0.6)",
    marginTop: 6,
    letterSpacing: 0.2,
  },
  features: { width: "100%", gap: 14 },
  featureRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  featureIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  featureText: {
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    color: "rgba(255,255,255,0.8)",
  },
  spacer: { flex: 1 },
  buttons: { width: "100%", gap: 12, alignItems: "center" },
  primaryBtn: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingVertical: 17,
    paddingHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  primaryBtnText: {
    flex: 1,
    fontSize: 17,
    fontFamily: "Inter_700Bold",
    color: "#7C3AED",
    textAlign: "center",
  },
  primaryBtnArrow: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F3E8FF",
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryBtn: {
    width: "100%",
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.3)",
    borderRadius: 18,
    paddingVertical: 17,
    alignItems: "center",
  },
  secondaryBtnText: {
    fontSize: 16,
    fontFamily: "Inter_500Medium",
    color: "rgba(255,255,255,0.85)",
  },
  terms: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    color: "rgba(255,255,255,0.3)",
    textAlign: "center",
    paddingHorizontal: 12,
    lineHeight: 18,
  },
});
