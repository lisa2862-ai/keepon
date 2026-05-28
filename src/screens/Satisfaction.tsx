import ScreenHeader from '../components/ScreenHeader';

interface Props {
  onSatisfied: () => void;
  onUnsatisfied: () => void;
}

export default function Satisfaction({ onSatisfied, onUnsatisfied }: Props) {
  return (
    <div className="min-h-screen flex flex-col">
      <ScreenHeader title="이용 만족도" />
      <div className="flex-1 flex flex-col items-center justify-center px-5 gap-8">
        <div className="text-center space-y-3">
          <div className="w-16 h-16 bg-indigo-50 rounded-3xl flex items-center justify-center mx-auto text-3xl">
            💬
          </div>
          <h2 className="text-xl font-bold text-gray-900">오늘 이용은 괜찮으셨나요?</h2>
          <p className="text-sm text-gray-500">솔직한 의견이 더 나은 스터디카페를 만들어요.</p>
        </div>

        <div className="w-full space-y-3">
          <button
            onClick={onSatisfied}
            className="w-full h-16 bg-primary text-white rounded-2xl font-bold text-base active:scale-[0.98] transition-all shadow-sm shadow-indigo-200 flex items-center justify-center gap-3"
          >
            <span className="text-2xl">😊</span>
            <span>만족했어요</span>
          </button>
          <button
            onClick={onUnsatisfied}
            className="w-full h-16 bg-white text-gray-700 rounded-2xl font-bold text-base active:scale-[0.98] transition-all border border-gray-200 flex items-center justify-center gap-3"
          >
            <span className="text-2xl">😟</span>
            <span>불편했어요</span>
          </button>
        </div>
      </div>
    </div>
  );
}
