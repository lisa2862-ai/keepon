import type { StudyStyle } from '../types';
import { styleInfo } from '../data/diagnosis';
import Button from '../components/Button';
import Card from '../components/Card';

const styleEmoji: Record<StudyStyle, string> = {
  START_DIFFICULT: '🚀',
  FOCUS_UNSTABLE: '🌊',
  OVERPLANNING: '📋',
  EXAM_CRAM: '⚡',
  STEADY_NEEDS_DIRECTION: '🧭',
};

interface Props {
  style: StudyStyle;
  onHome: () => void;
}

export default function DiagnosisResult({ style, onHome }: Props) {
  const info = styleInfo[style];
  const emoji = styleEmoji[style];

  return (
    <div className="min-h-screen flex flex-col pt-12">
      <div className="flex-1 px-5 py-8 space-y-6">
        <div className="text-center space-y-4">
          <div className="w-20 h-20 bg-indigo-50 rounded-3xl flex items-center justify-center mx-auto text-4xl">
            {emoji}
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium text-primary">나의 공부 스타일</p>
            <h2 className="text-2xl font-bold text-gray-900">{info.label}</h2>
          </div>
        </div>

        <Card>
          <p className="text-sm text-gray-600 leading-relaxed">{info.description}</p>
        </Card>

        <Card className="bg-indigo-50 border border-indigo-100">
          <p className="text-sm text-indigo-800 leading-relaxed font-medium">{info.tip}</p>
        </Card>

        <p className="text-center text-sm text-gray-400 px-4">
          이 결과는 내정보에서 언제든지 다시 확인하거나 재진단할 수 있어요.
        </p>
      </div>
      <div className="px-5 pb-10">
        <Button onClick={onHome}>홈으로 가기</Button>
      </div>
    </div>
  );
}
