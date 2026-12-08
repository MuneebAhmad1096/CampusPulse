import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { EmeraldTheme } from "../constants/theme";
import { useCampus } from "../context/CampusContext";

const STATUS_STYLES = {
  valid: {
    label: "VALID PASS",
    color: EmeraldTheme.primary,
    bg: "rgba(74, 222, 128, 0.12)",
    border: "rgba(74, 222, 128, 0.35)",
    icon: "checkmark-circle",
  },
  used: {
    label: "ALREADY USED",
    color: EmeraldTheme.warning,
    bg: "rgba(251, 191, 36, 0.12)",
    border: "rgba(251, 191, 36, 0.35)",
    icon: "alert-circle",
  },
  invalid: {
    label: "INVALID / EXPIRED",
    color: EmeraldTheme.danger,
    bg: "rgba(248, 113, 113, 0.12)",
    border: "rgba(248, 113, 113, 0.35)",
    icon: "close-circle",
  },
};

export default function PassesScreen() {
  const { user, passes, removePass } = useCampus();

  return (
    <SafeAreaView style={styles.container}>
      <Pressable style={styles.backBtn} onPress={() => router.back()}>
        <Ionicons name="chevron-back" size={16} color={EmeraldTheme.primary} />
        <Text style={styles.backBtnText}>Back</Text>
      </Pressable>

      <Text style={styles.pageTitle}>My Digital Passes</Text>
      <Text style={styles.subtitle}>
        {user?.name || "Student"} •{" "}
        <Text style={styles.rollHighlight}>{user?.rollNo || "PUCIT"}</Text> •{" "}
        {passes.length} {passes.length === 1 ? "Pass" : "Passes"}
      </Text>

      <FlatList
        data={passes}
        keyExtractor={(item) => item.passId || item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const status = STATUS_STYLES[item.status || "valid"];

          return (
            <View
              style={[
                styles.passCard,
                { borderLeftColor: status.color, borderLeftWidth: 4 },
              ]}
            >
              <View style={styles.cardTopRow}>
                <View style={styles.societyPill}>
                  <Text style={styles.societyBadge}>{item.society}</Text>
                </View>

                <View
                  style={[
                    styles.statusBadge,
                    { backgroundColor: status.bg, borderColor: status.border },
                  ]}
                >
                  <Ionicons name={status.icon} size={13} color={status.color} />
                  <Text style={[styles.statusText, { color: status.color }]}>
                    {status.label}
                  </Text>
                </View>
              </View>

              <Text style={styles.eventTitle}>{item.title}</Text>

              <View style={styles.metaRow}>
                <Ionicons
                  name="calendar-outline"
                  size={14}
                  color={EmeraldTheme.textSecondary}
                />
                <Text style={styles.eventMeta}>
                  {item.date} • {item.time}
                </Text>
              </View>

              <View style={styles.metaRow}>
                <Ionicons
                  name="location-outline"
                  size={14}
                  color={EmeraldTheme.textSecondary}
                />
                <Text style={styles.eventVenue}>{item.venue}</Text>
              </View>

              <View style={styles.ticketStub}>
                <View>
                  <Text style={styles.stubLabel}>PASS IDENTIFIER</Text>
                  <Text style={styles.passCode}>{item.passId}</Text>
                </View>

                <Pressable
                  style={styles.cancelBtn}
                  onPress={() => removePass(item.id)}
                >
                  <Ionicons
                    name="close-circle"
                    size={15}
                    color={EmeraldTheme.danger}
                  />
                  <Text style={styles.cancelBtnText}>Cancel</Text>
                </Pressable>
              </View>
            </View>
          );
        }}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons
              name="ticket-outline"
              size={40}
              color={EmeraldTheme.primary}
            />
            <Text style={styles.emptyTitle}>No Digital Passes Claimed</Text>
            <Text style={styles.emptySub}>
              Explore campus events and claim your entry pass to store it here.
            </Text>
            <Pressable style={styles.browseBtn} onPress={() => router.back()}>
              <Text style={styles.browseBtnText}>Browse Events</Text>
            </Pressable>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: EmeraldTheme.background,
    paddingHorizontal: 20,
    paddingTop: 12,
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
  rollHighlight: {
    color: EmeraldTheme.primary,
    fontWeight: "700",
  },
  listContent: {
    paddingBottom: 28,
  },
  passCard: {
    backgroundColor: EmeraldTheme.backgroundElement,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: EmeraldTheme.border,
    marginBottom: 14,
  },
  cardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  societyPill: {
    backgroundColor: "rgba(74, 222, 128, 0.12)",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "rgba(74, 222, 128, 0.35)",
  },
  societyBadge: {
    color: EmeraldTheme.text,
    fontSize: 11,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
  },
  statusText: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.6,
  },
  eventTitle: {
    color: EmeraldTheme.text,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 3,
  },
  eventMeta: {
    color: EmeraldTheme.text,
    fontSize: 13,
    fontWeight: "500",
  },
  eventVenue: {
    color: EmeraldTheme.textSecondary,
    fontSize: 13,
  },
  ticketStub: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderStyle: "dashed",
    borderColor: EmeraldTheme.border,
    marginTop: 14,
    paddingTop: 12,
  },
  stubLabel: {
    color: EmeraldTheme.textSecondary,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.6,
    marginBottom: 2,
  },
  passCode: {
    color: EmeraldTheme.primary,
    fontSize: 14,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  cancelBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(248, 113, 113, 0.12)",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "rgba(248, 113, 113, 0.35)",
  },
  cancelBtnText: {
    color: EmeraldTheme.danger,
    fontSize: 12,
    fontWeight: "700",
  },
  emptyBox: {
    alignItems: "center",
    backgroundColor: EmeraldTheme.backgroundElement,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: EmeraldTheme.border,
    marginTop: 28,
    paddingVertical: 32,
    paddingHorizontal: 24,
  },
  emptyTitle: {
    color: EmeraldTheme.text,
    fontSize: 17,
    fontWeight: "700",
    marginTop: 12,
    marginBottom: 6,
  },
  emptySub: {
    color: EmeraldTheme.textSecondary,
    fontSize: 13,
    textAlign: "center",
    lineHeight: 19,
    marginBottom: 20,
  },
  browseBtn: {
    backgroundColor: EmeraldTheme.accent,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 999,
  },
  browseBtnText: {
    color: EmeraldTheme.background,
    fontSize: 14,
    fontWeight: "800",
  },
});