import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

import RegisterForm from "../../components/auth/RegisterForm";

export default function RegisterScreen() {
  return (
    <LinearGradient
      colors={["#EEF4FF", "#FFFFFF", "#EEF2FF"]}
      style={styles.container}
    >
      <KeyboardAvoidingView
        behavior={
          Platform.OS === "ios"
            ? "padding"
            : undefined
        }
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.logoContainer}>
            <View style={styles.logo}>
              <Text style={styles.logoText}>⚡</Text>
            </View>

            <Text style={styles.brand}>
              RojgaarAI
            </Text>

            <Text style={styles.subtitle}>
              AI Powered Career Intelligence
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.title}>
              Create Account
            </Text>

            <Text style={styles.description}>
              Join RojgaarAI and unlock AI
              powered career guidance.
            </Text>

            <RegisterForm />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 24,
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 30,
  },

  logo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },

  logoText: {
    fontSize: 36,
    color: "#fff",
  },

  brand: {
    fontSize: 34,
    fontWeight: "800",
    color: "#1E3A8A",
  },

  subtitle: {
    fontSize: 16,
    color: "#64748B",
    marginTop: 6,
  },

  card: {
    backgroundColor: "rgba(255,255,255,0.85)",
    borderRadius: 24,
    padding: 24,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#0F172A",
  },

  description: {
    color: "#64748B",
    marginTop: 8,
    marginBottom: 24,
  },
});