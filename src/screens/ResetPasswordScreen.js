import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, Ionicons } from '@expo/vector-icons';

export default function ResetPasswordScreen({ onBack, onSend }) {
  const [email, setEmail] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSend = () => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail) return;
    if (typeof onSend === 'function') {
      onSend(trimmedEmail);
    }
  };

  const isEmailValid = email.trim().length > 0;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* BACK BUTTON */}
      <Pressable onPress={onBack} hitSlop={12} style={styles.backButton}>
        <Ionicons name="chevron-back" size={26} color="#120D26" />
      </Pressable>

      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* HEADER */}
          <Text style={styles.title}>Reset Password</Text>
          <Text style={styles.description}>
            Please enter your email address to{'\n'}request a password reset
          </Text>

          {/* INPUT FIELD */}
          <View style={[styles.inputWrap, isFocused && styles.inputWrapFocused]}>
            <Feather
              name="mail"
              size={19}
              color={isFocused ? '#5669FF' : '#807A7A'}
            />
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="abc@email.com"
              placeholderTextColor="#9D9898"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="done"
              onSubmitEditing={handleSend}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              style={styles.input}
            />
          </View>

          {/* SUBMIT BUTTON */}
          <Pressable
            disabled={!isEmailValid}
            onPress={handleSend}
            style={({ pressed }) => [
              styles.button,
              !isEmailValid && styles.buttonDisabled,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.buttonText}>SEND</Text>
            <View
              style={[
                styles.arrow,
                !isEmailValid && styles.arrowDisabled,
              ]}
            >
              <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
            </View>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  keyboardContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingTop: 80,
    paddingBottom: 24,
    maxWidth: 420,
    width: '100%',
    alignSelf: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 12,
    left: 20,
    zIndex: 10,
    padding: 6,
  },
  title: {
    color: '#120D26',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
    letterSpacing: -0.3,
  },
  description: {
    color: '#747688',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 28,
  },
  inputWrap: {
    height: 54,
    borderWidth: 1,
    borderColor: '#E4DFDF',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
  },
  inputWrapFocused: {
    borderColor: '#5669FF',
  },
  input: {
    flex: 1,
    color: '#120D26',
    fontSize: 14,
    marginLeft: 12,
    paddingVertical: 0,
  },
  button: {
    height: 56,
    borderRadius: 14,
    backgroundColor: '#5669FF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
    marginTop: 36,
    shadowColor: '#5669FF',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  buttonDisabled: {
    backgroundColor: '#A5AFFF',
    shadowOpacity: 0.1,
    elevation: 0,
  },
  buttonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 1,
  },
  arrow: {
    position: 'absolute',
    right: 14,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#3D56F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrowDisabled: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
});