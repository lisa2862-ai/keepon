import { useState } from 'react';
import type { CheckoutAnswers } from '../types';
import ScreenHeader from '../components/ScreenHeader';
import Button from '../components/Button';
import Card from '../components/Card';

const questions = [
  {
    label: 'Q1. 오늘 목표 진행도는?',
    options: ['100% 다 했어요', '70~80% 정도', '절반 정도', '거의 못 했어요'],
  },
  {
    label: 'Q2. 오늘 집중 흐름은?',
    options: ['꾸준히 잘 됐어요', '중간에 끊겼어요', '집중이 어려웠어요'],
  },
  {
    label: 'Q3. 가장 어려웠던 점은?',
    options: ['집중력 유지', '시작하기', '시간 관리', '내용 이해', '특별히 없었어요'],
  },
  {
    label: 'Q4. 내일 계획은?',
    options: ['오늘보다 더 집중', '비슷하게', '조금 쉴 예정'],
  },
];

interface Props {
  onDone: (answers: CheckoutAnswers) => void;
  onBack: () => void;
}

export default function Checkout({ onDone, onBack }: Props) {
  const [q1, setQ1] = useState<number | null>(null);
  const [q2, setQ2] = useState<number | null>(null);
  const [q3, setQ3] = useState<number | null>(null);
  const [q4, setQ4] = useState<number | null>(null);
  const [memo, setMemo] = useState('');

  const isValid = q1 !== null && q2 !== null && q3 !== null && q4 !== null;

  const handleSubmit = () => {
    if (!isValid) return;
    onDone({ q1: q1!, q2: q2!, q3: q3!, q4: q4!, memo });
  };

  const renderQuestion = (
    label: string,
    options: string[],
    value: number | null,
    setter: (v: number) => void
  ) => (
    <Card key={label} className="space-y-3">
      <p className="text-sm font-semibold text-gray-800">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((opt, i) => (
          <button
            key={i}
            onClick={() => setter(i)}
            className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all active:scale-[0.97] ${
              value === i
                ? 'bg-primary text-white border-primary shadow-sm'
                : 'bg-gray-50 text-gray-600 border-gray-100'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </Card>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <ScreenHeader title="퇴실 체크" onBack={onBack} />
      <div className="flex-1 px-5 py-5 space-y-4">
        {renderQuestion(questions[0].label, questions[0].options, q1, setQ1)}
        {renderQuestion(questions[1].label, questions[1].options, q2, setQ2)}
        {renderQuestion(questions[2].label, questions[2].options, q3, setQ3)}
        {renderQuestion(questions[3].label, questions[3].options, q4, setQ4)}

        <Card>
          <p className="text-sm font-semibold text-gray-800 mb-3">메모 (선택)</p>
          <textarea
            value={memo}
            onChange={e => setMemo(e.target.value)}
            placeholder="오늘 공부하면서 느낀 점을 자유롭게 적어보세요."
            rows={3}
            className="w-full text-sm text-gray-700 placeholder-gray-300 resize-none focus:outline-none leading-relaxed"
          />
        </Card>
      </div>
      <div className="px-5 pb-10 pt-2">
        <Button onClick={handleSubmit} disabled={!isValid}>
          퇴실 체크 완료
        </Button>
      </div>
    </div>
  );
}
