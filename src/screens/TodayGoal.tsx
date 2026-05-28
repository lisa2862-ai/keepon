import { useState } from 'react';
import ScreenHeader from '../components/ScreenHeader';
import Button from '../components/Button';
import Card from '../components/Card';

const MAX = 100;

interface Props {
  initialGoal: string;
  onSave: (goal: string) => void;
  onBack: () => void;
}

export default function TodayGoal({ initialGoal, onSave, onBack }: Props) {
  const [goal, setGoal] = useState(initialGoal);
  const remaining = MAX - goal.length;
  const isValid = goal.trim().length > 0;

  return (
    <div className="min-h-screen flex flex-col">
      <ScreenHeader title="오늘 목표" onBack={onBack} />
      <div className="flex-1 px-5 py-6 space-y-4">
        <p className="text-sm text-gray-500">오늘 꼭 달성하고 싶은 공부 목표를 적어보세요.</p>
        <Card>
          <textarea
            value={goal}
            onChange={e => setGoal(e.target.value.slice(0, MAX))}
            placeholder="오늘 꼭 끝내고 싶은 공부를 적어보세요."
            rows={5}
            className="w-full text-sm text-gray-800 placeholder-gray-300 resize-none focus:outline-none leading-relaxed"
          />
          <div className="flex justify-end mt-2">
            <span className={`text-xs font-medium ${remaining < 10 ? 'text-red-400' : 'text-gray-300'}`}>
              {remaining}자 남음
            </span>
          </div>
        </Card>

        {goal.length > 0 && (
          <div className="bg-indigo-50 rounded-2xl px-4 py-3">
            <p className="text-xs text-indigo-600 font-medium">💡 목표를 구체적으로 쓸수록 실행력이 올라가요!</p>
          </div>
        )}
      </div>
      <div className="px-5 pb-10 pt-2">
        <Button onClick={() => onSave(goal)} disabled={!isValid}>
          저장하기
        </Button>
      </div>
    </div>
  );
}
