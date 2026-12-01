import React, { useCallback, useState } from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import SplashScreen from './src/screens/SplashScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import AuthScreen from './src/screens/AuthScreen';
import ResetPasswordScreen from './src/screens/ResetPasswordScreen';
import VerificationScreen from './src/screens/VerificationScreen';
import MainScreens from './src/screens/MainScreens';

const SAMPLE_ACCOUNTS = [
  {
    fullName: 'Demo User',
    email: 'demo@eventhub.com',
    password: '123456',
  },
];

function AppContent() {
  const [screen, setScreen] = useState('splash');
  const [accounts, setAccounts] = useState(SAMPLE_ACCOUNTS);
  const showOnboarding = useCallback(() => setScreen('onboarding'), []);

  const handleLoginSuccess = () => setScreen('main');

  const handleSignUpSuccess = (newAccount) => {
    setAccounts((prev) => [
      ...prev,
      {
        fullName: newAccount.fullName,
        email: newAccount.email,
        password: newAccount.password,
      },
    ]);
    setScreen('auth');
  };

  const handleLogout = () => setScreen('auth');

  if (screen === 'splash') return <SplashScreen onFinish={showOnboarding} />;
  if (screen === 'onboarding') return <OnboardingScreen onDone={() => setScreen('auth')} />;
  if (screen === 'auth')
    return (
      <AuthScreen
        accounts={accounts}
        onForgotPassword={() => setScreen('reset')}
        onLoginSuccess={handleLoginSuccess}
        onSignUpSuccess={handleSignUpSuccess}
      />
    );
  if (screen === 'reset') return <ResetPasswordScreen onBack={() => setScreen('auth')} onSend={() => setScreen('verification')} />;
  if (screen === 'verification') return <VerificationScreen onBack={() => setScreen('reset')} onContinue={() => setScreen('main')} />;
  if (screen === 'main') return <MainScreens onLogout={handleLogout} />;
  return <View />;
}

export default function App() {
  // minWidth: 0 keeps the app from being sized by its own min-content width on web,
  // where #root is a row flex container (see the react-native-web style reset).
  return <SafeAreaProvider style={{ flex: 1, minWidth: 0 }}><AppContent /></SafeAreaProvider>;
}
