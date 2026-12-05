import React, { useState } from "react";
import {
  Text,
  TextInput,
  View,
  StyleSheet,
  TextInputProps,
  Pressable,
} from "react-native";
import {
  Lock,
  Eye,
  EyeOff,
} from "lucide-react-native";

interface Props extends TextInputProps {
  label: string;
  error?: string;
}

export default function PasswordField({
  label,
  error,
  ...props
}: Props) {
  const [hidden, setHidden] = useState(true);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.inputContainer}>
        <Lock
          size={20}
          color="#64748B"
        />

        <TextInput
          {...props}
          secureTextEntry={hidden}
          placeholderTextColor="#94A3B8"
          style={styles.input}
        />

        <Pressable
          onPress={() =>
            setHidden(!hidden)
          }
        >
          {hidden ? (
            <Eye
              size={20}
              color="#64748B"
            />
          ) : (
            <EyeOff
              size={20}
              color="#64748B"
            />
          )}
        </Pressable>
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
    marginBottom: 22,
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
    marginHorizontal: 12,
    fontSize: 16,
    color: "#0F172A",
  },

  error: {
    marginTop: 6,
    color: "#EF4444",
    fontSize: 12,
  },
});