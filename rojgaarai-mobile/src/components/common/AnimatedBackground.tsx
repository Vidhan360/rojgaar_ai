import React, { useEffect } from "react";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  Easing,
} from "react-native-reanimated";
import { StyleSheet, View } from "react-native";

export default function AnimatedBackground() {
  const move1 = useSharedValue(0);
  const move2 = useSharedValue(0);

  useEffect(() => {
    move1.value = withRepeat(
      withTiming(40, {
        duration: 5000,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true
    );

    move2.value = withRepeat(
      withTiming(-30, {
        duration: 7000,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true
    );
  }, []);

  const blob1 = useAnimatedStyle(() => ({
    transform: [
      { translateX: move1.value },
      { translateY: move1.value },
    ],
  }));

  const blob2 = useAnimatedStyle(() => ({
    transform: [
      { translateX: move2.value },
      { translateY: move2.value },
    ],
  }));

  return (
    <View style={StyleSheet.absoluteFill}>
      <Animated.View style={[styles.blob1, blob1]} />
      <Animated.View style={[styles.blob2, blob2]} />
    </View>
  );
}

const styles = StyleSheet.create({
  blob1: {
    position: "absolute",
    width: 260,
    height: 260,
    borderRadius: 200,
    backgroundColor: "#3B82F6",
    opacity: 0.18,
    top: -80,
    left: -50,
  },

  blob2: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 300,
    backgroundColor: "#8B5CF6",
    opacity: 0.18,
    bottom: -120,
    right: -80,
  },
});