import { useState, useCallback } from 'react';
import type { AppState, StudyStyle, MemberType, CheckoutAnswers, Complaint } from '../types';

const STORAGE_KEY = 'studyroutine:v1';

const defaultState: AppState = {
  onboardingDone: false,
  name: '',
  memberType: null,
  studyStyle: null,
  todayGoal: '',
  weekVisits: 3,
  checkoutAnswers: null,
  complaints: [],
};

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...defaultState, ...JSON.parse(raw) };
  } catch {}
  return defaultState;
}

function saveState(state: AppState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

export function useAppState() {
  const [state, setState] = useState<AppState>(loadState);

  const update = useCallback((partial: Partial<AppState>) => {
    setState(prev => {
      const next = { ...prev, ...partial };
      saveState(next);
      return next;
    });
  }, []);

  const setName = (name: string) => update({ name });
  const setMemberType = (memberType: MemberType) => update({ memberType });
  const setStudyStyle = (studyStyle: StudyStyle) => update({ studyStyle });
  const setTodayGoal = (todayGoal: string) => update({ todayGoal });
  const setOnboardingDone = () => update({ onboardingDone: true });
  const setCheckoutAnswers = (checkoutAnswers: CheckoutAnswers) => update({ checkoutAnswers });
  const addComplaint = (complaint: Complaint) =>
    setState(prev => {
      const next = { ...prev, complaints: [...prev.complaints, complaint] };
      saveState(next);
      return next;
    });
  const resetApp = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(defaultState);
  };

  return {
    state,
    setName,
    setMemberType,
    setStudyStyle,
    setTodayGoal,
    setOnboardingDone,
    setCheckoutAnswers,
    addComplaint,
    resetApp,
  };
}
