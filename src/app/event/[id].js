import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { EmeraldTheme } from "../../constants/theme";
import { useCampus } from "../../context/CampusContext";

export default function Detail() {
  const params = useLocalSearchParams();
  const { events, passes, addPass, removePass, deleteEvent, user } = useCampus();

  const currentEvent =
    events.find((e) => String(e.id) === String(params.id)) || params;
  const { id, title, society, date, time, venue, history, goals, requirements } =
    currentEvent;

  const isOrganizer = user?.role === "Organizer";
  const isOwner =
    isOrganizer &&
    String(society || "").trim().toLowerCase() ===
      String(user?.rollNo || "").trim().toLowerCase();

  const claimedPass = passes.find((item) => String(item.id) === String(id));
  const isClaimed = Boolean(claimedPass);

  function handleClaimPass() {
    if (!isClaimed) {
      addPass({ id, title, society, date, time, venue });
    }
  }

  function handleDeleteEvent() {
    if (!isOwner) return;
    deleteEvent(id);
    router.back();
  }

  return (
    <SafeAreaView style={styles.container}>
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="chevron-back" size={16} color={EmeraldTheme.primary} />
        <Text style={styles.backText}>Go Back</Text>
      </Pressable>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerCard}>
          <View style={styles.societyPill}>
            <Text style={styles.societyBadge}>{society}</Text>
          </View>
          <Text style={styles.title}>{title}</Text>

          <View style={styles.metaBox}>
            <View style={styles.metaRow}>
              <Ionicons
                name="calendar-outline"
                size={15}
                color={EmeraldTheme.primary}
              />
              <Text style={styles.metaText}>
                {date} • {time}
              </Text>
            </View>
            <View style={styles.metaRow}>
              <Ionicons
                name="location-outline"
                size={15}
                color={EmeraldTheme.textSecondary}
              />
              <Text style={styles.venueText}>{venue}</Text>
            </View>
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
            <Ionicons
              name="trash-outline"
              size={18}
              color={EmeraldTheme.danger}
            />
            <Text style={styles.deleteButtonText}>Delete {society} Event</Text>
          </Pressable>
        </View>
      ) : isOrganizer ? (
        <View style={styles.footer}>
          <View style={styles.readOnlyBanner}>
            <Ionicons
              name="lock-closed-outline"
              size={16}
              color={EmeraldTheme.textSecondary}
            />
            <Text style={styles.readOnlyText}>
              Managed by {society} Society (Read-Only)
            </Text>
          </View>
        </View>
      ) : (
        <View style={styles.footer}>
          {isClaimed ? (
            <View style={styles.claimedFooterRow}>
              <View style={styles.claimedBanner}>
                <Ionicons
                  name="checkmark-circle"
                  size={18}
                  color={EmeraldTheme.primary}
                />
                <Text style={styles.claimedBannerText}>
                  {claimedPass?.passId}
                </Text>
              </View>

              <Pressable
                style={styles.cancelPassBtn}
                onPress={() => removePass(id)}
              >
                <Text style={styles.cancelPassText}>Cancel Pass</Text>
              </Pressable>
            </View>
          ) : (
            <Pressable style={styles.passButton} onPress={handleClaimPass}>
              <Ionicons
                name="ticket"
                size={18}
                color={EmeraldTheme.background}
              />
              <Text style={styles.passButtonText}>Get Digital Pass</Text>
            </Pressable>
          )}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: EmeraldTheme.background,
  },
  backButton: {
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
    marginHorizontal: 20,
    marginTop: 12,
    marginBottom: 14,
  },
  backText: {
    color: EmeraldTheme.primary,
    fontSize: 13,
    fontWeight: "700",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    gap: 14,
  },
  headerCard: {
    backgroundColor: EmeraldTheme.backgroundElement,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: EmeraldTheme.border,
    borderLeftWidth: 4,
    borderLeftColor: EmeraldTheme.primary,
  },
  societyPill: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(74, 222, 128, 0.12)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "rgba(74, 222, 128, 0.35)",
    marginBottom: 10,
  },
  societyBadge: {
    color: EmeraldTheme.text,
    fontSize: 11,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  title: {
    color: EmeraldTheme.text,
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 14,
  },
  metaBox: {
    borderTopWidth: 1,
    borderTopColor: EmeraldTheme.border,
    paddingTop: 12,
    gap: 6,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  metaText: {
    color: EmeraldTheme.text,
    fontSize: 14,
    fontWeight: "500",
  },
  venueText: {
    color: EmeraldTheme.textSecondary,
    fontSize: 14,
  },
  sectionCard: {
    backgroundColor: EmeraldTheme.backgroundElement,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: EmeraldTheme.border,
  },
  sectionHeading: {
    color: EmeraldTheme.primary,
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 6,
  },
  sectionBody: {
    color: EmeraldTheme.text,
    fontSize: 14,
    lineHeight: 21,
  },
  footer: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: EmeraldTheme.border,
    backgroundColor: EmeraldTheme.background,
  },
  passButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: EmeraldTheme.accent,
    paddingVertical: 15,
    borderRadius: 12,
  },
  passButtonText: {
    color: EmeraldTheme.background,
    fontSize: 16,
    fontWeight: "800",
  },
  claimedFooterRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  claimedBanner: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "rgba(74, 222, 128, 0.12)",
    borderWidth: 1,
    borderColor: "rgba(74, 222, 128, 0.35)",
    paddingVertical: 14,
    borderRadius: 12,
  },
  claimedBannerText: {
    color: EmeraldTheme.primary,
    fontSize: 13,
    fontWeight: "800",
  },
  cancelPassBtn: {
    backgroundColor: "rgba(248, 113, 113, 0.12)",
    borderWidth: 1,
    borderColor: "rgba(248, 113, 113, 0.35)",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
  },
  cancelPassText: {
    color: EmeraldTheme.danger,
    fontSize: 13,
    fontWeight: "700",
  },
  deleteButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "rgba(248, 113, 113, 0.12)",
    paddingVertical: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(248, 113, 113, 0.35)",
  },
  deleteButtonText: {
    color: EmeraldTheme.danger,
    fontSize: 16,
    fontWeight: "700",
  },
  readOnlyBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: EmeraldTheme.backgroundElement,
    borderWidth: 1,
    borderColor: EmeraldTheme.border,
    paddingVertical: 14,
    borderRadius: 12,
  },
  readOnlyText: {
    color: EmeraldTheme.textSecondary,
    fontSize: 13,
    fontWeight: "700",
  },
});