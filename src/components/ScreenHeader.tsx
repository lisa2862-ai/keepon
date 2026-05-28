import { ChevronLeft } from 'lucide-react';

interface ScreenHeaderProps {
  title: string;
  onBack?: () => void;
}

export default function ScreenHeader({ title, onBack }: ScreenHeaderProps) {
  return (
    <div className="pt-12 pb-4 px-5 flex items-center bg-[#FAFAF7] sticky top-0 z-10 border-b border-gray-100">
      {onBack && (
        <button
          onClick={onBack}
          className="mr-3 p-1 -ml-1 rounded-full active:bg-gray-100 transition-colors"
        >
          <ChevronLeft size={24} className="text-gray-700" />
        </button>
      )}
      <h1 className="text-lg font-semibold text-gray-900">{title}</h1>
    </div>
  );
}
