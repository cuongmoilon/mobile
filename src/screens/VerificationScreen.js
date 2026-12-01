import React, { useEffect, useRef, useState } from 'react';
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
import { Ionicons } from '@expo/vector-icons';

export default function VerificationScreen({
  phoneNumber = '+1 2620 0323 7631',
  onBack,
  onVerify,
  onResend,
  onContinue,
}) {
  const [code, setCode] = useState(['', '', '', '']);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [timer, setTimer] = useState(20);
  const inputs = useRef([]);

  // Đếm ngược Resend Code
  useEffect(() => {
    if (timer <= 0) return;
    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  // Tự động focus ô đầu tiên khi mở màn
  useEffect(() => {
    inputs.current[0]?.focus();
  }, []);

  const updateCode = (value, index) => {
    const next = [...code];
    next[index] = value.slice(-1);
    setCode(next);

    if (value && index < 3) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
      inputs.current[index - 1]?.focus();
      const next = [...code];
      next[index - 1] = '';
      setCode(next);
    }
  };

  const isComplete = code.every((char) => char.length === 1);

  const handleSubmit = () => {
    if (!isComplete) return;
    const fullCode = code.join('');
    if (typeof onVerify === 'function') {
      onVerify(fullCode);
    }
    if (typeof onContinue === 'function') onContinue();
  };

  const handleResendCode = () => {
    if (timer > 0) return;
    setTimer(20);
    setCode(['', '', '', '']);
    inputs.current[0]?.focus();
    if (typeof onResend === 'function') {
      onResend();
    }
  };

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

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
          <Text style={styles.title}>Verification</Text>
          <Text style={styles.description}>
            We've sent you the verification{'\n'}code on{' '}
            <Text style={styles.phoneHighlight}>{phoneNumber}</Text>
          </Text>

          {/* OTP INPUTS */}
          <View style={styles.codeRow}>
            {code.map((value, index) => {
              const isFocused = focusedIndex === index;
              return (
                <TextInput
                  key={index}
                  ref={(ref) => {
                    inputs.current[index] = ref;
                  }}
                  value={value}
                  onChangeText={(text) => updateCode(text, index)}
                  onKeyPress={(e) => handleKeyPress(e, index)}
                  onFocus={() => setFocusedIndex(index)}
                  onBlur={() => setFocusedIndex(-1)}
                  keyboardType="number-pad"
                  maxLength={1}
                  selectTextOnFocus
                  style={[
                    styles.codeInput,
                    value && styles.filledCode,
                    isFocused && styles.focusedCode,
                  ]}
                />
              );
            })}
          </View>

          {/* SUBMIT BUTTON */}
          <Pressable
            disabled={!isComplete}
            onPress={handleSubmit}
            style={({ pressed }) => [
              styles.button,
              !isComplete && styles.buttonDisabled,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.buttonText}>CONTINUE</Text>
            <View
              style={[
                styles.arrow,
                !isComplete && styles.arrowDisabled,
              ]}
            >
              <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
            </View>
          </Pressable>

          {/* RESEND PROMPT */}
          <View style={styles.resendContainer}>
            {timer > 0 ? (
              <Text style={styles.resendText}>
                Re-send code in{' '}
                <Text style={styles.timerText}>{formatTimer(timer)}</Text>
              </Text>
            ) : (
              <Pressable onPress={handleResendCode} hitSlop={8}>
                <Text style={styles.resendActionText}>Re-send code</Text>
              </Pressable>
            )}
          </View>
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
    marginBottom: 32,
  },
  phoneHighlight: {
    color: '#120D26',
    fontWeight: '500',
  },
  codeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
    marginBottom: 8,
  },
  codeInput: {
    width: 55,
    height: 55,
    borderWidth: 1.5,
    borderColor: '#E4DFDF',
    borderRadius: 12,
    textAlign: 'center',
    color: '#120D26',
    fontSize: 24,
    fontWeight: '600',
    backgroundColor: '#FFFFFF',
  },
  filledCode: {
    borderColor: '#5669FF',
  },
  focusedCode: {
    borderColor: '#5669FF',
    backgroundColor: '#FAFAFF',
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
  resendContainer: {
    alignItems: 'center',
    marginTop: 28,
  },
  resendText: {
    color: '#747688',
    fontSize: 14,
  },
  timerText: {
    color: '#5669FF',
    fontWeight: '600',
  },
  resendActionText: {
    color: '#5669FF',
    fontSize: 14,
    fontWeight: '600',
  },
});