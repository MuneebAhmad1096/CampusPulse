import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  FlatList,
  Modal,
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

const FILTERS = ["All", "ACM", "IEEE", "EMS", "CyberSec"];

export default function HomeScreen() {
  const { user, events, passes, logoutUser } = useCampus();
  const isOrganizer = user?.role === "Organizer";
  const organizerSociety = (user?.rollNo || "").trim();

  const [search, setSearch] = useState("");
  const [selectedSociety, setSelectedSociety] = useState("All");
  const [showAllUniEvents, setShowAllUniEvents] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const filteredEvents = events.filter((item) => {
    // 1. Organizer scope: own society by default unless "All Uni Events" is toggled on
    if (isOrganizer && !showAllUniEvents) {
      if (
        (item.society || "").trim().toLowerCase() !==
        organizerSociety.toLowerCase()
      ) {
        return false;
      }
    } else {
      // 2. Society chip filter (for Students, or Organizers viewing All Uni Events)
      const matchesSociety =
        selectedSociety === "All" ||
        (item.society || "").trim().toLowerCase() ===
          selectedSociety.toLowerCase();
      if (!matchesSociety) return false;
    }


    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.venue.toLowerCase().includes(q) ||
      item.society.toLowerCase().includes(q)
    );
  });

  function handleLogout() {
    setDrawerOpen(false);
    logoutUser();
    router.replace("/");
  }

  function handleNavigate(path) {
    setDrawerOpen(false);
    router.push(path);
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Bar with Hamburger Button */}
      <View style={styles.topBar}>
        <View style={styles.leftHeader}>
          <Pressable
            style={styles.hamburgerBtn}
            onPress={() => setDrawerOpen(true)}
          >
            <Ionicons name="menu" size={22} color={EmeraldTheme.primary} />
          </Pressable>

          <View>
            <Text style={styles.greeting}>
              Welcome, {user?.name || "Student"}
            </Text>
            <Text style={styles.roleTag}>
              {user?.role || "Student"} •{" "}
              <Text style={styles.emeraldText}>{user?.rollNo || "PUCIT"}</Text>
            </Text>
          </View>
        </View>

        {isOrganizer ? (
          <Pressable
            style={styles.actionPill}
            onPress={() => router.push("/create-event")}
          >
            <Ionicons name="add" size={16} color={EmeraldTheme.background} />
            <Text style={styles.actionPillText}>New Event</Text>
          </Pressable>
        ) : (
          <Pressable
            style={styles.walletPill}
            onPress={() => router.push("/passes")}
          >
            <Ionicons
              name="ticket-outline"
              size={15}
              color={EmeraldTheme.primary}
            />
            <Text style={styles.walletPillText}>Passes ({passes.length})</Text>
          </Pressable>
        )}
      </View>

      {/* Search Bar */}
      <View style={styles.searchBox}>
        <Ionicons
          name="search"
          size={17}
          color={EmeraldTheme.textSecondary}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search events, venues, or societies..."
          placeholderTextColor={EmeraldTheme.textSecondary}
          value={search}
          onChangeText={setSearch}
        />
        {search ? (
          <Pressable onPress={() => setSearch("")}>
            <Ionicons
              name="close-circle"
              size={17}
              color={EmeraldTheme.textSecondary}
            />
          </Pressable>
        ) : null}
      </View>

      {isOrganizer ? (
        <View style={styles.organizerScopeBar}>
          <View>
            <Text style={styles.scopeLabel}>
              {showAllUniEvents
                ? "Showing All University Events"
                : `${organizerSociety} Society Events`}
            </Text>
          </View>

          <Pressable
            style={[
              styles.scopeToggleBtn,
              showAllUniEvents && styles.scopeToggleBtnActive,
            ]}
            onPress={() => {
              setShowAllUniEvents((prev) => !prev);
              setSelectedSociety("All");
            }}
          >
            <Ionicons
              name={showAllUniEvents ? "shield-outline" : "globe-outline"}
              size={15}
              color={
                showAllUniEvents
                  ? EmeraldTheme.background
                  : EmeraldTheme.primary
              }
            />
            <Text
              style={[
                styles.scopeToggleText,
                showAllUniEvents && styles.scopeToggleTextActive,
              ]}
            >
              {showAllUniEvents ? `My ${organizerSociety} Events` : "View All Uni Events"}
            </Text>
          </Pressable>
        </View>
      ) : null}

      {(!isOrganizer || showAllUniEvents) && (
        <View style={styles.filterWrapper}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterRow}
          >
            {FILTERS.map((soc) => {
              const active = selectedSociety === soc;
              return (
                <Pressable
                  key={soc}
                  style={[styles.filterChip, active && styles.filterChipActive]}
                  onPress={() => setSelectedSociety(soc)}
                >
                  <Text
                    style={[
                      styles.filterChipText,
                      active && styles.filterChipTextActive,
                    ]}
                  >
                    {soc}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      )}

      <FlatList
        data={filteredEvents}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const isClaimed = passes.some((p) => p.id === item.id);
          const isOwnSocietyEvent =
            isOrganizer &&
            (item.society || "").trim().toLowerCase() ===
              organizerSociety.toLowerCase();

          return (
            <Pressable
              style={styles.eventCard}
              onPress={() =>
                router.push({
                  pathname: `/event/${item.id}`,
                  params: item,
                })
              }
            >
              <View style={styles.cardHeader}>
                <View style={styles.societyBadge}>
                  <Text style={styles.societyBadgeText}>{item.society}</Text>
                </View>

                {isOwnSocietyEvent ? (
                  <View style={styles.claimedPill}>
                    <Ionicons
                      name="shield-checkmark"
                      size={12}
                      color={EmeraldTheme.primary}
                    />
                    <Text style={styles.claimedPillText}>YOUR EVENT</Text>
                  </View>
                ) : !isOrganizer && isClaimed ? (
                  <View style={styles.claimedPill}>
                    <Ionicons
                      name="checkmark-circle"
                      size={13}
                      color={EmeraldTheme.primary}
                    />
                    <Text style={styles.claimedPillText}>PASS CLAIMED</Text>
                  </View>
                ) : (
                  <Ionicons
                    name="chevron-forward"
                    size={18}
                    color={EmeraldTheme.textSecondary}
                  />
                )}
              </View>

              <Text style={styles.eventTitle}>{item.title}</Text>

              <View style={styles.metaRow}>
                <Ionicons
                  name="calendar-outline"
                  size={14}
                  color={EmeraldTheme.primary}
                />
                <Text style={styles.metaText}>
                  {item.date} • {item.time}
                </Text>
              </View>

              <View style={styles.metaRow}>
                <Ionicons
                  name="location-outline"
                  size={14}
                  color={EmeraldTheme.textSecondary}
                />
                <Text style={styles.venueText}>{item.venue}</Text>
              </View>
            </Pressable>
          );
        }}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons
              name="calendar-clear-outline"
              size={38}
              color={EmeraldTheme.primary}
            />
            <Text style={styles.emptyTitle}>
              {isOrganizer && !showAllUniEvents
                ? `No ${organizerSociety} Events Yet`
                : "No Matching Events"}
            </Text>
            <Text style={styles.emptySub}>
              {isOrganizer && !showAllUniEvents
                ? 'Tap "New Event" to publish or switch to "View All Uni Events".'
                : "Try clearing your search or switching society filters."}
            </Text>
          </View>
        }
      />
      <Modal
        visible={drawerOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setDrawerOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.drawerPanel}>
            <View style={styles.drawerHeader}>
              <View style={styles.brandRow}>
                <Ionicons name="pulse" size={20} color={EmeraldTheme.primary} />
                <Text style={styles.drawerBrand}>CampusPulse</Text>
              </View>
              <Pressable
                style={styles.closeDrawerBtn}
                onPress={() => setDrawerOpen(false)}
              >
                <Ionicons name="close" size={20} color={EmeraldTheme.text} />
              </Pressable>
            </View>

            <View style={styles.profileBox}>
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarText}>
                  {(user?.name || "M")[0].toUpperCase()}
                </Text>
              </View>
              <View style={styles.profileInfo}>
                <Text style={styles.profileName}>
                  {user?.name || "Muneeb Ahmad"}
                </Text>
                <Text style={styles.profileMeta}>
                  {user?.role || "Student"} • {user?.rollNo || "BSEF24M012"}
                </Text>
              </View>
            </View>

            <View style={styles.drawerMenu}>
              <Pressable
                style={styles.menuItemActive}
                onPress={() => setDrawerOpen(false)}
              >
                <Ionicons
                  name="calendar"
                  size={18}
                  color={EmeraldTheme.primary}
                />
                <Text style={styles.menuItemTextActive}>Campus Events</Text>
              </Pressable>

              {isOrganizer ? (
                <Pressable
                  style={styles.menuItem}
                  onPress={() => handleNavigate("/create-event")}
                >
                  <Ionicons
                    name="add-circle-outline"
                    size={18}
                    color={EmeraldTheme.text}
                  />
                  <Text style={styles.menuItemText}>Create New Event</Text>
                </Pressable>
              ) : (
                <Pressable
                  style={styles.menuItem}
                  onPress={() => handleNavigate("/passes")}
                >
                  <Ionicons
                    name="ticket-outline"
                    size={18}
                    color={EmeraldTheme.text}
                  />
                  <Text style={styles.menuItemText}>
                    My Digital Passes ({passes.length})
                  </Text>
                </Pressable>
              )}
            </View>

            <Pressable style={styles.drawerLogoutBtn} onPress={handleLogout}>
              <Ionicons
                name="log-out-outline"
                size={18}
                color={EmeraldTheme.danger}
              />
              <Text style={styles.drawerLogoutText}>Sign Out</Text>
            </Pressable>
          </View>

          <Pressable
            style={styles.backdropDismiss}
            onPress={() => setDrawerOpen(false)}
          />
        </View>
      </Modal>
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
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  leftHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  hamburgerBtn: {
    backgroundColor: EmeraldTheme.backgroundElement,
    padding: 9,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: EmeraldTheme.border,
  },
  greeting: {
    fontSize: 18,
    fontWeight: "800",
    color: EmeraldTheme.text,
    letterSpacing: -0.4,
  },
  roleTag: {
    fontSize: 12,
    color: EmeraldTheme.textSecondary,
    marginTop: 2,
  },
  emeraldText: {
    color: EmeraldTheme.primary,
    fontWeight: "700",
  },
  actionPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: EmeraldTheme.primary,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 999,
  },
  actionPillText: {
    color: EmeraldTheme.background,
    fontSize: 12,
    fontWeight: "800",
  },
  walletPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: EmeraldTheme.backgroundElement,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: EmeraldTheme.border,
  },
  walletPillText: {
    color: EmeraldTheme.primary,
    fontSize: 12,
    fontWeight: "700",
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: EmeraldTheme.backgroundElement,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: EmeraldTheme.border,
    paddingHorizontal: 14,
    height: 46,
    marginBottom: 14,
  },
  searchInput: {
    flex: 1,
    color: EmeraldTheme.text,
    fontSize: 14,
  },
  organizerScopeBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: EmeraldTheme.backgroundElement,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: EmeraldTheme.border,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 14,
  },
  scopeLabel: {
    color: EmeraldTheme.text,
    fontSize: 13,
    fontWeight: "700",
  },
  scopeToggleBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(74, 222, 128, 0.12)",
    borderWidth: 1,
    borderColor: "rgba(74, 222, 128, 0.35)",
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 999,
  },
  scopeToggleBtnActive: {
    backgroundColor: EmeraldTheme.primary,
    borderColor: EmeraldTheme.primary,
  },
  scopeToggleText: {
    color: EmeraldTheme.primary,
    fontSize: 12,
    fontWeight: "700",
  },
  scopeToggleTextActive: {
    color: EmeraldTheme.background,
  },
  filterWrapper: {
    marginBottom: 14,
  },
  filterRow: {
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: EmeraldTheme.backgroundElement,
    borderWidth: 1,
    borderColor: EmeraldTheme.border,
  },
  filterChipActive: {
    backgroundColor: EmeraldTheme.primary,
    borderColor: EmeraldTheme.primary,
  },
  filterChipText: {
    color: EmeraldTheme.textSecondary,
    fontSize: 12,
    fontWeight: "700",
  },
  filterChipTextActive: {
    color: EmeraldTheme.background,
  },
  listContent: {
    paddingBottom: 28,
  },
  eventCard: {
    backgroundColor: EmeraldTheme.backgroundElement,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: EmeraldTheme.border,
    borderLeftWidth: 4,
    borderLeftColor: EmeraldTheme.primary,
    marginBottom: 14,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  societyBadge: {
    backgroundColor: "rgba(74, 222, 128, 0.12)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "rgba(74, 222, 128, 0.35)",
  },
  societyBadgeText: {
    color: EmeraldTheme.text,
    fontSize: 11,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  claimedPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(74, 222, 128, 0.12)",
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "rgba(74, 222, 128, 0.35)",
  },
  claimedPillText: {
    color: EmeraldTheme.primary,
    fontSize: 10,
    fontWeight: "800",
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
  metaText: {
    color: EmeraldTheme.text,
    fontSize: 13,
    fontWeight: "500",
  },
  venueText: {
    color: EmeraldTheme.textSecondary,
    fontSize: 13,
  },
  emptyBox: {
    alignItems: "center",
    backgroundColor: EmeraldTheme.backgroundElement,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: EmeraldTheme.border,
    marginTop: 32,
    padding: 32,
  },
  emptyTitle: {
    color: EmeraldTheme.text,
    fontSize: 16,
    fontWeight: "700",
    marginTop: 10,
  },
  emptySub: {
    color: EmeraldTheme.textSecondary,
    fontSize: 13,
    textAlign: "center",
    marginTop: 4,
  },
  modalOverlay: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "rgba(0, 0, 0, 0.68)",
  },
  drawerPanel: {
    width: "76%",
    maxWidth: 300,
    backgroundColor: EmeraldTheme.backgroundElement,
    borderRightWidth: 1,
    borderRightColor: EmeraldTheme.border,
    paddingTop: 52,
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  backdropDismiss: {
    flex: 1,
  },
  drawerHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  drawerBrand: {
    color: EmeraldTheme.text,
    fontSize: 20,
    fontWeight: "800",
  },
  closeDrawerBtn: {
    backgroundColor: EmeraldTheme.background,
    padding: 7,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: EmeraldTheme.border,
  },
  profileBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: EmeraldTheme.background,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: EmeraldTheme.border,
    marginBottom: 24,
  },
  avatarCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(74, 222, 128, 0.14)",
    borderWidth: 1,
    borderColor: EmeraldTheme.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: EmeraldTheme.primary,
    fontSize: 17,
    fontWeight: "800",
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    color: EmeraldTheme.text,
    fontSize: 15,
    fontWeight: "700",
  },
  profileMeta: {
    color: EmeraldTheme.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  drawerMenu: {
    gap: 10,
    flex: 1,
  },
  menuItemActive: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "rgba(74, 222, 128, 0.12)",
    paddingVertical: 13,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(74, 222, 128, 0.35)",
  },
  menuItemTextActive: {
    color: EmeraldTheme.primary,
    fontSize: 14,
    fontWeight: "700",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: EmeraldTheme.background,
    paddingVertical: 13,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: EmeraldTheme.border,
  },
  menuItemText: {
    color: EmeraldTheme.text,
    fontSize: 14,
    fontWeight: "600",
  },
  drawerLogoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "rgba(248, 113, 113, 0.12)",
    borderWidth: 1,
    borderColor: "rgba(248, 113, 113, 0.35)",
    paddingVertical: 13,
    borderRadius: 12,
  },
  drawerLogoutText: {
    color: EmeraldTheme.danger,
    fontSize: 14,
    fontWeight: "700",
  },
});