import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from "react-native";

import { BlurView } from "expo-blur";

import AnimatedGradient from "../../components/common/AnimatedGradient";
import LoginHeader from "../../components/auth/LoginHeader";
import LoginForm from "../../components/auth/LoginForm";

export default function LoginScreen() {
  return (
    <>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#EEF4FF"
      />

      <SafeAreaView style={styles.container}>
        <AnimatedGradient />

        <KeyboardAvoidingView
          style={styles.flex}
          behavior={
            Platform.OS === "ios"
              ? "padding"
              : undefined
          }
        >
          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scroll}
          >
            <BlurView
              intensity={70}
              tint="light"
              style={styles.card}
            >
              <LoginHeader />

              <LoginForm />
            </BlurView>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EEF4FF",
  },

  flex: {
    flex: 1,
  },

  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 24,
  },

  card: {
    borderRadius: 30,

    overflow: "hidden",

    padding: 28,

    borderWidth: 1,

    borderColor: "rgba(255,255,255,0.5)",

    backgroundColor: "rgba(255,255,255,0.18)",

    shadowColor: "#2563EB",

    shadowOpacity: 0.25,

    shadowRadius: 30,

    shadowOffset: {
      width: 0,
      height: 15,
    },

    elevation: 15,
  },
});