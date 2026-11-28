
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";

import { COLORS } from "../theme/colors";

type LoginScreenProps = {
  onLogin: (name: string, section: string) => void;
};

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [fullName, setFullName] = useState("");
  const [section, setSection] = useState("");
  const [nameError, setNameError] = useState("");

  const handleLogin = () => {
    const trimmedName = fullName.trim();
    const trimmedSection = section.trim();

    if (!trimmedName) {
      setNameError("Please enter your name.");
      return;
    }

    setNameError("");
    onLogin(trimmedName, trimmedSection);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 20 : 0}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={true}
      >
        <View style={styles.logoCircle}>
          <Text style={styles.logoLetter}>S</Text>
        </View>

        <Text style={styles.title}>StudySpot</Text>

        <Text style={styles.subtitle}>
          Find your perfect campus study space.
        </Text>

        <View style={styles.form}>
          <Text style={styles.label}>Full name</Text>

          <TextInput
            style={[
              styles.input,
              nameError ? styles.inputError : null,
            ]}
            placeholder="Enter your name"
            placeholderTextColor={COLORS.textMuted}
            value={fullName}
            onChangeText={(value) => {
              setFullName(value);
              if (value.trim()) {
                setNameError("");
              }
            }}
            autoCapitalize="words"
            returnKeyType="next"
          />

          {nameError ? (
            <Text style={styles.errorText}>{nameError}</Text>
          ) : null}

          <Text style={styles.label}>Section</Text>

          <TextInput
            style={styles.input}
            placeholder="e.g. BSIT-3R2"
            placeholderTextColor={COLORS.textMuted}
            value={section}
            onChangeText={setSection}
            autoCapitalize="characters"
            returnKeyType="done"
            onSubmitEditing={handleLogin}
          />

          <Pressable
            style={({ pressed }) => [
              styles.loginButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={handleLogin}
          >
            <Text style={styles.loginButtonText}>Log In</Text>
          </Pressable>

          <Text style={styles.footer}>
            Sign in to explore available study spaces.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 28,
    paddingTop: 40,
    paddingBottom: 100,
  },
  logoCircle: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: COLORS.maroon,
    borderWidth: 2,
    borderColor: COLORS.maroonLight,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 18,
  },
  logoLetter: {
    fontSize: 34,
    fontWeight: "bold",
    color: COLORS.white,
  },
  title: {
    fontSize: 27,
    fontWeight: "bold",
    color: COLORS.text,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: "center",
    marginTop: 7,
    marginBottom: 42,
  },
  form: {
    width: "100%",
  },
  label: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 8,
    marginTop: 15,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    borderRadius: 9,
    paddingHorizontal: 14,
    color: COLORS.text,
    backgroundColor: COLORS.input,
    fontSize: 14,
  },
  inputError: {
    borderColor: COLORS.danger,
  },
  errorText: {
    color: COLORS.danger,
    fontSize: 12,
    marginTop: 5,
  },
  loginButton: {
    height: 49,
    borderRadius: 10,
    backgroundColor: COLORS.maroon,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 30,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  loginButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: "bold",
  },
  footer: {
    color: COLORS.textMuted,
    textAlign: "center",
    fontSize: 11,
    marginTop: 22,
  },
});
