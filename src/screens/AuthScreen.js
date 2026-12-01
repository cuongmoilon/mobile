import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, Feather, FontAwesome5 } from '@expo/vector-icons';

export default function AuthScreen({ accounts = [], onForgotPassword, onLoginSuccess, onSignUpSuccess }) {
  const [mode, setMode] = useState('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('demo@eventhub.com');
  const [password, setPassword] = useState('123456');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const isSignUp = mode === 'signup';

  const handleSubmit = () => {
    if (isSignUp) {
      if (!fullName || !email || !password || !confirmPassword) {
        Alert.alert('Thiếu thông tin', 'Vui lòng điền đầy đủ thông tin.');
        return;
      }
      if (password !== confirmPassword) {
        Alert.alert('Mật khẩu không khớp', 'Vui lòng kiểm tra lại xác nhận mật khẩu.');
        return;
      }

      const accountExists = accounts.some(
        (account) => account.email.toLowerCase() === email.trim().toLowerCase()
      );

      if (accountExists) {
        Alert.alert('Tài khoản đã tồn tại', 'Email này đã được đăng ký.');
        return;
      }

      if (onSignUpSuccess) {
        onSignUpSuccess({ fullName: fullName.trim(), email: email.trim(), password });
      }
      Alert.alert('Tạo tài khoản thành công', 'Bạn có thể đăng nhập ngay bây giờ.');
      setMode('signin');
      setFullName('');
      setEmail('demo@eventhub.com');
      setPassword('123456');
      setConfirmPassword('');
      return;
    }

    if (!email || !password) {
      Alert.alert('Thiếu thông tin', 'Vui lòng nhập email và mật khẩu.');
      return;
    }

    const matchedAccount = accounts.find(
      (account) =>
        account.email.toLowerCase() === email.trim().toLowerCase() &&
        account.password === password
    );

    if (!matchedAccount) {
      Alert.alert('Đăng nhập thất bại', 'Email hoặc mật khẩu không đúng.\nTài khoản mẫu: demo@eventhub.com / 123456');
      return;
    }

    console.log('SIGN IN', { email, password, rememberMe });
    if (onLoginSuccess) {
      onLoginSuccess();
    }
  };

  const switchMode = () => {
    setMode(isSignUp ? 'signin' : 'signup');
    setFullName('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {isSignUp && (
            <Pressable onPress={() => setMode('signin')} style={styles.backButton}>
              <Ionicons name="chevron-back" size={26} color="#120D26" />
            </Pressable>
          )}

          <View style={[styles.brandContainer, isSignUp && { marginTop: 10 }]}>
            <View style={styles.logoRing}>
              <View style={styles.logoDot} />
            </View>
            <Text style={styles.brandTitle}>EventHub</Text>
          </View>

          <Text style={styles.heading}>{isSignUp ? 'Sign up' : 'Sign in'}</Text>

          {!isSignUp && (
            <View style={styles.demoBox}>
              <Text style={styles.demoTitle}>Tài khoản mẫu</Text>
              <Text style={styles.demoText}>demo@eventhub.com</Text>
              <Text style={styles.demoText}>Mật khẩu: 123456</Text>
            </View>
          )}

          <View style={styles.formContainer}>
            {isSignUp && (
              <AuthInput
                icon={<Feather name="user" size={19} color="#807A7A" />}
                placeholder="Full name"
                value={fullName}
                onChangeText={setFullName}
                autoCapitalize="words"
              />
            )}

            <AuthInput
              icon={<Feather name="mail" size={19} color="#807A7A" />}
              placeholder="abc@email.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />

            <AuthInput
              icon={<Feather name="lock" size={19} color="#807A7A" />}
              placeholder="Your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              showEye
              eyeVisible={showPassword}
              onEyePress={() => setShowPassword(!showPassword)}
            />

            {isSignUp && (
              <AuthInput
                icon={<Feather name="lock" size={19} color="#807A7A" />}
                placeholder="Confirm password"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showConfirmPassword}
                showEye
                eyeVisible={showConfirmPassword}
                onEyePress={() => setShowConfirmPassword(!showConfirmPassword)}
              />
            )}
          </View>

          {!isSignUp && (
            <View style={styles.optionsRow}>
              <View style={styles.rememberWrap}>
                <Switch
                  value={rememberMe}
                  onValueChange={setRememberMe}
                  trackColor={{ false: '#E4DFDF', true: '#5669FF' }}
                  thumbColor="#FFFFFF"
                  style={Platform.OS === 'ios' ? { transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] } : {}}
                />
                <Text style={styles.optionLabel}>Remember Me</Text>
              </View>

              <Pressable hitSlop={8} onPress={onForgotPassword}>
                <Text style={styles.optionLabel}>Forgot Password?</Text>
              </Pressable>
            </View>
          )}

          <Pressable
            style={({ pressed }) => [
              styles.primaryBtn,
              pressed && { opacity: 0.9, transform: [{ scale: 0.99 }] },
            ]}
            onPress={handleSubmit}
          >
            <Text style={styles.primaryBtnText}>
              {isSignUp ? 'SIGN UP' : 'SIGN IN'}
            </Text>
            <View style={styles.arrowBadge}>
              <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
            </View>
          </Pressable>

          <Text style={styles.orText}>OR</Text>

          <SocialButton
            icon={<FontAwesome5 name="google" size={18} color="#EA4335" />}
            label="Login with Google"
          />

          <SocialButton
            icon={<FontAwesome5 name="facebook-f" size={19} color="#1877F2" />}
            label="Login with Facebook"
          />

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>
              {isSignUp ? 'Already have an account? ' : 'Don’t have an account? '}
            </Text>
            <Pressable onPress={switchMode} hitSlop={8}>
              <Text style={styles.footerLink}>
                {isSignUp ? 'Sign in' : 'Sign up'}
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function AuthInput({
  icon,
  placeholder,
  showEye,
  eyeVisible,
  onEyePress,
  ...props
}) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={[styles.inputBox, isFocused && styles.inputBoxFocused]}>
      <View style={styles.iconSlot}>{icon}</View>
      <TextInput
        style={styles.textInput}
        placeholder={placeholder}
        placeholderTextColor="#9D9898"
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...props}
      />
      {showEye && (
        <Pressable onPress={onEyePress} hitSlop={10} style={styles.eyeBtn}>
          <Feather
            name={eyeVisible ? 'eye' : 'eye-off'}
            size={18}
            color="#9D9898"
          />
        </Pressable>
      )}
    </View>
  );
}

function SocialButton({ icon, label, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.socialBtn,
        pressed && { backgroundColor: '#F8F9FA' },
      ]}
    >
      <View style={styles.socialIconBox}>{icon}</View>
      <Text style={styles.socialLabel}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingBottom: 24,
    justifyContent: 'center',
    maxWidth: 420,
    width: '100%',
    alignSelf: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 8,
    left: 20,
    zIndex: 10,
    padding: 6,
  },
  brandContainer: {
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 28,
  },
  logoRing: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 8,
    borderColor: '#5669FF',
    borderTopColor: '#00F8FF',
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{ rotate: '-45deg' }],
  },
  logoDot: {
    position: 'absolute',
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#00F8FF',
    top: 2,
    right: 2,
  },
  brandTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#120D26',
    marginTop: 10,
    letterSpacing: -0.5,
  },
  heading: {
    fontSize: 24,
    fontWeight: '600',
    color: '#120D26',
    marginBottom: 20,
  },
  demoBox: {
    backgroundColor: '#EEF2FF',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#DDE5FF',
  },
  demoTitle: {
    color: '#2F3A8F',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 4,
  },
  demoText: {
    color: '#334155',
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 20,
  },
  formContainer: {
    gap: 16,
  },
  inputBox: {
    height: 54,
    borderWidth: 1,
    borderColor: '#E4DFDF',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    backgroundColor: '#FFFFFF',
  },
  inputBoxFocused: {
    borderColor: '#5669FF',
  },
  iconSlot: {
    width: 28,
    alignItems: 'flex-start',
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    color: '#120D26',
    paddingVertical: 0,
  },
  eyeBtn: {
    padding: 4,
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
    marginBottom: 24,
  },
  rememberWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionLabel: {
    fontSize: 13,
    color: '#120D26',
    fontWeight: '400',
    marginLeft: 6,
  },
  primaryBtn: {
    height: 56,
    borderRadius: 14,
    backgroundColor: '#5669FF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
    marginTop: 8,
    shadowColor: '#5669FF',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 1,
  },
  arrowBadge: {
    position: 'absolute',
    right: 14,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#3D56F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  orText: {
    textAlign: 'center',
    color: '#9D9898',
    fontSize: 14,
    fontWeight: '500',
    marginVertical: 20,
    letterSpacing: 0.5,
  },
  socialBtn: {
    height: 54,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#F0F0F2',
    shadowColor: '#000000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  socialIconBox: {
    position: 'absolute',
    left: 24,
    width: 24,
    alignItems: 'center',
  },
  socialLabel: {
    color: '#120D26',
    fontSize: 14,
    fontWeight: '400',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  footerText: {
    color: '#120D26',
    fontSize: 14,
  },
  footerLink: {
    color: '#5669FF',
    fontSize: 14,
    fontWeight: '600',
  },
});