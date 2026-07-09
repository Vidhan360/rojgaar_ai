import React from "react";

import {
  TouchableOpacity,
  ActivityIndicator,
  Text,
} from "react-native";

import { Colors } from "../../theme/colors";

interface Props {
  title: string;
  loading?: boolean;
  onPress: () => void;
}

export default function Button({
  title,
  loading = false,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={loading}
      onPress={onPress}
      style={{
        height: 56,
        borderRadius: 16,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: Colors.primary,
      }}
    >
      {loading ? (
        <ActivityIndicator color="white" />
      ) : (
        <Text
          style={{
            color: "white",
            fontSize: 16,
            fontWeight: "700",
          }}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}