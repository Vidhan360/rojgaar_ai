import React, { useEffect } from "react";
import { StyleSheet } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";

export default function AnimatedGradient() {
  const translateX1 = useSharedValue(-20);
  const translateY1 = useSharedValue(0);

  const translateX2 = useSharedValue(20);
  const translateY2 = useSharedValue(0);

  useEffect(() => {
    translateX1.value = withRepeat(
      withTiming(35, {
        duration: 6500,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true
    );

    translateY1.value = withRepeat(
      withTiming(30, {
        duration: 5500,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true
    );

    translateX2.value = withRepeat(
      withTiming(-35, {
        duration: 7500,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true
    );

    translateY2.value = withRepeat(
      withTiming(-40, {
        duration: 6200,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true
    );
  }, []);

  const blobOne = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX1.value },
      { translateY: translateY1.value },
    ],
  }));

  const blobTwo = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX2.value },
      { translateY: translateY2.value },
    ],
  }));

  return (
    <>
      <Animated.View style={[styles.circle1, blobOne]}>
        <LinearGradient
          colors={["#2563EB", "#60A5FA"]}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      <Animated.View style={[styles.circle2, blobTwo]}>
        <LinearGradient
          colors={["#7C3AED", "#A78BFA"]}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
    </>
  );
}

const styles = StyleSheet.create({
  circle1: {
    position: "absolute",
    width: 320,
    height: 320,
    borderRadius: 320,
    top: -120,
    left: -100,
    overflow: "hidden",
    opacity: 0.22,
  },

  circle2: {
    position: "absolute",
    width: 340,
    height: 340,
    borderRadius: 340,
    bottom: -140,
    right: -110,
    overflow: "hidden",
    opacity: 0.22,
  },
});