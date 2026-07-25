import React, { useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import { AuthScreen } from './src/screens/AuthScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { ProfileModal } from './src/screens/ProfileModal';
import { SignupScreen } from './src/screens/SignupScreen';
import { WelcomeScreen } from './src/screens/WelcomeScreen';
import { colors } from './src/theme';

type Screen = 'welcome' | 'auth' | 'signup' | 'home';

export default function App() {
  const [screen, setScreen] = useState<Screen>('welcome');
  const [signupStep, setSignupStep] = useState(1);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />

      {screen === 'welcome' && (
        <WelcomeScreen onNext={() => setScreen('auth')} />
      )}

      {screen === 'auth' && (
        <AuthScreen
          onLogin={() => setScreen('home')}
          onSignup={() => {
            setSignupStep(1);
            setScreen('signup');
          }}
        />
      )}

      {screen === 'signup' && (
        <SignupScreen
          step={signupStep}
          onBack={() =>
            signupStep === 1
              ? setScreen('auth')
              : setSignupStep(current => current - 1)
          }
          onNext={() =>
            signupStep === 4
              ? setScreen('home')
              : setSignupStep(current => current + 1)
          }
        />
      )}

      {screen === 'home' && (
        <HomeScreen onProfile={() => setProfileOpen(true)} />
      )}

      <ProfileModal
        visible={profileOpen}
        onClose={() => setProfileOpen(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});

