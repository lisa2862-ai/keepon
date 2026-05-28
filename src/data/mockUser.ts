export const mockUserData = {
  weekVisits: 3,
  remainingHours: 24,
  expirationDate: '2026.05.31',
  challengeProgress: 3,
  challengeTotal: 4,
  challengeLabel: '이번 주 4회 출석 챌린지',
};

export interface ChallengeHistoryItem {
  date: string;
  weekday: string;
  done: boolean;
  isToday?: boolean;
}

export interface MonthlyWeekItem {
  label: string;
  done: boolean;
  isCurrent?: boolean;
}

export const mockChallenge = {
  title: '이번 주 4회 출석 챌린지',
  emoji: '🔥',
  description: '한 주 동안 4번 방문하면 달성 뱃지를 받아요. 꾸준한 루틴이 가장 큰 무기예요.',
  period: '2026.05.25 (월) – 05.31 (일)',
  progress: 3,
  total: 4,
  weeklyReward: '달성 뱃지',
  weeklyRewardSub: '주간 챌린지 완료 시 자동 지급',
  monthlyReward: '2시간 이용권',
  monthlyRewardSub: '한 달(4주) 모두 달성 시 지급',
  monthLabel: '2026년 5월',
  monthWeeks: [
    { label: '1주차', done: true },
    { label: '2주차', done: true },
    { label: '3주차', done: false },
    { label: '4주차', done: false, isCurrent: true },
  ] as MonthlyWeekItem[],
  rule: [
    '하루 1회 출석만 인정돼요',
    '체크아웃까지 마쳐야 출석으로 기록돼요',
    '주간 단위로 매주 월요일 초기화돼요',
    '한 달 4주 모두 달성하면 2시간 이용권이 지급돼요',
  ],
  history: [
    { date: '05.25', weekday: '월', done: true },
    { date: '05.26', weekday: '화', done: true },
    { date: '05.27', weekday: '수', done: true },
    { date: '05.28', weekday: '목', done: false, isToday: true },
    { date: '05.29', weekday: '금', done: false },
    { date: '05.30', weekday: '토', done: false },
    { date: '05.31', weekday: '일', done: false },
  ] as ChallengeHistoryItem[],
  pastChallenges: [
    { title: '4월 4주차 출석 챌린지', result: '완료', reward: '달성 뱃지' },
    { title: '4월 3주차 출석 챌린지', result: '미달성', reward: '-' },
    { title: '4월 월간 챌린지', result: '미달성', reward: '-' },
  ],
};
