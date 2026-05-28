import { Check } from 'lucide-react';
import ScreenHeader from '../components/ScreenHeader';
import Card from '../components/Card';
import { mockChallenge } from '../data/mockUser';

interface Props {
  onBack: () => void;
}

export default function Challenge({ onBack }: Props) {
  const {
    title, emoji, description, period, progress, total,
    weeklyReward, weeklyRewardSub,
    monthlyReward, monthlyRewardSub, monthLabel, monthWeeks,
    rule, history, pastChallenges,
  } = mockChallenge;
  const percent = Math.round((progress / total) * 100);
  const remaining = Math.max(total - progress, 0);
  const monthlyDone = monthWeeks.filter(w => w.done).length;
  const monthlyTotal = monthWeeks.length;

  return (
    <div className="min-h-screen pb-24 bg-[#FAFAF7]">
      <ScreenHeader title="진행 중 챌린지" onBack={onBack} />

      <div className="px-5 py-5 space-y-4">
        <Card>
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center shrink-0">
              <span className="text-2xl">{emoji}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-primary font-semibold">이번 주 챌린지</p>
              <p className="text-base font-bold text-gray-900 mt-0.5">{title}</p>
              <p className="text-xs text-gray-500 mt-1">{period}</p>
            </div>
          </div>

          <p className="text-sm text-gray-600 mt-4 leading-relaxed">{description}</p>

          <div className="mt-5">
            <div className="flex items-baseline justify-between mb-2">
              <p className="text-sm font-semibold text-gray-800">진행률</p>
              <p className="text-sm font-bold text-primary">
                {progress}<span className="text-xs text-gray-400">/{total}</span>
              </p>
            </div>
            <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-700"
                style={{ width: `${percent}%` }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-2">
              {remaining > 0 ? `${remaining}회 더 출석하면 챌린지 완료!` : '챌린지 완료! 🎉'}
            </p>
          </div>
        </Card>

        <Card>
          <p className="text-sm font-semibold text-gray-800 mb-3">이번 주 출석 현황</p>
          <div className="flex gap-2">
            {history.map((day, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                <p className={`text-xs font-medium ${day.isToday ? 'text-primary' : 'text-gray-400'}`}>
                  {day.weekday}
                </p>
                <div
                  className={`w-full aspect-square rounded-xl flex items-center justify-center text-xs font-semibold transition-colors ${
                    day.done
                      ? 'bg-primary text-white'
                      : day.isToday
                      ? 'bg-indigo-50 text-primary border-2 border-primary border-dashed'
                      : 'bg-gray-50 text-gray-300'
                  }`}
                >
                  {day.done ? <Check size={16} strokeWidth={3} /> : day.date.split('.')[1]}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <p className="text-sm font-semibold text-gray-800 mb-3">완료 보상</p>
          <div className="flex items-start gap-3 bg-amber-50/60 rounded-2xl p-3">
            <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
              <span className="text-lg">🏅</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-amber-600 font-semibold">주간 보상</p>
              <p className="text-sm font-semibold text-gray-800 mt-0.5">{weeklyReward}</p>
              <p className="text-xs text-gray-500 mt-1">{weeklyRewardSub}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 bg-indigo-50/60 rounded-2xl p-3 mt-2">
            <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
              <span className="text-lg">🎁</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-primary font-semibold">월간 보상</p>
              <p className="text-sm font-semibold text-gray-800 mt-0.5">{monthlyReward}</p>
              <p className="text-xs text-gray-500 mt-1">{monthlyRewardSub}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold text-gray-800">{monthLabel} 월간 진행</p>
            <span className="text-xs text-primary font-semibold">
              {monthlyDone}/{monthlyTotal} 뱃지
            </span>
          </div>
          <div className="flex gap-2">
            {monthWeeks.map((w, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                <div
                  className={`w-full aspect-square rounded-2xl flex items-center justify-center text-xl transition-colors ${
                    w.done
                      ? 'bg-amber-50 border border-amber-200'
                      : w.isCurrent
                      ? 'bg-indigo-50 border-2 border-primary border-dashed'
                      : 'bg-gray-50 border border-gray-100'
                  }`}
                >
                  <span className={w.done ? '' : 'grayscale opacity-30'}>🏅</span>
                </div>
                <p
                  className={`text-xs font-medium ${
                    w.isCurrent ? 'text-primary' : w.done ? 'text-gray-700' : 'text-gray-400'
                  }`}
                >
                  {w.label}
                </p>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-3 leading-relaxed">
            {monthlyDone === monthlyTotal
              ? '🎉 이번 달 모든 주간 챌린지를 달성했어요! 2시간 이용권이 지급됩니다.'
              : `이번 달 ${monthlyTotal - monthlyDone}개 주간 뱃지를 더 모으면 2시간 이용권이 지급돼요.`}
          </p>
        </Card>

        <Card>
          <p className="text-sm font-semibold text-gray-800 mb-3">참여 규칙</p>
          <ul className="space-y-2">
            {rule.map((r, i) => (
              <li key={i} className="flex gap-2 text-sm text-gray-600 leading-relaxed">
                <span className="text-primary font-bold">·</span>
                <span className="flex-1">{r}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <p className="text-sm font-semibold text-gray-800 mb-3">지난 챌린지</p>
          <div className="space-y-2">
            {pastChallenges.map((c, i) => (
              <div key={i} className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3">
                <div className="min-w-0 flex-1 pr-2">
                  <p className="text-sm text-gray-800 truncate">{c.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{c.reward}</p>
                </div>
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full shrink-0 ${
                    c.result === '완료' ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  {c.result}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
