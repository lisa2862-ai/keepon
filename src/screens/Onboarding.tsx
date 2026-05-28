import Button from '../components/Button';

interface Props {
  onStart: () => void;
}

export default function Onboarding({ onStart }: Props) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-between px-6 py-16 bg-[#FAFAF7]">
      <div />
      <div className="flex flex-col items-center gap-6 text-center">
        <div className="w-24 h-24 bg-primary rounded-3xl flex items-center justify-center shadow-lg shadow-indigo-200">
          <span className="text-4xl">📚</span>
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">스터디루틴</h1>
          <p className="text-gray-500 text-base leading-relaxed max-w-xs">
            나의 공부 흐름을 관리해주는<br />스터디카페 앱
          </p>
        </div>
        <div className="flex gap-2 mt-2">
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all ${i === 0 ? 'w-6 bg-primary' : 'w-1.5 bg-gray-200'}`}
            />
          ))}
        </div>
      </div>
      <div className="w-full space-y-3">
        <Button onClick={onStart}>시작하기</Button>
        <p className="text-center text-xs text-gray-400">
          이용 중에도 언제든지 다시 돌아올 수 있어요
        </p>
      </div>
    </div>
  );
}
