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
import { useCampus } from "../context/CampusContext";

export default function CreateEventScreen() {
  const { user, addEvent } = useCampus();
  const society = user?.rollNo || "ACM";
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [venue, setVenue] = useState("");
  const [error, setError] = useState("");
  const [history, setHistory] = useState("");
  const [goals, setGoals] = useState("");
  const [requirements, setRequirements] = useState("");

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
            <Text style={styles.backBtnText}>← Back</Text>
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
              placeholderTextColor="#64748B"
              value={title}
              onChangeText={setTitle}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Date</Text>
            <TextInput
              style={styles.input}
              placeholder="DD-MM-YYYY (e.g., 20-12-2026)"
              placeholderTextColor="#64748B"
              value={date}
              onChangeText={setDate}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Time</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 02:00 PM"
              placeholderTextColor="#64748B"
              value={time}
              onChangeText={setTime}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Venue</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., New Campus Auditorium PUCIT"
              placeholderTextColor="#64748B"
              value={venue}
              onChangeText={setVenue}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>About & History</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Background and previous editions of this event..."
              placeholderTextColor="#64748B"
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
              placeholderTextColor="#64748B"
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
              placeholderTextColor="#64748B"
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
    backgroundColor: "#0A0D14",
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 32,
  },
  backBtn: {
    alignSelf: "flex-start",
    backgroundColor: "#111625",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#1F2942",
    marginBottom: 16,
  },
  backBtnText: {
    color: "#38BDF8",
    fontSize: 13,
    fontWeight: "700",
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#F1F5F9",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 13,
    color: "#94A3B8",
    marginTop: 4,
    marginBottom: 20,
  },
  societyCard: {
    backgroundColor: "#064E3B",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "#34D399",
    marginBottom: 18,
  },
  societyLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#A7F3D0",
    letterSpacing: 0.6,
  },
  societyValue: {
    fontSize: 18,
    fontWeight: "800",
    color: "#34D399",
    marginTop: 4,
  },
  formGroup: {
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#CBD5E1",
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#111625",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#1F2942",
    paddingHorizontal: 14,
    height: 46,
    fontSize: 15,
    color: "#F1F5F9",
  },
  textArea: {
    height: 88,
    paddingTop: 12,
    paddingBottom: 12,
    textAlignVertical: "top",
  },
  errorText: {
    color: "#F87171",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 12,
  },
  publishBtn: {
    backgroundColor: "#059669",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 6,
    borderWidth: 1,
    borderColor: "#34D399",
  },
  publishBtnText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
});