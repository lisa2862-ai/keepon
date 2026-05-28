import type { StudyStyle } from '../types';

export interface DiagnosisQuestion {
  question: string;
  options: { text: string; style: StudyStyle }[];
}

export const diagnosisQuestions: DiagnosisQuestion[] = [
  {
    question: '공부를 시작할 때 어떤가요?',
    options: [
      { text: '시작하는 게 가장 힘들어요', style: 'START_DIFFICULT' },
      { text: '시작은 하는데 금방 딴생각이 나요', style: 'FOCUS_UNSTABLE' },
      { text: '뭘 먼저 해야 할지 몰라서 계획만 세워요', style: 'OVERPLANNING' },
    ],
  },
  {
    question: '공부 집중력이 가장 높은 때는?',
    options: [
      { text: '시험이 임박했을 때', style: 'EXAM_CRAM' },
      { text: '조용한 환경에서 루틴대로 할 때', style: 'STEADY_NEEDS_DIRECTION' },
      { text: '시작만 하면 꽤 오래 가요', style: 'START_DIFFICULT' },
    ],
  },
  {
    question: '공부 계획을 세울 때 어떻게 하나요?',
    options: [
      { text: '계획을 너무 꼼꼼히 세워서 실행을 못해요', style: 'OVERPLANNING' },
      { text: '계획 없이 그냥 시작해요', style: 'FOCUS_UNSTABLE' },
      { text: '큰 틀만 잡고 시작해요', style: 'STEADY_NEEDS_DIRECTION' },
    ],
  },
  {
    question: '공부 중 가장 자주 하는 행동은?',
    options: [
      { text: '핸드폰이나 유튜브 확인', style: 'FOCUS_UNSTABLE' },
      { text: '다음 시험 준비 자료 찾기', style: 'EXAM_CRAM' },
      { text: '다시 계획표 수정하기', style: 'OVERPLANNING' },
    ],
  },
  {
    question: '공부 목표가 달성이 안 됐을 때 느끼는 감정은?',
    options: [
      { text: '내일 더 열심히 해야지', style: 'STEADY_NEEDS_DIRECTION' },
      { text: '시험 전날 몰아치면 돼', style: 'EXAM_CRAM' },
      { text: '시작을 못 한 게 가장 아쉬워요', style: 'START_DIFFICULT' },
    ],
  },
];

export interface StyleInfo {
  label: string;
  description: string;
  tip: string;
}

export const styleInfo: Record<StudyStyle, StyleInfo> = {
  START_DIFFICULT: {
    label: '시작이 어려운 유형',
    description: '공부를 시작하는 것 자체가 가장 큰 허들인 유형이에요. 일단 시작하면 잘 하지만, 그 첫 발을 떼는 게 너무 힘든 분들이에요.',
    tip: '🌟 오늘의 팁: 딱 5분만 시작해보세요. "5분 후엔 쉬어도 돼"라고 스스로 허락해주세요. 시작이 반이에요.',
  },
  FOCUS_UNSTABLE: {
    label: '집중이 자주 끊기는 유형',
    description: '시작은 잘 하지만 집중력이 오래 유지되지 않는 유형이에요. 환경이나 리듬 변화에 민감하게 반응해요.',
    tip: '🌟 오늘의 팁: 25분 공부 + 5분 휴식 포모도로 기법을 써보세요. 짧은 단위가 집중력 유지에 도움돼요.',
  },
  OVERPLANNING: {
    label: '계획은 많은데 실행이 부족한 유형',
    description: '완벽한 계획을 세우고 싶어서 실행이 늦어지는 유형이에요. 계획 자체에 에너지를 쏟다가 지쳐버리는 분들이에요.',
    tip: '🌟 오늘의 팁: 오늘 딱 하나만 정하세요. 완벽한 계획 대신, 지금 당장 할 수 있는 작은 것부터.',
  },
  EXAM_CRAM: {
    label: '시험 직전 몰입형',
    description: '마감이나 시험이 있어야 집중이 되는 유형이에요. 압박감이 있을 때 최고의 퍼포먼스를 발휘해요.',
    tip: '🌟 오늘의 팁: 인위적인 마감을 만들어보세요. "오늘 오후 5시까지 이것만 끝내기"처럼요.',
  },
  STEADY_NEEDS_DIRECTION: {
    label: '꾸준하지만 방향이 필요한 유형',
    description: '꾸준히 공부는 하지만 방향성이 부족한 유형이에요. 노력은 충분한데 결과가 기대에 못 미칠 때가 있어요.',
    tip: '🌟 오늘의 팁: 오늘 공부의 목표를 한 문장으로 써보세요. 방향이 명확하면 같은 시간에 더 많이 성장해요.',
  },
};

export function calculateStudyStyle(answers: number[]): StudyStyle {
  const scores: Record<StudyStyle, number> = {
    START_DIFFICULT: 0,
    FOCUS_UNSTABLE: 0,
    OVERPLANNING: 0,
    EXAM_CRAM: 0,
    STEADY_NEEDS_DIRECTION: 0,
  };

  answers.forEach((answerIndex, questionIndex) => {
    const style = diagnosisQuestions[questionIndex].options[answerIndex].style;
    scores[style]++;
  });

  let maxStyle: StudyStyle = 'STEADY_NEEDS_DIRECTION';
  let maxScore = -1;
  (Object.entries(scores) as [StudyStyle, number][]).forEach(([style, score]) => {
    if (score > maxScore) {
      maxScore = score;
      maxStyle = style;
    }
  });

  return maxStyle;
}
