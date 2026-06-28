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
  width: number;
  tall?: boolean;
}

export default function UserCard({ user, onPress, onLike, width, tall }: UserCardProps) {
  const colors = useColors();
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const height = tall ? width * 1.6 : width * 1.3;

  return (
    <Animated.View style={[animStyle, { width, marginBottom: 12 }]}>
      <Pressable
        onPressIn={() => { scale.value = withSpring(0.97, { damping: 15 }); }}
        onPressOut={() => { scale.value = withSpring(1, { damping: 15 }); }}
        onPress={onPress}
      >
        <View style={[styles.card, { borderRadius: colors.radius, height }]}>
          <Image
            source={getPhotoSource(user.photoKey)}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            transition={200}
          />

          {/* Full gradient overlay from middle to bottom */}
          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.15)", "rgba(0,0,0,0.75)"]}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 0.3 }}
            end={{ x: 0, y: 1 }}
          />

          {/* Top row badges */}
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
              <Text style={styles.pronouns}>{user.pronouns}</Text>
              <Text style={styles.dot}>·</Text>
              <Ionicons name="location-outline" size={11} color="rgba(255,255,255,0.7)" />
              <Text style={styles.distance}>{user.distance} km</Text>
            </View>

            {/* Quick action */}
            <Pressable
              style={[styles.likeBtn, { backgroundColor: colors.primary }]}
              onPress={(e) => { e.stopPropagation(); onLike?.(); }}
              hitSlop={8}
            >
              <Ionicons name="heart-outline" size={16} color="#fff" />
            </Pressable>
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
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  onlineDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#22C55E",
  },
  onlineText: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    color: "#fff",
  },
  verifiedBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  info: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    paddingBottom: 12,
  },
  name: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
    letterSpacing: -0.2,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 3,
  },
  pronouns: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    color: "rgba(255,255,255,0.75)",
  },
  dot: { color: "rgba(255,255,255,0.4)", fontSize: 11 },
  distance: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    color: "rgba(255,255,255,0.75)",
  },
  likeBtn: {
    position: "absolute",
    bottom: 12,
    right: 12,
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
});
