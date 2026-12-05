import React from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import Animated, {
  FadeInUp,
} from "react-native-reanimated";

import TextField from "../common/TextField";
import PasswordField from "../common/PasswordField";
import PrimaryButton from "../common/PrimaryButton";

import { useAuth } from "../../hooks/useAuth";

const schema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(4, "Password must be at least 4 characters"),
});

type LoginFormData = z.infer<typeof schema>;

export default function LoginForm() {
  const { login, loading } = useAuth();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    const success = await login(
      data.username,
      data.password
    );

    if (!success) {
      Alert.alert(
        "Login Failed",
        "Invalid username or password."
      );
      return;
    }

    router.replace("/(tabs)/home");
  };

  return (
    <Animated.View
      entering={FadeInUp.duration(700).delay(200)}
    >
      <Controller
        control={control}
        name="username"
        render={({ field: { value, onChange } }) => (
          <TextField
            label="Username"
            placeholder="Enter username"
            value={value}
            onChangeText={onChange}
            autoCapitalize="none"
            autoCorrect={false}
            error={errors.username?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="password"
        render={({ field: { value, onChange } }) => (
          <PasswordField
            label="Password"
            placeholder="Enter password"
            value={value}
            onChangeText={onChange}
            error={errors.password?.message}
          />
        )}
      />

      <Pressable
        style={styles.forgotContainer}
      >
        <Text style={styles.forgot}>
          Forgot Password?
        </Text>
      </Pressable>

      <PrimaryButton
        title="Login"
        loading={loading}
        onPress={handleSubmit(onSubmit)}
      />

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Don't have an account?
        </Text>

        <Pressable
          onPress={() =>
            router.push("/(auth)/register")
          }
        >
          <Text style={styles.signUp}>
            {" "}
            Sign Up
          </Text>
        </Pressable>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  forgotContainer: {
    alignItems: "flex-end",
    marginBottom: 24,
  },

  forgot: {
    color: "#2563EB",
    fontWeight: "600",
  },

  footer: {
    marginTop: 28,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  footerText: {
    color: "#64748B",
    fontSize: 15,
  },

  signUp: {
    color: "#2563EB",
    fontWeight: "700",
    fontSize: 15,
  },
});