import { useState } from 'react';
import type { Complaint } from '../types';
import ScreenHeader from '../components/ScreenHeader';
import Button from '../components/Button';
import Card from '../components/Card';

const categories = ['소음', '청결', '온도', '좌석', '기기 문제', '기타'];

interface Props {
  onSubmit: (complaint: Complaint) => void;
}

export default function ComplaintScreen({ onSubmit }: Props) {
  const [category, setCategory] = useState<string | null>(null);
  const [text, setText] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const isValid = category !== null && text.trim().length > 0;

  const handleSubmit = () => {
    if (!isValid) return;
    const complaint: Complaint = {
      id: Date.now().toString(),
      category: category!,
      text,
      date: new Date().toLocaleDateString('ko-KR'),
    };
    onSubmit(complaint);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col">
        <ScreenHeader title="불편 신고" />
        <div className="flex-1 flex flex-col items-center justify-center px-5 gap-6 text-center">
          <div className="w-20 h-20 bg-green-50 rounded-3xl flex items-center justify-center text-4xl">
            ✅
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-gray-900">접수되었습니다</h2>
            <p className="text-sm text-gray-500 leading-relaxed">
              확인 후 빠르게 개선하겠습니다.<br />
              소중한 의견 감사합니다.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl px-5 py-4 text-sm text-gray-600 w-full">
            <div className="flex justify-between">
              <span className="text-gray-400">분류</span>
              <span className="font-medium">{category}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <ScreenHeader title="불편 신고" />
      <div className="flex-1 px-5 py-6 space-y-5 pb-32">
        <Card>
          <p className="text-sm font-semibold text-gray-800 mb-3">불편 사항 분류</p>
          <div className="grid grid-cols-3 gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`h-12 rounded-xl text-sm font-semibold border transition-all active:scale-[0.97] ${
                  category === cat
                    ? 'bg-primary text-white border-primary shadow-sm'
                    : 'bg-gray-50 text-gray-600 border-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Card>

        <Card>
          <p className="text-sm font-semibold text-gray-800 mb-3">내용</p>
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="어떤 점이 불편하셨나요?"
            rows={5}
            className="w-full text-sm text-gray-700 placeholder-gray-300 resize-none focus:outline-none leading-relaxed"
          />
        </Card>
      </div>
      <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-5 pb-3 bg-[#FAFAF7] pt-2">
        <Button onClick={handleSubmit} disabled={!isValid}>
          불편 사항 보내기
        </Button>
      </div>
    </div>
  );
}
