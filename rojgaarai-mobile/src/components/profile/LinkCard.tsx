import React from "react";
import {
  Alert,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import {
  FileText,
  Globe,
  ChevronRight,
} from "lucide-react-native";
import { FontAwesome } from "@expo/vector-icons";

import GlassCard from "@/components/common/GlassCard";

interface Props {
  resume?: string | null;
  github?: string | null;
  linkedin?: string | null;
  portfolio?: string | null;
}

interface LinkItemProps {
  title: string;
  value?: string | null;
  icon: React.ReactNode;
}

function LinkItem({
  title,
  value,
  icon,
}: LinkItemProps) {
  async function openLink() {
    if (!value) {
      Alert.alert(
        "Not Available",
        `${title} has not been added yet.`
      );
      return;
    }

    const supported = await Linking.canOpenURL(value);

    if (!supported) {
      Alert.alert(
        "Invalid URL",
        "Unable to open this link."
      );
      return;
    }

    await Linking.openURL(value);
  }

  return (
    <Pressable
      style={styles.item}
      onPress={openLink}
    >
      <View style={styles.left}>
        {icon}

        <Text style={styles.label}>
          {title}
        </Text>
      </View>

      <ChevronRight
        size={18}
        color="#94A3B8"
      />
    </Pressable>
  );
}

export default function LinkCard({
  resume,
  github,
  linkedin,
  portfolio,
}: Props) {
  return (
    <GlassCard>
      <Text style={styles.title}>
        Links
      </Text>

      <LinkItem
        title="Resume"
        value={resume}
        icon={
          <FileText
            size={20}
            color="#2563EB"
          />
        }
      />

      <LinkItem
        title="GitHub"
        value={github}
        icon={
          <FontAwesome
            name="github"
            size={20}
            color="#2563EB"
          />
        }
      />

      <LinkItem
        title="LinkedIn"
        value={linkedin}
        icon={
          <FontAwesome
            name="linkedin"
            size={20}
            color="#2563EB"
          />
        }
      />

      <LinkItem
        title="Portfolio"
        value={portfolio}
        icon={
          <Globe
            size={20}
            color="#2563EB"
          />
        }
      />
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 18,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
  },

  label: {
    marginLeft: 14,
    fontSize: 16,
    fontWeight: "600",
    color: "#0F172A",
  },
});