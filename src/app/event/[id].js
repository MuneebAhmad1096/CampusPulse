import { router, useLocalSearchParams } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCampus } from "../../context/CampusContext";

export default function Detail() {
  const { id, title, society, date, time, venue, history, goals, requirements } =
    useLocalSearchParams();
  const { passes, addPass, deleteEvent, user } = useCampus();

  const isOrganizer = user?.role === "Organizer";
  const isOwner =
    isOrganizer &&
    (society || "").toLowerCase() === (user?.rollNo || "").toLowerCase();

  const claimedPass = passes.find((item) => item.id === id);
  const isClaimed = Boolean(claimedPass);

  function handleClaimPass() {
    if (!isClaimed) {
      addPass({ id, title, society, date, time, venue });
    }
  }

  function handleDeleteEvent() {
    deleteEvent(id);
    router.back();
  }

  return (
    <SafeAreaView style={styles.container}>
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>← Go Back</Text>
      </Pressable>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerCard}>
          <Text style={styles.societyBadge}>{society}</Text>
          <Text style={styles.title}>{title}</Text>

          <View style={styles.metaBox}>
            <Text style={styles.metaText}>
              {date} • {time}
            </Text>
            <Text style={styles.venueText}>{venue}</Text>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionHeading}>About & History</Text>
          <Text style={styles.sectionBody}>
            {history || "No history provided for this event."}
          </Text>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionHeading}>Goals</Text>
          <Text style={styles.sectionBody}>
            {goals || "No specific goals listed for this event."}
          </Text>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionHeading}>Requirements</Text>
          <Text style={styles.sectionBody}>
            {requirements || "Open to all registered PUCIT students."}
          </Text>
        </View>
      </ScrollView>

      {isOwner ? (
        <View style={styles.footer}>
          <Pressable style={styles.deleteButton} onPress={handleDeleteEvent}>
            <Text style={styles.deleteButtonText}>Delete Event</Text>
          </Pressable>
        </View>
      ) : !isOrganizer ? (
        <View style={styles.footer}>
          <Pressable
            style={[styles.passButton, isClaimed && styles.claimedButton]}
            onPress={handleClaimPass}
            disabled={isClaimed}
          >
            <Text style={styles.passButtonText}>
              {isClaimed
                ? "Pass Claimed ✓ (" + claimedPass?.passId + ")"
                : "Get Pass"}
            </Text>
          </Pressable>
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0D14",
  },
  backButton: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 10,
  },
  backText: {
    color: "#38BDF8",
    fontSize: 15,
    fontWeight: "600",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    gap: 14,
  },
  headerCard: {
    backgroundColor: "#111625",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "#1F2942",
  },
  societyBadge: {
    color: "#38BDF8",
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 6,
  },
  title: {
    color: "#F8FAFC",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 14,
  },
  metaBox: {
    borderTopWidth: 1,
    borderTopColor: "#1F2942",
    paddingTop: 12,
    gap: 4,
  },
  metaText: {
    color: "#CBD5E1",
    fontSize: 14,
    fontWeight: "500",
  },
  venueText: {
    color: "#94A3B8",
    fontSize: 14,
  },
  sectionCard: {
    backgroundColor: "#111625",
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: "#1F2942",
  },
  sectionHeading: {
    color: "#38BDF8",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 6,
  },
  sectionBody: {
    color: "#CBD5E1",
    fontSize: 14,
    lineHeight: 21,
  },
  footer: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: "#1F2942",
    backgroundColor: "#0A0D14",
  },
  passButton: {
    backgroundColor: "#0284C7",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  claimedButton: {
    backgroundColor: "#059669",
  },
  passButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  deleteButton: {
    backgroundColor: "#111625",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F87171",
  },
  deleteButtonText: {
    color: "#F87171",
    fontSize: 16,
    fontWeight: "700",
  },
});