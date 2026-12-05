import React from "react";
import {
  StyleSheet,
  Text,
  View,
  Pressable,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { User, Pencil } from "lucide-react-native";

import { CandidateProfile } from "@/types/profile";
import { useAuthStore } from "@/store/authStore";

interface Props {
  profile: CandidateProfile;
  onToggleEdit: () => void;
}

export default function ProfileHeader({
  profile,
  onToggleEdit,
}: Props) {
  const user = useAuthStore(
    (state) => state.user
  );

  return (
    <LinearGradient
      colors={["#2563EB", "#4F46E5"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <View style={styles.topRow}>
        <View style={styles.avatar}>
          <User
            size={42}
            color="#FFFFFF"
          />
        </View>

        <Pressable
          style={styles.editButton}
          onPress={onToggleEdit}
        >
          <Pencil
            size={18}
            color="#FFFFFF"
          />
        </Pressable>
      </View>

      <Text style={styles.name}>
        {user?.full_name ?? "User"}
      </Text>

      <Text style={styles.headline}>
        {profile.headline ||
          "Complete your profile"}
      </Text>

      <Text style={styles.bio}>
        {profile.bio ||
          "Complete your profile to improve AI recommendations."}
      </Text>

      <View style={styles.badge}>
       <Text style={styles.badgeText}>
  {user?.role === "candidate"
    ? "CANDIDATE"
    : user?.role === "recruiter"
    ? "RECRUITER"
    : (user?.role ?? "USER").toUpperCase()}
</Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 28,
    padding: 22,
    marginBottom: 20,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  avatar: {
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: "rgba(255,255,255,0.18)",
    justifyContent: "center",
    alignItems: "center",
  },

  editButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.18)",
    justifyContent: "center",
    alignItems: "center",
  },

  name: {
    marginTop: 20,
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "800",
  },

  headline: {
    marginTop: 6,
    color: "#DBEAFE",
    fontSize: 17,
    fontWeight: "600",
  },

  bio: {
    marginTop: 10,
    color: "#E0E7FF",
    fontSize: 15,
    lineHeight: 22,
  },

  badge: {
    alignSelf: "flex-start",
    marginTop: 18,
    backgroundColor: "rgba(255,255,255,0.18)",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
  },

  badgeText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 12,
    letterSpacing: 1,
  },
});