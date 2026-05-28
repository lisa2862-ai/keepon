import { useState } from 'react';
import type { Screen, StudyStyle, MemberType, CheckoutAnswers, Complaint } from './types';
import { useAppState } from './hooks/useAppState';
import PhoneFrame from './components/PhoneFrame';
import BottomTab from './components/BottomTab';

import Onboarding from './screens/Onboarding';
import MemberSetup from './screens/MemberSetup';
import Diagnosis from './screens/Diagnosis';
import DiagnosisResult from './screens/DiagnosisResult';
import Home from './screens/Home';
import TodayGoal from './screens/TodayGoal';
import Checkout from './screens/Checkout';
import Satisfaction from './screens/Satisfaction';
import ReviewRequest from './screens/ReviewRequest';
import ComplaintScreen from './screens/Complaint';
import WeeklyReport from './screens/WeeklyReport';
import MyPage from './screens/MyPage';
import Challenge from './screens/Challenge';

const MAIN_SCREENS: Screen[] = ['home', 'todayGoal', 'weeklyReport', 'complaint', 'myPage'];

function initialScreen(onboardingDone: boolean): Screen {
  return onboardingDone ? 'home' : 'onboarding';
}

export default function App() {
  const { state, setName, setMemberType, setStudyStyle, setTodayGoal, setOnboardingDone, setCheckoutAnswers, addComplaint, resetApp } = useAppState();
  const [screen, setScreen] = useState<Screen>(() => initialScreen(state.onboardingDone));
  const [pendingStyle, setPendingStyle] = useState<StudyStyle | null>(null);

  const navigate = (s: Screen) => setScreen(s);

  const handleOnboardingStart = () => navigate('memberSetup');

  const handleMemberSetup = (name: string, memberType: MemberType) => {
    setName(name);
    setMemberType(memberType);
    navigate('diagnosis');
  };

  const handleDiagnosisDone = (style: StudyStyle) => {
    setPendingStyle(style);
    navigate('diagnosisResult');
  };

  const handleDiagnosisResultHome = () => {
    if (pendingStyle) {
      setStudyStyle(pendingStyle);
      setPendingStyle(null);
    }
    setOnboardingDone();
    navigate('home');
  };

  const handleCheckoutDone = (answers: CheckoutAnswers) => {
    setCheckoutAnswers(answers);
    navigate('satisfaction');
  };

  const handleComplaintSubmit = (complaint: Complaint) => {
    addComplaint(complaint);
  };

  const handleReset = () => {
    resetApp();
    setScreen('onboarding');
  };

  const handleRediagnose = () => navigate('diagnosis');

  const showBottomTab = MAIN_SCREENS.includes(screen);

  const renderScreen = () => {
    switch (screen) {
      case 'onboarding':
        return <Onboarding onStart={handleOnboardingStart} />;
      case 'memberSetup':
        return <MemberSetup onNext={handleMemberSetup} />;
      case 'diagnosis':
        return <Diagnosis onDone={handleDiagnosisDone} />;
      case 'diagnosisResult':
        return (
          <DiagnosisResult
            style={pendingStyle ?? state.studyStyle ?? 'STEADY_NEEDS_DIRECTION'}
            onHome={handleDiagnosisResultHome}
          />
        );
      case 'home':
        return (
          <Home
            state={state}
            onGoToGoal={() => navigate('todayGoal')}
            onCheckout={() => navigate('checkout')}
            onComplaint={() => navigate('complaint')}
            onChallenge={() => navigate('challenge')}
          />
        );
      case 'todayGoal':
        return (
          <TodayGoal
            initialGoal={state.todayGoal}
            onSave={(goal) => { setTodayGoal(goal); navigate('home'); }}
            onBack={() => navigate('home')}
          />
        );
      case 'challenge':
        return <Challenge onBack={() => navigate('home')} />;
      case 'checkout':
        return <Checkout onDone={handleCheckoutDone} onBack={() => navigate('home')} />;
      case 'satisfaction':
        return (
          <Satisfaction
            onSatisfied={() => navigate('reviewRequest')}
            onUnsatisfied={() => navigate('complaint')}
          />
        );
      case 'reviewRequest':
        return <ReviewRequest onHome={() => navigate('home')} />;
      case 'complaint':
        return <ComplaintScreen onSubmit={handleComplaintSubmit} />;
      case 'weeklyReport':
        return <WeeklyReport />;
      case 'myPage':
        return (
          <MyPage
            state={state}
            onRediagnose={handleRediagnose}
            onReset={handleReset}
          />
        );
      default:
        return <Onboarding onStart={handleOnboardingStart} />;
    }
  };

  return (
    <PhoneFrame>
      <div className="min-h-screen">
        {renderScreen()}
        {showBottomTab && (
          <BottomTab current={screen} onNavigate={navigate} />
        )}
      </div>
    </PhoneFrame>
  );
}
