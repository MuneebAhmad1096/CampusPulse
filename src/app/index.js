import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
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

const SOCIETIES = ["ACM", "IEEE", "EMS", "CyberSec"];

export default function SignInScreen() {
  const { loginUser, signUpUser } = useCampus();
  const [isSignUp, setIsSignUp] = useState(false);
  const [role, setRole] = useState("Student");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [selectedSociety, setSelectedSociety] = useState("ACM");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleContinue() {
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password.trim() || password.trim().length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (isSignUp) {
      if (!name.trim()) {
        setError("Please enter your full name.");
        return;
      }

      if (role === "Student" && !rollNo.trim()) {
        setError("Please enter your PUCIT roll number.");
        return;
      }
    }

    setError("");
    setSubmitting(true);

    const result = isSignUp
      ? await signUpUser({
          email,
          password,
          name,
          rollNo:
            role === "Student" ? rollNo.trim().toUpperCase() : selectedSociety,
          role,
        })
      : await loginUser({ email, password });

    setSubmitting(false);

    if (result?.error) {
      setError(result.error.message || "Authentication failed. Try again.");
      return;
    }

    router.replace("/home");
  }

  function handleForgotPassword() {
    const identifier = email.trim() || "your university email";
    Alert.alert(
      "Reset Password",
      `A password reset link has been sent to ${identifier}.`
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.brandBadge}>
            <Ionicons name="pulse" size={18} color={EmeraldTheme.primary} />
            <Text style={styles.brandBadgeText}>PUCIT CAMPUS PORTAL</Text>
          </View>

          <Text style={styles.title}>CampusPulse</Text>
          <Text style={styles.subtitle}>
            {isSignUp
              ? "Create your account to claim passes or manage society events."
              : "Sign in to discover society events and access your digital passes."}
          </Text>

          {isSignUp && (
            <View style={styles.roleSwitch}>
              {["Student", "Organizer"].map((item) => {
                const active = role === item;
                return (
                  <Pressable
                    key={item}
                    style={[styles.roleTab, active && styles.roleTabActive]}
                    onPress={() => {
                      setRole(item);
                      setError("");
                    }}
                  >
                    <Ionicons
                      name={
                        item === "Student"
                          ? "school-outline"
                          : "shield-checkmark-outline"
                      }
                      size={16}
                      color={
                        active
                          ? EmeraldTheme.background
                          : EmeraldTheme.textSecondary
                      }
                    />
                    <Text
                      style={[
                        styles.roleTabText,
                        active && styles.roleTabTextActive,
                      ]}
                    >
                      {item}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          )}

          <View style={styles.card}>
            <View style={styles.formGroup}>
              <Text style={styles.label}>Email Address</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., bsef24m012@pucit.edu.pk"
                placeholderTextColor={EmeraldTheme.textSecondary}
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            {isSignUp && (
              <>
                <View style={styles.formGroup}>
                  <Text style={styles.label}>Full Name</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="e.g., Muneeb Ahmad"
                    placeholderTextColor={EmeraldTheme.textSecondary}
                    value={name}
                    onChangeText={setName}
                  />
                </View>

                {role === "Student" ? (
                  <View style={styles.formGroup}>
                    <Text style={styles.label}>University Roll Number</Text>
                    <TextInput
                      style={styles.input}
                      placeholder="e.g., BSEF24M012"
                      placeholderTextColor={EmeraldTheme.textSecondary}
                      autoCapitalize="characters"
                      value={rollNo}
                      onChangeText={setRollNo}
                    />
                  </View>
                ) : (
                  <View style={styles.formGroup}>
                    <Text style={styles.label}>Select Organizing Society</Text>
                    <View style={styles.societyGrid}>
                      {SOCIETIES.map((soc) => {
                        const selected = selectedSociety === soc;
                        return (
                          <Pressable
                            key={soc}
                            style={[
                              styles.societyChip,
                              selected && styles.societyChipActive,
                            ]}
                            onPress={() => setSelectedSociety(soc)}
                          >
                            <Text
                              style={[
                                styles.societyChipText,
                                selected && styles.societyChipTextActive,
                              ]}
                            >
                              {soc}
                            </Text>
                          </Pressable>
                        );
                      })}
                    </View>
                  </View>
                )}
              </>
            )}

            <View style={styles.formGroup}>
              <View style={styles.passwordLabelRow}>
                <Text style={styles.labelNoMargin}>Password</Text>
                {!isSignUp && (
                  <Pressable onPress={handleForgotPassword}>
                    <Text style={styles.forgotText}>Forgot Password?</Text>
                  </Pressable>
                )}
              </View>

              <View style={styles.passwordBox}>
                <TextInput
                  style={styles.passwordInput}
                  placeholder={
                    isSignUp ? "Create a password (min 6 chars)" : "Enter your password"
                  }
                  placeholderTextColor={EmeraldTheme.textSecondary}
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                />
                <Pressable
                  style={styles.eyeBtn}
                  onPress={() => setShowPassword((prev) => !prev)}
                >
                  <Ionicons
                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                    size={19}
                    color={EmeraldTheme.textSecondary}
                  />
                </Pressable>
              </View>
            </View>

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <Pressable
              style={[styles.submitBtn, submitting && { opacity: 0.7 }]}
              onPress={handleContinue}
              disabled={submitting}
            >
              {submitting ? (
                <ActivityIndicator color={EmeraldTheme.background} />
              ) : (
                <>
                  <Text style={styles.submitBtnText}>
                    {isSignUp ? `Create ${role} Account` : "Sign In"}
                  </Text>
                  <Ionicons
                    name="arrow-forward"
                    size={18}
                    color={EmeraldTheme.background}
                  />
                </>
              )}
            </Pressable>

            <Pressable
              style={styles.toggleBtn}
              onPress={() => {
                setIsSignUp((prev) => !prev);
                setError("");
              }}
            >
              <Text style={styles.toggleText}>
                {isSignUp
                  ? "Already have an account? "
                  : "Don't have an account? "}
                <Text style={styles.toggleTextHighlight}>
                  {isSignUp ? "Sign In" : "Create Account"}
                </Text>
              </Text>
            </Pressable>
          </View>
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
    flexGrow: 1,
    justifyContent: "center",
    padding: 22,
  },
  brandBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
    backgroundColor: "rgba(74, 222, 128, 0.12)",
    borderWidth: 1,
    borderColor: "rgba(74, 222, 128, 0.35)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 14,
  },
  brandBadgeText: {
    color: EmeraldTheme.primary,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1,
  },
  title: {
    fontSize: 34,
    fontWeight: "800",
    color: EmeraldTheme.text,
    letterSpacing: -0.8,
  },
  subtitle: {
    fontSize: 14,
    color: EmeraldTheme.textSecondary,
    lineHeight: 20,
    marginTop: 6,
    marginBottom: 24,
  },
  roleSwitch: {
    flexDirection: "row",
    backgroundColor: EmeraldTheme.backgroundElement,
    borderRadius: 14,
    padding: 4,
    borderWidth: 1,
    borderColor: EmeraldTheme.border,
    marginBottom: 18,
  },
  roleTab: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 11,
    borderRadius: 10,
  },
  roleTabActive: {
    backgroundColor: EmeraldTheme.primary,
  },
  roleTabText: {
    fontSize: 14,
    fontWeight: "700",
    color: EmeraldTheme.textSecondary,
  },
  roleTabTextActive: {
    color: EmeraldTheme.background,
  },
  card: {
    backgroundColor: EmeraldTheme.backgroundElement,
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: EmeraldTheme.border,
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: EmeraldTheme.text,
    marginBottom: 8,
  },
  labelNoMargin: {
    fontSize: 13,
    fontWeight: "600",
    color: EmeraldTheme.text,
  },
  passwordLabelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  forgotText: {
    fontSize: 12,
    fontWeight: "700",
    color: EmeraldTheme.primary,
  },
  input: {
    backgroundColor: EmeraldTheme.background,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: EmeraldTheme.border,
    paddingHorizontal: 14,
    height: 48,
    fontSize: 15,
    color: EmeraldTheme.text,
  },
  passwordBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: EmeraldTheme.background,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: EmeraldTheme.border,
    paddingLeft: 14,
    paddingRight: 8,
    height: 48,
  },
  passwordInput: {
    flex: 1,
    fontSize: 15,
    color: EmeraldTheme.text,
  },
  eyeBtn: {
    padding: 6,
  },
  societyGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  societyChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: EmeraldTheme.background,
    borderWidth: 1,
    borderColor: EmeraldTheme.border,
  },
  societyChipActive: {
    backgroundColor: "rgba(74, 222, 128, 0.14)",
    borderColor: EmeraldTheme.primary,
  },
  societyChipText: {
    color: EmeraldTheme.textSecondary,
    fontSize: 13,
    fontWeight: "700",
  },
  societyChipTextActive: {
    color: EmeraldTheme.primary,
  },
  errorText: {
    color: EmeraldTheme.danger,
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 12,
  },
  submitBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: EmeraldTheme.accent,
    borderRadius: 12,
    paddingVertical: 14,
    marginTop: 4,
  },
  submitBtnText: {
    color: EmeraldTheme.background,
    fontSize: 15,
    fontWeight: "800",
  },
  toggleBtn: {
    marginTop: 16,
    alignItems: "center",
  },
  toggleText: {
    color: EmeraldTheme.textSecondary,
    fontSize: 13,
  },
  toggleTextHighlight: {
    color: EmeraldTheme.primary,
    fontWeight: "700",
  },
});