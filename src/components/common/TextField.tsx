import React from "react";
import {
  Text,
  TextInput,
  View,
  StyleSheet,
  TextInputProps,
} from "react-native";
import { Mail } from "lucide-react-native";

interface Props extends TextInputProps {
  label: string;
  error?: string;
}

export default function TextField({
  label,
  error,
  ...props
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.inputContainer}>
        <Mail
          size={20}
          color="#64748B"
        />

        <TextInput
          {...props}
          placeholderTextColor="#94A3B8"
          style={styles.input}
        />
      </View>

      {error ? (
        <Text style={styles.error}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },

  label: {
    marginBottom: 8,
    color: "#0F172A",
    fontWeight: "600",
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    height: 58,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  input: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: "#0F172A",
  },

  error: {
    marginTop: 6,
    color: "#EF4444",
    fontSize: 12,
  },
});