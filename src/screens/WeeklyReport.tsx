import ScreenHeader from '../components/ScreenHeader';
import Card from '../components/Card';

const mockReport = {
  visitDays: 4,
  totalHours: '18시간 30분',
  avgHours: '4시간 37분',
  goalChecks: 3,
  flowPoints: [
    '집중도가 전주 대비 15% 향상됐어요.',
    '오전 시간대 이용이 많았어요.',
    '목표 달성률이 60%로 꾸준히 오르고 있어요.',
  ],
  recommendations: [
    '매일 같은 시간에 방문해 루틴을 만들어보세요.',
    '목표를 작게 쪼개 하나씩 달성해나가면 더 효과적이에요.',
    '집중이 잘 되는 오전 시간대를 적극 활용해보세요.',
  ],
  comment: '이번 주도 정말 수고하셨어요. 꾸준함이 실력이 되는 중이에요! 💪',
};

export default function WeeklyReport() {
  return (
    <div className="min-h-screen pb-24">
      <ScreenHeader title="주간 리포트" />
      <div className="px-5 py-5 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: '방문 일수', value: `${mockReport.visitDays}일`, icon: '📅' },
            { label: '총 이용시간', value: mockReport.totalHours, icon: '⏱️' },
            { label: '평균 이용시간', value: mockReport.avgHours, icon: '📊' },
            { label: '목표 체크', value: `${mockReport.goalChecks}회`, icon: '✅' },
          ].map(({ label, value, icon }) => (
            <Card key={label} className="text-center">
              <p className="text-2xl mb-1">{icon}</p>
              <p className="text-xl font-bold text-gray-900">{value}</p>
              <p className="text-xs text-gray-400 mt-1">{label}</p>
            </Card>
          ))}
        </div>

        <Card>
          <p className="text-sm font-semibold text-gray-800 mb-3">이번 주 흐름</p>
          <div className="space-y-2">
            {mockReport.flowPoints.map((point, i) => (
              <div key={i} className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                <p className="text-sm text-gray-600 leading-relaxed">{point}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <p className="text-sm font-semibold text-gray-800 mb-3">다음 주 추천</p>
          <div className="space-y-2">
            {mockReport.recommendations.map((rec, i) => (
              <div key={i} className="flex items-start gap-2 bg-indigo-50 rounded-xl px-3 py-2">
                <span className="text-primary font-bold text-xs mt-0.5">{i + 1}</span>
                <p className="text-sm text-indigo-800 leading-relaxed">{rec}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-primary to-indigo-400">
          <p className="text-sm text-white font-medium text-center leading-relaxed">
            {mockReport.comment}
          </p>
        </Card>
      </div>
    </div>
  );
}
