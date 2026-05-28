import { useState } from 'react';
import type { MemberType } from '../types';
import ScreenHeader from '../components/ScreenHeader';
import Button from '../components/Button';
import Card from '../components/Card';

interface Props {
  onNext: (name: string, memberType: MemberType) => void;
}

export default function MemberSetup({ onNext }: Props) {
  const [name, setName] = useState('');
  const [memberType, setMemberType] = useState<MemberType | null>(null);
  const isValid = name.trim().length > 0 && memberType !== null;

  return (
    <div className="min-h-screen flex flex-col">
      <ScreenHeader title="회원 정보" />
      <div className="flex-1 px-5 py-6 space-y-5">
        <Card>
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-gray-700">이름</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="이름을 입력해주세요"
              className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
            />
          </div>
        </Card>

        <Card>
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-gray-700">회원 유형</label>
            <div className="grid grid-cols-2 gap-3">
              {(['student', 'adult'] as MemberType[]).map(type => (
                <button
                  key={type}
                  onClick={() => setMemberType(type)}
                  className={`h-14 rounded-2xl font-semibold text-sm transition-all active:scale-[0.98] ${
                    memberType === type
                      ? 'bg-primary text-white shadow-sm'
                      : 'bg-gray-50 text-gray-600 border border-gray-200'
                  }`}
                >
                  {type === 'student' ? '🎓 학생' : '💼 성인'}
                </button>
              ))}
            </div>
          </div>
        </Card>

        <div className="text-center text-sm text-gray-400 px-2 leading-relaxed">
          입력하신 정보는 스터디루틴 서비스 개선을 위해<br />활용됩니다.
        </div>
      </div>
      <div className="px-5 pb-10 pt-2">
        <Button onClick={() => memberType && onNext(name, memberType)} disabled={!isValid}>
          다음
        </Button>
      </div>
    </div>
  );
}
