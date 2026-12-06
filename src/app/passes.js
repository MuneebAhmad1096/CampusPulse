import { router } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCampus } from "../context/CampusContext";

export default function PassesScreen() {
    const { user, passes, removePass } = useCampus();

    return (
        <SafeAreaView style={styles.container}>
            <Pressable style={styles.backBtn} onPress={() => router.back()}>
                <Text style={styles.backBtnText}>← Back</Text>
            </Pressable>

            <Text style={styles.pageTitle}>My Digital Passes</Text>
            <Text style={styles.subtitle}>
                {user?.name || "Student"} • {user?.rollNo || "PUCIT"} • {passes.length}{" "}
                {passes.length === 1 ? "Pass" : "Passes"}
            </Text>

            <FlatList
                data={passes}
                keyExtractor={(item) => item.passId || item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                    <View style={styles.passCard}>
                        <View style={styles.cardTopRow}>
                            <Text style={styles.societyBadge}>{item.society}</Text>
                            <View style={styles.verifiedBadge}>
                                <Text style={styles.verifiedText}>VERIFIED ENTRY</Text>
                            </View>
                        </View>

                        <Text style={styles.eventTitle}>{item.title}</Text>
                        <Text style={styles.eventMeta}>
                            {item.date} • {item.time}
                        </Text>
                        <Text style={styles.eventVenue}>{item.venue}</Text>

                        <View style={styles.ticketStub}>
                            <Pressable
                                style={styles.cancelBtn}
                                onPress={() => removePass(item.id)}
                            >
                                <Text style={styles.cancelBtnText}>Cancel Pass</Text>
                            </Pressable>
                            <Text style={styles.passCode}>{item.passId}</Text>
                            <Text style={styles.holderRoll}>{user?.rollNo}</Text>
                        </View>
                    </View>
                )}
                ListEmptyComponent={
                    <View style={styles.emptyBox}>
                        <Text style={styles.emptyTitle}>No Digital Passes Claimed Yet</Text>
                        <Text style={styles.emptySub}>
                            Explore campus events and claim your digital entry pass.
                        </Text>
                        <Pressable
                            style={styles.browseBtn}
                            onPress={() => router.back()}
                        >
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
        backgroundColor: "#0A0D14",
        paddingHorizontal: 20,
        paddingTop: 12,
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
        marginBottom: 18,
    },
    listContent: {
        paddingBottom: 28,
    },
    passCard: {
        backgroundColor: "#111625",
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: "#1F2942",
        marginBottom: 14,
    },
    cardTopRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 10,
    },
    societyBadge: {
        color: "#38BDF8",
        fontSize: 12,
        fontWeight: "700",
        textTransform: "uppercase",
        letterSpacing: 1,
    },
    verifiedBadge: {
        backgroundColor: "#064E3B",
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: "#34D399",
    },
    verifiedText: {
        color: "#34D399",
        fontSize: 10,
        fontWeight: "800",
        letterSpacing: 0.6,
    },
    eventTitle: {
        color: "#F8FAFC",
        fontSize: 18,
        fontWeight: "700",
        marginBottom: 6,
    },
    eventMeta: {
        color: "#CBD5E1",
        fontSize: 13,
        fontWeight: "500",
    },
    eventVenue: {
        color: "#94A3B8",
        fontSize: 13,
        marginTop: 2,
    },
    ticketStub: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderTopWidth: 1,
        borderStyle: "dashed",
        borderColor: "#1F2942",
        marginTop: 14,
        paddingTop: 12,
    },
    passCode: {
        color: "#38BDF8",
        fontSize: 13,
        fontWeight: "800",
        letterSpacing: 0.5,
    },
    holderRoll: {
        color: "#94A3B8",
        fontSize: 12,
        fontWeight: "600",
    },
    emptyBox: {
        alignItems: "center",
        marginTop: 64,
        paddingHorizontal: 20,
    },
    emptyTitle: {
        color: "#F1F5F9",
        fontSize: 17,
        fontWeight: "700",
        marginBottom: 6,
    },
    emptySub: {
        color: "#94A3B8",
        fontSize: 13,
        textAlign: "center",
        marginBottom: 18,
    },
    browseBtn: {
        backgroundColor: "#0284C7",
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 12,
    },
    browseBtnText: {
        color: "#FFFFFF",
        fontSize: 14,
        fontWeight: "700",
    },
    cancelBtn: {
        marginTop: 12,
        paddingVertical: 9,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#F87171",
        alignItems: "center",
    },
    cancelBtnText: {
        color: "#F87171",
        fontSize: 13,
        fontWeight: "700",
    },
});