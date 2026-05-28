import type { AppState } from '../types';
import { styleInfo } from '../data/diagnosis';
import { mockUserData } from '../data/mockUser';
import ScreenHeader from '../components/ScreenHeader';
import Button from '../components/Button';
import Card from '../components/Card';

const memberTypeLabel: Record<string, string> = {
  student: '학생',
  adult: '성인',
};

interface Props {
  state: AppState;
  onRediagnose: () => void;
  onReset: () => void;
}

export default function MyPage({ state, onRediagnose, onReset }: Props) {
  const { name, memberType, studyStyle } = state;
  const styleLabel = studyStyle ? styleInfo[studyStyle].label : '미진단';

  const handleReset = () => {
    if (window.confirm('앱을 초기화하면 모든 데이터가 삭제됩니다. 계속할까요?')) {
      onReset();
    }
  };

  return (
    <div className="min-h-screen pb-24">
      <ScreenHeader title="내 정보" />
      <div className="px-5 py-5 space-y-4">
        <Card>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center text-2xl shrink-0">
              👤
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900">{name || '이름 없음'}</p>
              <p className="text-sm text-gray-400">{memberType ? memberTypeLabel[memberType] : '미설정'} 회원</p>
            </div>
          </div>
        </Card>

        <Card>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">이용권 정보</p>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">남은 이용권</span>
              <span className="text-sm font-semibold text-gray-900">{mockUserData.remainingHours}시간</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">만료일</span>
              <span className="text-sm font-semibold text-gray-900">{mockUserData.expirationDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">이번 주 방문</span>
              <span className="text-sm font-semibold text-gray-900">{mockUserData.weekVisits}회</span>
            </div>
          </div>
        </Card>

        <Card>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">공부 스타일</p>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-900">{styleLabel}</p>
              {studyStyle && (
                <p className="text-xs text-gray-400 mt-0.5 leading-relaxed max-w-xs">
                  {styleInfo[studyStyle].description.slice(0, 50)}...
                </p>
              )}
            </div>
          </div>
        </Card>

        <Button variant="secondary" onClick={onRediagnose}>
          공부 스타일 다시 진단하기
        </Button>

        <Button variant="ghost" onClick={handleReset} className="text-red-400">
          앱 초기화
        </Button>
      </div>
    </div>
  );
}
