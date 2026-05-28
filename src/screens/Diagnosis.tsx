import { useState } from 'react';
import type { StudyStyle } from '../types';
import { diagnosisQuestions, calculateStudyStyle } from '../data/diagnosis';
import ScreenHeader from '../components/ScreenHeader';
import Button from '../components/Button';
import Card from '../components/Card';

interface Props {
  onDone: (style: StudyStyle) => void;
}

export default function Diagnosis({ onDone }: Props) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);

  const q = diagnosisQuestions[current];
  const total = diagnosisQuestions.length;
  const progress = ((current) / total) * 100;

  const handleNext = () => {
    if (selected === null) return;
    const newAnswers = [...answers, selected];
    if (current + 1 >= total) {
      const style = calculateStudyStyle(newAnswers);
      onDone(style);
    } else {
      setAnswers(newAnswers);
      setCurrent(c => c + 1);
      setSelected(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <ScreenHeader title="공부 스타일 진단" />
      <div className="flex-1 px-5 py-6 space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-400">
            <span>진행 중</span>
            <span className="font-semibold text-primary">{current + 1} / {total}</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${progress + (1 / total) * 100}%` }}
            />
          </div>
        </div>

        <Card className="space-y-5">
          <p className="text-base font-semibold text-gray-900 leading-snug">
            Q{current + 1}. {q.question}
          </p>
          <div className="space-y-3">
            {q.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => setSelected(i)}
                className={`w-full text-left px-4 py-4 rounded-2xl text-sm font-medium border transition-all active:scale-[0.99] ${
                  selected === i
                    ? 'bg-primary text-white border-primary shadow-sm'
                    : 'bg-gray-50 text-gray-700 border-gray-100 hover:border-gray-200'
                }`}
              >
                {opt.text}
              </button>
            ))}
          </div>
        </Card>
      </div>
      <div className="px-5 pb-10 pt-2">
        <Button onClick={handleNext} disabled={selected === null}>
          {current + 1 >= total ? '진단 완료' : '다음 질문'}
        </Button>
      </div>
    </div>
  );
}
