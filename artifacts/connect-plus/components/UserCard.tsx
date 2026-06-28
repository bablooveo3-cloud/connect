import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from "react-native-reanimated";
import { useColors } from "@/hooks/useColors";
import { MockUser, getPhotoSource } from "@/data/mockData";

interface UserCardProps {
  user: MockUser;
  onPress: () => void;
  onLike?: () => void;
  onMessage?: () => void;
  width: number;
  tall?: boolean;
  isLiked?: boolean;
}

export default function UserCard({ user, onPress, onLike, onMessage, width, tall, isLiked }: UserCardProps) {
  const colors = useColors();
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const height = tall ? width * 1.6 : width * 1.3;

  return (
    <Animated.View style={[animStyle, { width, marginBottom: 10 }]}>
      <Pressable
        onPressIn={() => { scale.value = withSpring(0.97, { damping: 15 }); }}
        onPressOut={() => { scale.value = withSpring(1, { damping: 15 }); }}
        onPress={onPress}
      >
        <View style={[styles.card, { borderRadius: 14, height, borderColor: user.isBoosted ? "#F59E0B" : "transparent", borderWidth: user.isBoosted ? 2 : 0 }]}>
          <Image
            source={getPhotoSource(user.photoKey)}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            transition={200}
          />

          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.12)", "rgba(0,0,0,0.82)"]}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 0.25 }}
            end={{ x: 0, y: 1 }}
          />

          {/* Boost badge */}
          {user.isBoosted && (
            <View style={styles.boostBadge}>
              <Ionicons name="flash" size={10} color="#F59E0B" />
              <Text style={styles.boostText}>Boosted</Text>
            </View>
          )}

          {/* Top row */}
          <View style={styles.topRow}>
            {user.isOnline ? (
              <View style={styles.onlinePill}>
                <View style={styles.onlineDot} />
                <Text style={styles.onlineText}>Online</Text>
              </View>
            ) : (
              <View />
            )}
            {user.isVerified && (
              <View style={[styles.verifiedBadge, { backgroundColor: colors.primary }]}>
                <Ionicons name="checkmark" size={10} color="#fff" />
              </View>
            )}
          </View>

          {/* Bottom info */}
          <View style={styles.info}>
            <Text style={styles.name} numberOfLines={1}>
              {user.name}, {user.age}
            </Text>
            <View style={styles.metaRow}>
              {user.height ? (
                <Text style={styles.metaText}>{user.height}</Text>
              ) : (
                <Text style={styles.metaText}>{user.pronouns}</Text>
              )}
              <Text style={styles.dot}>·</Text>
              <Ionicons name="location-outline" size={11} color="rgba(255,255,255,0.7)" />
              <Text style={styles.metaText}>{user.distance < 1 ? `${Math.round(user.distance * 1000)}m` : `${user.distance}km`}</Text>
            </View>

            {/* Action row */}
            <View style={styles.actionRow}>
              <Pressable
                style={[styles.actionBtn, { backgroundColor: "rgba(0,0,0,0.5)" }]}
                onPress={(e) => { e.stopPropagation(); onMessage?.(); }}
                hitSlop={6}
              >
                <Ionicons name="chatbubble-ellipses" size={14} color="#fff" />
              </Pressable>
              <Pressable
                style={[styles.actionBtn, {
                  backgroundColor: isLiked ? "#EF4444" : colors.primary,
                }]}
                onPress={(e) => { e.stopPropagation(); onLike?.(); }}
                hitSlop={6}
              >
                <Ionicons name={isLiked ? "heart" : "heart-outline"} size={14} color="#fff" />
              </Pressable>
            </View>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: "hidden",
    backgroundColor: "#1A0533",
  },
  topRow: {
    position: "absolute",
    top: 10,
    left: 10,
    right: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  onlinePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(0,0,0,0.45)",
    borderRadius: 100,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  onlineDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#22C55E" },
  onlineText: { fontSize: 10, fontFamily: "Inter_500Medium", color: "#fff" },
  verifiedBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  boostBadge: {
    position: "absolute",
    top: 34,
    right: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    backgroundColor: "rgba(0,0,0,0.55)",
    borderRadius: 100,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  boostText: { fontSize: 9, fontFamily: "Inter_600SemiBold", color: "#F59E0B" },
  info: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 10,
  },
  name: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
    letterSpacing: -0.2,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    marginTop: 2,
    marginBottom: 8,
  },
  metaText: { fontSize: 10, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.75)" },
  dot: { color: "rgba(255,255,255,0.4)", fontSize: 10 },
  actionRow: {
    flexDirection: "row",
    gap: 6,
    justifyContent: "flex-end",
  },
  actionBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
});
