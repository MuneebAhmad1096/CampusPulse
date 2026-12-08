import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { EmeraldTheme } from "../constants/theme";
import { useCampus } from "../context/CampusContext";

export default function CreateEventScreen() {
  const { user, addEvent } = useCampus();
  const society = user?.rollNo || "ACM";
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [venue, setVenue] = useState("");
  const [history, setHistory] = useState("");
  const [goals, setGoals] = useState("");
  const [requirements, setRequirements] = useState("");
  const [error, setError] = useState("");

  function handlePublish() {
    if (
      !title.trim() ||
      !date.trim() ||
      !time.trim() ||
      !venue.trim() ||
      !history.trim() ||
      !goals.trim() ||
      !requirements.trim()
    ) {
      setError("Please fill in all event fields.");
      return;
    }

    setError("");
    addEvent({
      title: title.trim(),
      society,
      date: date.trim(),
      time: time.trim(),
      venue: venue.trim(),
      history: history.trim(),
      goals: goals.trim(),
      requirements: requirements.trim(),
    });
    router.back();
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Pressable style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons
              name="chevron-back"
              size={16}
              color={EmeraldTheme.primary}
            />
            <Text style={styles.backBtnText}>Back</Text>
          </Pressable>

          <Text style={styles.pageTitle}>Publish Event</Text>
          <Text style={styles.subtitle}>
            Create a new campus event for your society
          </Text>

          <View style={styles.societyCard}>
            <Text style={styles.societyLabel}>ORGANIZING SOCIETY</Text>
            <Text style={styles.societyValue}>{society}</Text>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Event Title</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., PUCIT Hackathon 2026"
              placeholderTextColor={EmeraldTheme.textSecondary}
              value={title}
              onChangeText={setTitle}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Date</Text>
            <TextInput
              style={styles.input}
              placeholder="DD-MM-YYYY (e.g., 20-12-2026)"
              placeholderTextColor={EmeraldTheme.textSecondary}
              value={date}
              onChangeText={setDate}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Time</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 02:00 PM"
              placeholderTextColor={EmeraldTheme.textSecondary}
              value={time}
              onChangeText={setTime}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Venue</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., New Campus Auditorium PUCIT"
              placeholderTextColor={EmeraldTheme.textSecondary}
              value={venue}
              onChangeText={setVenue}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>About & History</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Background and previous editions of this event..."
              placeholderTextColor={EmeraldTheme.textSecondary}
              value={history}
              onChangeText={setHistory}
              multiline
              numberOfLines={3}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Goals</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Key learning outcomes and objectives..."
              placeholderTextColor={EmeraldTheme.textSecondary}
              value={goals}
              onChangeText={setGoals}
              multiline
              numberOfLines={3}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Requirements</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Eligibility, laptops, or ID card requirements..."
              placeholderTextColor={EmeraldTheme.textSecondary}
              value={requirements}
              onChangeText={setRequirements}
              multiline
              numberOfLines={3}
            />
          </View>

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <Pressable style={styles.publishBtn} onPress={handlePublish}>
            <Text style={styles.publishBtnText}>Publish Event</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: EmeraldTheme.background,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 32,
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    alignSelf: "flex-start",
    backgroundColor: EmeraldTheme.backgroundElement,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: EmeraldTheme.border,
    marginBottom: 16,
  },
  backBtnText: {
    color: EmeraldTheme.primary,
    fontSize: 13,
    fontWeight: "700",
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: EmeraldTheme.text,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 13,
    color: EmeraldTheme.textSecondary,
    marginTop: 4,
    marginBottom: 20,
  },
  societyCard: {
    backgroundColor: "rgba(74, 222, 128, 0.12)",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "rgba(74, 222, 128, 0.35)",
    marginBottom: 18,
  },
  societyLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: EmeraldTheme.textSecondary,
    letterSpacing: 0.6,
  },
  societyValue: {
    fontSize: 18,
    fontWeight: "800",
    color: EmeraldTheme.primary,
    marginTop: 4,
  },
  formGroup: {
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: EmeraldTheme.text,
    marginBottom: 6,
  },
  input: {
    backgroundColor: EmeraldTheme.backgroundElement,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: EmeraldTheme.border,
    paddingHorizontal: 14,
    height: 46,
    fontSize: 15,
    color: EmeraldTheme.text,
  },
  textArea: {
    height: 88,
    paddingTop: 12,
    paddingBottom: 12,
    textAlignVertical: "top",
  },
  errorText: {
    color: EmeraldTheme.danger,
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 12,
  },
  publishBtn: {
    backgroundColor: EmeraldTheme.accent,
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 6,
  },
  publishBtnText: {
    color: EmeraldTheme.background,
    fontSize: 15,
    fontWeight: "800",
  },
});