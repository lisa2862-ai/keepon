import ScreenHeader from '../components/ScreenHeader';
import Button from '../components/Button';
import Card from '../components/Card';

interface Props {
  onHome: () => void;
}

export default function ReviewRequest({ onHome }: Props) {
  const handleReview = () => {
    alert('리뷰 페이지로 이동합니다. (데모)');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <ScreenHeader title="리뷰 요청" />
      <div className="flex-1 flex flex-col px-5 py-8 gap-6">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-yellow-50 rounded-3xl flex items-center justify-center mx-auto text-3xl">
            ⭐
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-gray-900">감사합니다!</h2>
            <p className="text-sm text-gray-500 leading-relaxed">
              만족하셨다니 다행이에요.<br />
              짧은 리뷰는 스터디카페 운영에 큰 힘이 됩니다.
            </p>
          </div>
        </div>

        <Card className="bg-yellow-50 border border-yellow-100">
          <p className="text-sm text-yellow-800 text-center leading-relaxed">
            "리뷰 하나가 다른 회원들에게<br />큰 도움이 됩니다" 💛
          </p>
        </Card>

        <div className="space-y-3">
          <Button onClick={handleReview}>
            리뷰 남기러 가기
          </Button>
          <Button variant="ghost" onClick={onHome}>
            다음에 할게요
          </Button>
        </div>
      </div>
    </div>
  );
}
