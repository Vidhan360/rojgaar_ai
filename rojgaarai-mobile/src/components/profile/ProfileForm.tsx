import React from "react";
import { View } from "react-native";

import TextField from "@/components/common/TextField";
import { CandidateProfileUpdate } from "@/types/profile";

interface Props {
  value: CandidateProfileUpdate;
  onChange: (value: CandidateProfileUpdate) => void;
}

export default function ProfileForm({
  value,
  onChange,
}: Props) {
  function update<K extends keyof CandidateProfileUpdate>(
    key: K,
    val: CandidateProfileUpdate[K]
  ) {
    onChange({
      ...value,
      [key]: val,
    });
  }

  return (
    <View>
      <TextField
        label="Headline"
        value={value.headline ?? ""}
        onChangeText={(t) =>
          update("headline", t)
        }
      />

      <TextField
        label="Bio"
        value={value.bio ?? ""}
        multiline
        onChangeText={(t) =>
          update("bio", t)
        }
      />

      <TextField
        label="Education"
        value={value.education ?? ""}
        onChangeText={(t) =>
          update("education", t)
        }
      />

      <TextField
        label="Experience"
        keyboardType="numeric"
        value={
          value.experience_years?.toString() ??
          ""
        }
        onChangeText={(t) =>
          update(
            "experience_years",
            Number(t)
          )
        }
      />

      <TextField
        label="Preferred Location"
        value={
          value.preferred_location ?? ""
        }
        onChangeText={(t) =>
          update(
            "preferred_location",
            t
          )
        }
      />

      <TextField
        label="Expected Salary"
        keyboardType="numeric"
        value={
          value.expected_salary?.toString() ??
          ""
        }
        onChangeText={(t) =>
          update(
            "expected_salary",
            Number(t)
          )
        }
      />
    </View>
  );
}