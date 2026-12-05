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
import { useCampus } from "../context/CampusContext";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectionState, setSelectionState] = useState("All");
  const data = ["All", "ACM", "IEEE", "EMS", "CyberSec"];
  const { user, passes, logoutUser, events } = useCampus();
  const isOrganizer = user?.role === "Organizer";
  const [menuOpen, setMenuOpen] = useState(false);
  const [viewAllCampus, setViewAllCampus] = useState(false);

  const filteredEvents = events.filter((x) => {
    const matchesSociety =
      isOrganizer && !viewAllCampus
        ? x.society.toLowerCase() === (user?.rollNo || "").toLowerCase()
        : selectionState === "All" || x.society === selectionState;

    const matchesSearch = x.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    return matchesSociety && matchesSearch;
  });

  function handleLogout() {
    logoutUser();
    router.replace("/");
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.topBar}>
          <Pressable style={styles.menuBtn} onPress={() => setMenuOpen(true)}>
            <Text style={styles.menuBtnText}>☰</Text>
          </Pressable>
          <View style={styles.userInfo}>
            <Text style={styles.greeting}>
              {"Welcome, " + (user?.name || "Student")}
            </Text>
            {user ? (
              <Text style={styles.userMeta}>
                {user.rollNo + " • " + user.role}
              </Text>
            ) : null}
          </View>

          <View style={styles.headerActions}>
            {!isOrganizer ? (
              <Pressable
                style={styles.passesBadge}
                onPress={() => router.push("/passes")}
              >
                <Text style={styles.passesBadgeText}>
                  {"My Passes (" + passes.length + ")"}
                </Text>
              </Pressable>
            ) : (
              <Pressable
                style={styles.passesBadge}
                onPress={() => router.push("/create-event")}
              >
                <Text style={styles.passesBadgeText}>+ Add Event</Text>
              </Pressable>
            )}

            <Pressable style={styles.logoutBtn} onPress={handleLogout}>
              <Text style={styles.logoutBtnText}>Sign Out</Text>
            </Pressable>
          </View>
        </View>

        <Text style={styles.appTitle}>CampusPulse</Text>
        <Text style={styles.subtitle}>
          {isOrganizer
            ? "Society Management Portal • " + (user?.rollNo || "PUCIT")
            : "Society Events & Digital Passes"}
        </Text>
      </View>

      <View style={styles.searchWrapper}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search for any event"
          placeholderTextColor="#64748B"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <Pressable onPress={() => setSearchQuery("")}>
            <Text style={styles.clearBtn}>✕</Text>
          </Pressable>
        )}
      </View>

      {(!isOrganizer || viewAllCampus) && (
        <View style={styles.chipWrapper}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {data.map((x) => (
              <Pressable
                key={x}
                onPress={() => setSelectionState(x)}
                style={[styles.chip, x === selectionState && styles.activeChip]}
              >
                <Text
                  style={[
                    styles.chipText,
                    x === selectionState && styles.activeChipText,
                  ]}
                >
                  {x}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      )}

      <FlatList
        data={filteredEvents}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No Events Found</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() =>
              router.push({ pathname: "/event/[id]", params: item })
            }
          >
            <Text style={styles.cardSociety}>{item.society}</Text>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardMeta}>
              {item.date} • {item.time}
            </Text>
            <Text style={styles.cardVenue}>{item.venue}</Text>
          </Pressable>
        )}
      />

      <Modal
        visible={menuOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuOpen(false)}
      >
        <View style={styles.drawerOverlay}>
          <View style={styles.drawerPanel}>
            <View>
              <View style={styles.drawerProfile}>
                <View style={styles.avatarCircle}>
                  <Text style={styles.avatarText}>
                    {(user?.name || "U")[0].toUpperCase()}
                  </Text>
                </View>
                <Text style={styles.drawerName}>
                  {user?.name || "PUCIT Member"}
                </Text>
                <Text style={styles.drawerRoll}>
                  {user?.rollNo || "Guest"}
                </Text>
                <View
                  style={[
                    styles.roleBadge,
                    isOrganizer ? styles.organizerBadge : styles.studentBadge,
                  ]}
                >
                  <Text
                    style={[
                      styles.roleBadgeText,
                      isOrganizer
                        ? styles.organizerBadgeText
                        : styles.studentBadgeText,
                    ]}
                  >
                    {user?.role || "Student"}
                  </Text>
                </View>
              </View>

              <View style={styles.drawerDivider} />

              {isOrganizer ? (
                <View style={styles.drawerNav}>
                  <Pressable
                    style={[
                      styles.drawerItem,
                      !viewAllCampus && styles.drawerItemActive,
                    ]}
                    onPress={() => {
                      setViewAllCampus(false);
                      setMenuOpen(false);
                    }}
                  >
                    <Text style={styles.drawerItemText}>
                      {"My Society (" + (user?.rollNo || "Society") + ")"}
                    </Text>
                  </Pressable>

                  <Pressable
                    style={[
                      styles.drawerItem,
                      viewAllCampus && styles.drawerItemActive,
                    ]}
                    onPress={() => {
                      setViewAllCampus(true);
                      setSelectionState("All");
                      setMenuOpen(false);
                    }}
                  >
                    <Text style={styles.drawerItemText}>All Campus Events</Text>
                  </Pressable>

                  <Pressable
                    style={styles.drawerItem}
                    onPress={() => {
                      setMenuOpen(false);
                      router.push("/create-event");
                    }}
                  >
                    <Text style={styles.drawerAddText}>+ Publish New Event</Text>
                  </Pressable>
                </View>
              ) : (
                <View style={styles.drawerNav}>
                  <Pressable
                    style={styles.drawerItem}
                    onPress={() => {
                      setSelectionState("All");
                      setMenuOpen(false);
                    }}
                  >
                    <Text style={styles.drawerItemText}>Campus Event Feed</Text>
                  </Pressable>

                  <Pressable
                    style={styles.drawerItem}
                    onPress={() => {
                      setMenuOpen(false);
                      router.push("/passes");
                    }}
                  >
                    <Text style={styles.drawerItemText}>
                      {"My Digital Passes (" + passes.length + ")"}
                    </Text>
                  </Pressable>
                </View>
              )}
            </View>

            <Pressable
              style={styles.drawerLogoutBtn}
              onPress={() => {
                setMenuOpen(false);
                handleLogout();
              }}
            >
              <Text style={styles.drawerLogoutText}>Sign Out</Text>
            </Pressable>
          </View>

          <Pressable
            style={styles.drawerBackdrop}
            onPress={() => setMenuOpen(false)}
          />
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0D14",
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    gap: 8,
  },
  menuBtn: {
    backgroundColor: "#111625",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#1F2942",
  },
  menuBtnText: {
    color: "#F1F5F9",
    fontSize: 16,
    fontWeight: "700",
  },
  userInfo: {
    flex: 1,
  },
  greeting: {
    fontSize: 14,
    fontWeight: "700",
    color: "#38BDF8",
    letterSpacing: 0.3,
  },
  userMeta: {
    fontSize: 12,
    color: "#94A3B8",
    marginTop: 2,
    fontWeight: "500",
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  passesBadge: {
    backgroundColor: "#161D2F",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#38BDF8",
  },
  passesBadgeText: {
    color: "#38BDF8",
    fontSize: 12,
    fontWeight: "700",
  },
  logoutBtn: {
    backgroundColor: "#111625",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#1F2942",
  },
  logoutBtnText: {
    color: "#F87171",
    fontSize: 12,
    fontWeight: "600",
  },
  appTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#F1F5F9",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 13,
    color: "#94A3B8",
    marginTop: 2,
  },
  searchWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#111625",
    marginHorizontal: 20,
    marginTop: 8,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#1F2942",
    height: 46,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: "#F1F5F9",
  },
  clearBtn: {
    fontSize: 16,
    color: "#64748B",
    paddingLeft: 8,
  },
  chipWrapper: {
    paddingVertical: 12,
    paddingLeft: 20,
  },
  chip: {
    backgroundColor: "#161D2F",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: "#1F2942",
  },
  activeChip: {
    backgroundColor: "#0284C7",
    borderColor: "#38BDF8",
  },
  chipText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#94A3B8",
  },
  activeChipText: {
    color: "#FFFFFF",
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: "#111625",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#1F2942",
  },
  cardSociety: {
    fontSize: 12,
    fontWeight: "700",
    color: "#38BDF8",
    letterSpacing: 0.5,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#F1F5F9",
    marginTop: 6,
  },
  cardMeta: {
    fontSize: 13,
    color: "#94A3B8",
    marginTop: 8,
  },
  cardVenue: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 4,
  },
  emptyContainer: {
    alignItems: "center",
    marginTop: 40,
  },
  emptyText: {
    fontSize: 15,
    color: "#94A3B8",
  },
  drawerOverlay: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "rgba(0, 0, 0, 0.65)",
  },
  drawerPanel: {
    width: "76%",
    backgroundColor: "#111625",
    padding: 20,
    paddingTop: 48,
    justifyContent: "space-between",
    borderRightWidth: 1,
    borderRightColor: "#1F2942",
  },
  drawerBackdrop: {
    flex: 1,
  },
  drawerProfile: {
    alignItems: "flex-start",
  },
  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#161D2F",
    borderWidth: 1,
    borderColor: "#38BDF8",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  avatarText: {
    color: "#38BDF8",
    fontSize: 20,
    fontWeight: "800",
  },
  drawerName: {
    color: "#F1F5F9",
    fontSize: 17,
    fontWeight: "700",
  },
  drawerRoll: {
    color: "#94A3B8",
    fontSize: 13,
    marginTop: 2,
  },
  roleBadge: {
    marginTop: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
  },
  studentBadge: {
    backgroundColor: "#161D2F",
    borderColor: "#38BDF8",
  },
  organizerBadge: {
    backgroundColor: "#064E3B",
    borderColor: "#34D399",
  },
  roleBadgeText: {
    fontSize: 11,
    fontWeight: "700",
  },
  studentBadgeText: {
    color: "#38BDF8",
  },
  organizerBadgeText: {
    color: "#34D399",
  },
  drawerDivider: {
    height: 1,
    backgroundColor: "#1F2942",
    marginVertical: 20,
  },
  drawerNav: {
    gap: 10,
  },
  drawerItem: {
    backgroundColor: "#161D2F",
    paddingVertical: 13,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#1F2942",
  },
  drawerItemActive: {
    borderColor: "#38BDF8",
  },
  drawerItemText: {
    color: "#F1F5F9",
    fontSize: 14,
    fontWeight: "600",
  },
  drawerAddText: {
    color: "#34D399",
    fontSize: 14,
    fontWeight: "700",
  },
  drawerLogoutBtn: {
    backgroundColor: "#161D2F",
    paddingVertical: 13,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#1F2942",
    alignItems: "center",
  },
  drawerLogoutText: {
    color: "#F87171",
    fontSize: 14,
    fontWeight: "700",
  },
});