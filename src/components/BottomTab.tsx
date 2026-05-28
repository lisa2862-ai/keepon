import { Home, Target, BarChart2, AlertCircle, User } from 'lucide-react';
import type { Screen } from '../types';

interface TabItem {
  screen: Screen;
  label: string;
  icon: typeof Home;
}

const tabs: TabItem[] = [
  { screen: 'home', label: '홈', icon: Home },
  { screen: 'todayGoal', label: '목표', icon: Target },
  { screen: 'weeklyReport', label: '리포트', icon: BarChart2 },
  { screen: 'complaint', label: '불편신고', icon: AlertCircle },
  { screen: 'myPage', label: '내정보', icon: User },
];

interface BottomTabProps {
  current: Screen;
  onNavigate: (screen: Screen) => void;
}

export default function BottomTab({ current, onNavigate }: BottomTabProps) {
  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t border-gray-100 flex z-20 shadow-lg">
      {tabs.map(({ screen, label, icon: Icon }) => {
        const active = current === screen;
        return (
          <button
            key={screen}
            onClick={() => onNavigate(screen)}
            className="flex-1 flex flex-col items-center justify-center py-3 gap-1 transition-colors active:bg-gray-50"
          >
            <Icon
              size={22}
              className={active ? 'text-primary' : 'text-gray-400'}
              strokeWidth={active ? 2.5 : 1.8}
            />
            <span className={`text-[11px] font-medium ${active ? 'text-primary' : 'text-gray-400'}`}>
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
