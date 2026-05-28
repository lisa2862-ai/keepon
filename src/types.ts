export type StudyStyle =
  | 'START_DIFFICULT'
  | 'FOCUS_UNSTABLE'
  | 'OVERPLANNING'
  | 'EXAM_CRAM'
  | 'STEADY_NEEDS_DIRECTION';

export type MemberType = 'student' | 'adult';

export type Screen =
  | 'onboarding'
  | 'memberSetup'
  | 'diagnosis'
  | 'diagnosisResult'
  | 'home'
  | 'todayGoal'
  | 'challenge'
  | 'checkout'
  | 'satisfaction'
  | 'reviewRequest'
  | 'complaint'
  | 'weeklyReport'
  | 'myPage';

export interface CheckoutAnswers {
  q1: number;
  q2: number;
  q3: number;
  q4: number;
  memo: string;
}

export interface Complaint {
  id: string;
  category: string;
  text: string;
  date: string;
}

export interface AppState {
  onboardingDone: boolean;
  name: string;
  memberType: MemberType | null;
  studyStyle: StudyStyle | null;
  todayGoal: string;
  weekVisits: number;
  checkoutAnswers: CheckoutAnswers | null;
  complaints: Complaint[];
}
