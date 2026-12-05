import React, { useMemo, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import AnimatedBackground from "@/components/common/AnimatedBackground";
import PrimaryButton from "@/components/common/PrimaryButton";
import Loader from "@/components/common/Loader";

import ProfileHeader from "@/components/profile/ProfileHeader";
import ProfileForm from "@/components/profile/ProfileForm";
import InfoCard from "@/components/profile/InfoCard";
import SkillSection from "@/components/profile/SkillSection";
import ProjectSection from "@/components/profile/ProjectSection";
import LinkCard from "@/components/profile/LinkCard";
import LogoutCard from "@/components/profile/LogoutCard";

import { useProfile } from "@/hooks/useProfile";
import { profileService } from "@/services/profile.service";
import { CandidateProfileUpdate } from "@/types/profile";

export default function ProfileScreen() {
  const queryClient = useQueryClient();

  const {
    data: profile,
    isLoading,
  } = useProfile();

  const [editing, setEditing] =
    useState(false);

  const [form, setForm] =
    useState<CandidateProfileUpdate>({});

  const mutation = useMutation({
    mutationFn: profileService.updateProfile,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["profile"],
      });

      setEditing(false);
    },
  });

  const values: CandidateProfileUpdate =
    useMemo(() => {
      if (!profile) return {};

      return {
        headline: profile.headline,
        bio: profile.bio,
        education: profile.education,
        experience_years:
          profile.experience_years,
        preferred_location:
          profile.preferred_location,
        expected_salary:
          profile.expected_salary,
      };
    }, [profile]);

  if (isLoading || !profile) {
    return <Loader />;
  }

  const current =
    Object.keys(form).length === 0
      ? values
      : form;

  function toggleEdit() {
    if (!editing) {
      setForm(values);
    }

    setEditing((prev) => !prev);
  }

  function handleSave() {
    mutation.mutate(form);
  }

  return (
    <SafeAreaView style={styles.container}>
      <AnimatedBackground />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={
          styles.content
        }
      >
        <ProfileHeader
          profile={profile}
          onToggleEdit={toggleEdit}
        />

        {editing ? (
          <>
            <ProfileForm
              value={current}
              onChange={setForm}
            />

            <PrimaryButton
              title={
                mutation.isPending
                  ? "Saving..."
                  : "Save Profile"
              }
              loading={mutation.isPending}
              onPress={handleSave}
            />
          </>
        ) : (
          <>
            <InfoCard
              profile={profile}
            />

            <View style={styles.space} />

            <SkillSection
              skills={profile.skills}
            />

            <View style={styles.space} />

            <ProjectSection
              title="Projects"
              items={profile.projects}
            />

            <View style={styles.space} />

            <ProjectSection
              title="Certifications"
              items={
                profile.certifications
              }
            />

            <View style={styles.space} />

            <LinkCard
              resume={profile.resume_url}
              github={profile.github_url}
              linkedin={
                profile.linkedin_url
              }
              portfolio={
                profile.portfolio_url
              }
            />

            <View style={styles.space} />

            <LogoutCard />
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  content: {
    padding: 20,
    paddingBottom: 120,
  },

  space: {
    height: 18,
  },
});