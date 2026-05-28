import type { ReactNode } from 'react';

export default function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-200 flex items-start justify-center">
      <div className="w-full max-w-[430px] min-h-screen bg-[#FAFAF7] relative overflow-hidden shadow-2xl">
        {children}
      </div>
    </div>
  );
}
