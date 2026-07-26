import React, { useState } from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import { MainTab } from './src/components/MainNavigation';
import { AuthScreen } from './src/screens/AuthScreen';
import { ChatScreen } from './src/screens/ChatScreen';
import { HideoutScreen } from './src/screens/HideoutScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { HobbyScreen } from './src/screens/HobbyScreen';
import { LikesScreen } from './src/screens/LikesScreen';
import { ProfileModal } from './src/screens/ProfileModal';
import { SignupScreen } from './src/screens/SignupScreen';
import { WelcomeScreen } from './src/screens/WelcomeScreen';
import { colors } from './assets/styles/theme';
import { styles } from './assets/styles/App.styles';

type Screen = 'welcome' | 'auth' | 'signup' | 'main';

export default function App() {
  const [screen, setScreen] = useState<Screen>('welcome');
  const [signupStep, setSignupStep] = useState(1);
  const [activeTab, setActiveTab] = useState<MainTab>('home');
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />

      {screen === 'welcome' && (
        <WelcomeScreen onNext={() => setScreen('auth')} />
      )}

      {screen === 'auth' && (
        <AuthScreen
          onLogin={() => setScreen('main')}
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
              ? setScreen('main')
              : setSignupStep(current => current + 1)
          }
        />
      )}

      {screen === 'main' && activeTab === 'home' && (
        <HomeScreen
          onProfile={() => setProfileOpen(true)}
          onNavigate={setActiveTab}
        />
      )}
      {screen === 'main' && activeTab === 'hobby' && (
        <HobbyScreen onNavigate={setActiveTab} />
      )}
      {screen === 'main' && activeTab === 'likes' && (
        <LikesScreen onNavigate={setActiveTab} />
      )}
      {screen === 'main' && activeTab === 'chat' && (
        <ChatScreen onNavigate={setActiveTab} />
      )}
      {screen === 'main' && activeTab === 'hideout' && (
        <HideoutScreen
          onNavigate={setActiveTab}
          onLogoutComplete={() => {
            setActiveTab('home');
            setScreen('auth');
          }}
          onWithdrawComplete={() => {
            setActiveTab('home');
            setScreen('auth');
          }}
        />
      )}

      <ProfileModal
        visible={profileOpen}
        onClose={() => setProfileOpen(false)}
      />
    </SafeAreaView>
  );
}
