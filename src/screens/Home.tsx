import type { AppState } from '../types';
import { styleInfo } from '../data/diagnosis';
import { mockUserData } from '../data/mockUser';
import Card from '../components/Card';

interface Props {
  state: AppState;
  onGoToGoal: () => void;
  onCheckout: () => void;
  onComplaint: () => void;
  onChallenge: () => void;
}

export default function Home({ state, onGoToGoal, onCheckout, onComplaint, onChallenge }: Props) {
  const { name, studyStyle, todayGoal } = state;
  const style = studyStyle ? styleInfo[studyStyle] : null;
  const { weekVisits, remainingHours, expirationDate, challengeProgress, challengeTotal, challengeLabel } = mockUserData;

  return (
    <div className="min-h-screen pb-24">
      <div className="pt-14 pb-5 px-5 bg-white border-b border-gray-100">
        <p className="text-gray-500 text-sm">오늘도 화이팅이에요 ✨</p>
        <h2 className="text-xl font-bold text-gray-900 mt-1">안녕하세요, {name || '회원'}님</h2>
        <div className="flex gap-3 mt-4">
          <div className="flex-1 bg-indigo-50 rounded-2xl px-4 py-3">
            <p className="text-xs text-indigo-500 font-medium">이번 주 방문</p>
            <p className="text-xl font-bold text-primary mt-0.5">{weekVisits}회</p>
          </div>
          <div className="flex-1 bg-indigo-50 rounded-2xl px-4 py-3">
            <p className="text-xs text-indigo-500 font-medium">남은 이용권</p>
            <p className="text-xl font-bold text-primary mt-0.5">{remainingHours}시간</p>
          </div>
          <div className="flex-1 bg-gray-50 rounded-2xl px-4 py-3">
            <p className="text-xs text-gray-500 font-medium">만료일</p>
            <p className="text-sm font-bold text-gray-700 mt-0.5">{expirationDate}</p>
          </div>
        </div>
      </div>

      <div className="px-5 py-5 space-y-4">
        {style && (
          <Card>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-indigo-50 rounded-2xl flex items-center justify-center shrink-0">
                <span className="text-lg">🧠</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-primary font-semibold">이번 주 공부 방향</p>
                <p className="text-sm font-semibold text-gray-800 mt-0.5">{style.label}</p>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">{style.tip}</p>
              </div>
            </div>
          </Card>
        )}

        <Card>
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold text-gray-800">오늘 목표</p>
            <button
              onClick={onGoToGoal}
              className="text-xs text-primary font-medium px-3 py-1 bg-indigo-50 rounded-full active:bg-indigo-100"
            >
              {todayGoal ? '수정' : '입력하기'}
            </button>
          </div>
          {todayGoal ? (
            <p className="text-sm text-gray-700 leading-relaxed bg-gray-50 rounded-xl px-4 py-3">{todayGoal}</p>
          ) : (
            <p className="text-sm text-gray-400">아직 목표를 입력하지 않았어요.</p>
          )}
        </Card>

        <button
          onClick={onChallenge}
          className="w-full text-left active:scale-[0.99] transition-transform"
        >
          <Card>
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-semibold text-gray-800">진행 중 챌린지</p>
              <span className="text-xs text-primary font-semibold">
                {challengeProgress}/{challengeTotal} ›
              </span>
            </div>
            <p className="text-xs text-gray-500 mb-3">{challengeLabel}</p>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-700"
                style={{ width: `${(challengeProgress / challengeTotal) * 100}%` }}
              />
            </div>
            <div className="flex gap-1 mt-2">
              {Array.from({ length: challengeTotal }).map((_, i) => (
                <div
                  key={i}
                  className={`flex-1 h-6 rounded-lg flex items-center justify-center text-xs font-bold ${
                    i < challengeProgress ? 'bg-primary text-white' : 'bg-gray-100 text-gray-300'
                  }`}
                >
                  {i + 1}
                </div>
              ))}
            </div>
          </Card>
        </button>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onCheckout}
            className="bg-primary text-white h-14 rounded-2xl font-semibold text-sm active:scale-[0.98] transition-all shadow-sm shadow-indigo-200 flex flex-col items-center justify-center gap-0.5"
          >
            <span className="text-lg leading-none">🚪</span>
            <span>퇴실 체크하기</span>
          </button>
          <button
            onClick={onComplaint}
            className="bg-white text-gray-700 h-14 rounded-2xl font-semibold text-sm active:scale-[0.98] transition-all border border-gray-200 flex flex-col items-center justify-center gap-0.5"
          >
            <span className="text-lg leading-none">📢</span>
            <span>불편 신고하기</span>
          </button>
        </div>
      </div>
    </div>
  );
}
