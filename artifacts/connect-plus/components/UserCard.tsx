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

export default function UserCard({ user, onPress, width, tall }: UserCardProps) {
  const colors = useColors();
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const height = tall ? width * 1.55 : width * 1.2;
  const distLabel = user.distance < 1
    ? `${Math.round(user.distance * 1000)}m`
    : `${user.distance.toFixed(1)} km`;

  return (
    <Animated.View style={[animStyle, { width, marginBottom: 3 }]}>
      <Pressable
        onPressIn={() => { scale.value = withSpring(0.97, { damping: 18, stiffness: 300 }); }}
        onPressOut={() => { scale.value = withSpring(1, { damping: 18, stiffness: 300 }); }}
        onPress={onPress}
      >
        <View
          style={[
            styles.card,
            {
              height,
              borderRadius: 6,
              borderColor: user.isBoosted ? "#F59E0B" : "transparent",
              borderWidth: user.isBoosted ? 1.5 : 0,
            },
          ]}
        >
          {/* Photo */}
          <Image
            source={getPhotoSource(user.photoKey)}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            transition={150}
          />

          {/* Gradient — only bottom third, subtle */}
          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.55)"]}
            style={[StyleSheet.absoluteFill, { borderRadius: 6 }]}
            start={{ x: 0, y: 0.55 }}
            end={{ x: 0, y: 1 }}
          />

          {/* Online dot — top right */}
          {user.isOnline && (
            <View style={styles.onlineDot} />
          )}

          {/* Boost flash — top left, tiny */}
          {user.isBoosted && (
            <View style={styles.boostFlash}>
              <Ionicons name="flash" size={9} color="#F59E0B" />
            </View>
          )}

          {/* Bottom info */}
          <View style={styles.info}>
            <View style={styles.nameRow}>
              <Text style={styles.name} numberOfLines={1}>
                {user.name}, {user.age}
              </Text>
              {user.isVerified && (
                <Ionicons name="checkmark-circle" size={12} color={colors.primary} style={{ marginLeft: 4 }} />
              )}
            </View>
            <Text style={styles.dist}>{distLabel}</Text>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: "hidden",
    backgroundColor: "#111",
  },
  onlineDot: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#22C55E",
    borderWidth: 1.5,
    borderColor: "#000",
  },
  boostFlash: {
    position: "absolute",
    top: 5,
    left: 5,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
  },
  info: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 7,
    paddingBottom: 7,
    paddingTop: 4,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  name: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
    color: "#fff",
    letterSpacing: -0.2,
    flexShrink: 1,
  },
  dist: {
    fontSize: 10,
    fontFamily: "Inter_400Regular",
    color: "rgba(255,255,255,0.65)",
    marginTop: 1,
  },
});
