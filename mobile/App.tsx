import React, { useState } from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import { MainTab } from './src/components/MainNavigation';
import { AuthScreen } from './src/screens/AuthScreen';
import { ChatScreen } from './src/screens/ChatScreen';
import { HideoutScreen } from './src/screens/HideoutScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { HobbyScreen } from './src/screens/HobbyScreen';
import { LikesScreen } from './src/screens/LikesScreen';
import { AppModal } from './src/components/AppModal';
import { ProfileModal } from './src/screens/ProfileModal';
import { SignupData, SignupScreen } from './src/screens/SignupScreen';
import { WelcomeScreen } from './src/screens/WelcomeScreen';
import { colors } from './assets/styles/theme';
import { styles } from './assets/styles/App.styles';
import { DrinkProvider } from './src/context/DrinkContext';
import { SwipeBackProvider } from './src/context/SwipeBackContext';

type Screen = 'welcome' | 'auth' | 'signup' | 'main';

export default function App() {
  return (
    <SwipeBackProvider>
      <DrinkProvider>
        <AppContent />
      </DrinkProvider>
    </SwipeBackProvider>
  );
}

function AppContent() {
  const [screen, setScreen] = useState<Screen>('welcome');
  const [signupStep, setSignupStep] = useState(1);
  const [activeTab, setActiveTab] = useState<MainTab>('home');
  const [profileOpen, setProfileOpen] = useState(false);
  const [signupData, setSignupData] = useState<SignupData | null>(null);
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [bio, setBio] = useState('');
  const [tagline, setTagline] = useState('');
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [signupCelebrationOpen, setSignupCelebrationOpen] = useState(false);
  const [pendingHobbyCategory, setPendingHobbyCategory] = useState<string | null>(null);
  const [pendingChatTarget, setPendingChatTarget] = useState<{
    name: string;
    emoji: string;
  } | null>(null);
  const [newActivity, setNewActivity] = useState<Partial<Record<MainTab, boolean>>>({
    likes: true,
    chat: true,
  });

  const navigate = (tab: MainTab) => {
    if (tab === 'likes' || tab === 'chat') {
      setNewActivity(current => ({ ...current, [tab]: false }));
    }
    setActiveTab(tab);
  };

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
            setPhoneVerified(true);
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
          onNext={data => {
            if (signupStep === 4) {
              setSignupData(data);
              setSignupCelebrationOpen(true);
            } else {
              setSignupStep(current => current + 1);
            }
          }}
        />
      )}

      {screen === 'main' && activeTab === 'home' && (
        <HomeScreen
          onProfile={() => setProfileOpen(true)}
          onNavigate={navigate}
          onSelectHobbyCategory={label => {
            setPendingHobbyCategory(label);
            navigate('hobby');
          }}
          badges={newActivity}
        />
      )}
      {screen === 'main' && activeTab === 'hobby' && (
        <HobbyScreen
          onNavigate={navigate}
          initialCategory={pendingHobbyCategory}
          onInitialCategoryHandled={() => setPendingHobbyCategory(null)}
          badges={newActivity}
        />
      )}
      {screen === 'main' && activeTab === 'likes' && (
        <LikesScreen
          onNavigate={navigate}
          badges={newActivity}
          onRequestChat={person => {
            setPendingChatTarget(person);
            navigate('chat');
          }}
        />
      )}
      {screen === 'main' && activeTab === 'chat' && (
        <ChatScreen
          onNavigate={navigate}
          badges={newActivity}
          pendingChatTarget={pendingChatTarget}
          onPendingChatTargetHandled={() => setPendingChatTarget(null)}
        />
      )}
      {screen === 'main' && activeTab === 'hideout' && (
        <HideoutScreen
          onNavigate={navigate}
          badges={newActivity}
          phoneVerified={phoneVerified}
          signupData={signupData}
          bio={bio}
          onChangeBio={setBio}
          tagline={tagline}
          onChangeTagline={setTagline}
          photoUri={photoUri}
          onChangePhoto={setPhotoUri}
          onLogoutComplete={() => {
            setActiveTab('home');
            setScreen('auth');
            setSignupData(null);
            setPhoneVerified(false);
            setBio('');
            setTagline('');
            setPhotoUri(null);
          }}
          onWithdrawComplete={() => {
            setActiveTab('home');
            setScreen('auth');
            setSignupData(null);
            setPhoneVerified(false);
            setBio('');
            setTagline('');
            setPhotoUri(null);
          }}
        />
      )}

      <ProfileModal
        visible={profileOpen}
        onClose={() => setProfileOpen(false)}
      />

      <AppModal
        visible={signupCelebrationOpen}
        emoji="🎉"
        title="가입을 완료했어요!"
        subtitle={`반가워요${signupData?.nickname ? `, ${signupData.nickname}님` : ''}!\n이제 취향이 맞는 인연을 만나러 가볼까요?`}
        actions={[
          {
            label: 'Pairy 시작하기',
            onPress: () => {
              setSignupCelebrationOpen(false);
              setScreen('main');
            },
          },
        ]}
      />
    </SafeAreaView>
  );
}
