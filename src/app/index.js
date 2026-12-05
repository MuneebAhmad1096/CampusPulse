import { router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Login() {
    const [name, setName] = useState("");
    const [rollNo, setRollNo] = useState("");
    const [role, setRole] = useState("Student");
    const [error, setError] = useState("");
    const [password, setPassword] = useState("");
    const [resetNotice, setResetNotice] = useState("");

    function handleForgotPassword() {
        if (!rollNo.trim()) {
            setResetNotice("");
            setError(
                role === "Student"
                    ? "Enter your Roll Number first to reset your password."
                    : "Enter your Society Name first to reset your password."
            );
        } else {
            setError("");
            setResetNotice(
                "Reset link sent to " + rollNo.trim().toLowerCase() + "@pucit.edu.pk"
            );
        }
    }

    function handleLogin() {
        setResetNotice("");
        if (!name.trim() || !rollNo.trim() || !password.trim()) {
            setError(
                role === "Student"
                    ? "Please enter your name, PUCIT roll number & password."
                    : "Please enter your name, society name & password."
            );
            return;
        } else {
            setError("");
            router.replace("/home");
        }
    }

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={styles.innerContainer}
            >
                <View style={styles.header}>
                    <Text style={styles.badge}>PUCIT PORTAL</Text>
                    <Text style={styles.appTitle}>CampusPulse</Text>
                    <Text style={styles.subtitle}>
                        Sign in with your PUCIT credentials
                    </Text>
                </View>

                <View style={styles.roleRow}>
                    <Pressable
                        onPress={() => {
                            setRole("Student");
                            setRollNo("");
                            setError("");
                            setResetNotice("");
                        }}
                        style={[styles.roleTab, role === "Student" && styles.activeRoleTab]}
                    >
                        <Text
                            style={[
                                styles.roleText,
                                role === "Student" && styles.activeRoleText,
                            ]}
                        >
                            Student
                        </Text>
                    </Pressable>

                    <Pressable
                        onPress={() => {
                            setRole("Organizer");
                            setRollNo("");
                            setError("");
                            setResetNotice("");
                        }}
                        style={[
                            styles.roleTab,
                            role === "Organizer" && styles.activeRoleTab,
                        ]}
                    >
                        <Text
                            style={[
                                styles.roleText,
                                role === "Organizer" && styles.activeRoleText,
                            ]}
                        >
                            Organizer
                        </Text>
                    </Pressable>
                </View>

                <View style={styles.formCard}>
                    <Text style={styles.label}>Full Name</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="e.g. Full Name"
                        placeholderTextColor="#64748B"
                        autoCapitalize="words"
                        value={name}
                        onChangeText={setName}
                    />

                    <Text style={styles.label}>
                        {role === "Student" ? "Roll Number" : "Society Name"}
                    </Text>
                    <TextInput
                        style={styles.input}
                        placeholder={
                            role === "Student"
                                ? "e.g. BSEF24M000"
                                : "e.g. EMS, ACM, IEEE, CyberSec"
                        }
                        placeholderTextColor="#64748B"
                        autoCapitalize="characters"
                        value={rollNo}
                        onChangeText={setRollNo}
                    />

                    <Text style={styles.label}>Password</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Enter password"
                        placeholderTextColor="#64748B"
                        secureTextEntry={true}
                        value={password}
                        onChangeText={setPassword}
                    />

                    <Pressable style={styles.forgotBtn} onPress={handleForgotPassword}>
                        <Text style={styles.forgotText}>Forgot Password?</Text>
                    </Pressable>

                    {resetNotice ? (
                        <Text style={styles.noticeText}>{resetNotice}</Text>
                    ) : null}
                    {error ? <Text style={styles.errorText}>{error}</Text> : null}

                    <Pressable style={styles.submitButton} onPress={handleLogin}>
                        <Text style={styles.submitButtonText}>Continue to CampusPulse</Text>
                    </Pressable>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0A0D14",
    },
    innerContainer: {
        flex: 1,
        justifyContent: "center",
        paddingHorizontal: 20,
    },
    header: {
        marginBottom: 24,
    },
    badge: {
        color: "#38BDF8",
        fontSize: 12,
        fontWeight: "700",
        letterSpacing: 1.2,
        marginBottom: 6,
    },
    appTitle: {
        fontSize: 32,
        fontWeight: "800",
        color: "#F8FAFC",
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 14,
        color: "#94A3B8",
        marginTop: 4,
    },
    roleRow: {
        flexDirection: "row",
        gap: 10,
        marginBottom: 16,
    },
    roleTab: {
        flex: 1,
        backgroundColor: "#161D2F",
        paddingVertical: 12,
        borderRadius: 12,
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#1F2942",
    },
    activeRoleTab: {
        backgroundColor: "#0284C7",
        borderColor: "#38BDF8",
    },
    roleText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#94A3B8",
    },
    activeRoleText: {
        color: "#FFFFFF",
    },
    formCard: {
        backgroundColor: "#111625",
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: "#1F2942",
    },
    label: {
        color: "#CBD5E1",
        fontSize: 13,
        fontWeight: "600",
        marginBottom: 6,
    },
    input: {
        backgroundColor: "#0A0D14",
        borderWidth: 1,
        borderColor: "#1F2942",
        borderRadius: 12,
        paddingHorizontal: 14,
        height: 48,
        color: "#F8FAFC",
        fontSize: 15,
        marginBottom: 16,
    },
    forgotBtn: {
        alignSelf: "flex-end",
        marginTop: -6,
        marginBottom: 14,
    },
    forgotText: {
        color: "#38BDF8",
        fontSize: 13,
        fontWeight: "600",
    },
    noticeText: {
        color: "#34D399",
        fontSize: 13,
        fontWeight: "500",
        marginBottom: 14,
    },
    errorText: {
        color: "#F87171",
        fontSize: 13,
        fontWeight: "500",
        marginBottom: 14,
    },
    submitButton: {
        backgroundColor: "#0284C7",
        paddingVertical: 15,
        borderRadius: 12,
        alignItems: "center",
        marginTop: 4,
    },
    submitButtonText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "700",
    },
});