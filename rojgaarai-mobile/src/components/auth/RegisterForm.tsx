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

import TextField from "../common/TextField";
import PasswordField from "../common/PasswordField";
import PrimaryButton from "../common/PrimaryButton";

import { useRegister } from "../../hooks/useRegister";

const schema = z
  .object({
    full_name: z.string().min(2, "Full name is required"),

    email: z.string().email("Invalid email"),

    password: z
      .string()
      .min(4, "Minimum 4 characters"),

    confirmPassword: z
      .string()
      .min(4, "Minimum 4 characters"),
  })
  .refine(
    (data) =>
      data.password === data.confirmPassword,
    {
      message: "Passwords do not match",
      path: ["confirmPassword"],
    }
  );

type FormData = z.infer<typeof schema>;

export default function RegisterForm() {
  const { register, loading } = useRegister();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  async function onSubmit(data: FormData) {
    const success = await register(
      data.full_name,
      data.email,
      data.password
    );

    if (!success) {
      Alert.alert(
        "Registration Failed",
        "Please try again."
      );

      return;
    }

    Alert.alert(
      "Success",
      "Account created successfully.",
      [
        {
          text: "Login",
          onPress: () =>
            router.replace("/(auth)/login"),
        },
      ]
    );
  }

  return (
    <>
      <Controller
        control={control}
        name="full_name"
        render={({ field }) => (
          <TextField
            label="Full Name"
            placeholder="John Doe"
            value={field.value}
            onChangeText={field.onChange}
            error={errors.full_name?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="email"
        render={({ field }) => (
          <TextField
            label="Email"
            placeholder="john@gmail.com"
            value={field.value}
            onChangeText={field.onChange}
            autoCapitalize="none"
            error={errors.email?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="password"
        render={({ field }) => (
          <PasswordField
            label="Password"
            placeholder="Password"
            value={field.value}
            onChangeText={field.onChange}
            error={errors.password?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="confirmPassword"
        render={({ field }) => (
          <PasswordField
            label="Confirm Password"
            placeholder="Confirm Password"
            value={field.value}
            onChangeText={field.onChange}
            error={
              errors.confirmPassword?.message
            }
          />
        )}
      />

      <PrimaryButton
        title="Create Account"
        loading={loading}
        onPress={handleSubmit(onSubmit)}
      />

      <View style={styles.footer}>
        <Text>Already have an account?</Text>

        <Pressable
          onPress={() =>
            router.replace("/(auth)/login")
          }
        >
          <Text style={styles.login}>
            {" "}
            Login
          </Text>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  footer: {
    marginTop: 25,
    flexDirection: "row",
    justifyContent: "center",
  },

  login: {
    color: "#2563EB",
    fontWeight: "700",
  },
});