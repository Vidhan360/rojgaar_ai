import React from "react";
import {
  TextInput,
  TextInputProps,
  View,
  Text,
} from "react-native";

import { Colors } from "../../theme/colors";

interface Props extends TextInputProps {
  label: string;
  error?: string;
}

export default function Input({
  label,
  error,
  ...props
}: Props) {
  return (
    <View style={{ marginBottom: 18 }}>
      <Text
        style={{
          fontSize: 14,
          fontWeight: "600",
          color: Colors.text,
          marginBottom: 8,
        }}
      >
        {label}
      </Text>

      <TextInput
        {...props}
        placeholderTextColor="#94A3B8"
        style={{
          height: 56,
          borderRadius: 16,
          borderWidth: 1,
          borderColor: error
            ? Colors.danger
            : Colors.border,
          paddingHorizontal: 16,
          backgroundColor: "white",
          fontSize: 16,
        }}
      />

      {!!error && (
        <Text
          style={{
            color: Colors.danger,
            marginTop: 6,
            fontSize: 12,
          }}
        >
          {error}
        </Text>
      )}
    </View>
  );
}