import { useState } from 'react';

interface RecordModalProps {
  recordType: 'AWARE' | 'UNAWARE';
  itemTitle: string;
  onSave: (memo?: string) => void;
  onClose: () => void;
}

export const RecordModal = ({ recordType, itemTitle, onSave, onClose }: RecordModalProps) => {
  const [memo, setMemo] = useState('');

  const isAware = recordType === 'AWARE';

  return (
    <div className="fixed inset-0 bg-[#F9F7F2] z-50 flex flex-col">
      <header className="flex items-center justify-between px-4 py-4 border-b border-[#EDE9E1]">
        <button type="button" onClick={onClose} className="text-[#6E6860] p-1">
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <h2 className="text-base font-semibold text-[#3E3A35]">기록 상세</h2>
        <button type="button" className="text-[#6E6860] p-1 opacity-40" disabled>
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z" />
          </svg>
        </button>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center px-6 -mt-16">
        <div
          className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
            isAware ? 'bg-[#EBF4ED]' : 'bg-[#FFF0F0]'
          }`}
        >
          {isAware ? (
            <svg viewBox="0 0 24 24" className="w-8 h-8 text-[#6B705C]" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="w-8 h-8 text-[#A63232]" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )}
        </div>
        <p className="text-lg font-semibold text-[#3E3A35] mb-1">
          {isAware ? '유념으로 기록되었습니다' : '무념으로 기록되었습니다'}
        </p>
        <p className="text-sm text-[#8A847C] mb-8">&ldquo;{itemTitle}&rdquo;</p>

        <div className="w-full max-w-sm">
          <label className="block text-sm font-medium text-[#6E6860] mb-2">
            메모 남기기 (optional)
          </label>
          <textarea
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            placeholder="친구에게 먼저 감사 인사함"
            rows={3}
            className="w-full px-4 py-3 bg-white border border-[#EDE9E1] rounded-2xl text-sm text-[#3E3A35] resize-none focus:outline-none focus:border-[#6B705C] placeholder:text-[#C5C0B8]"
          />
        </div>
      </div>

      <div className="px-4 pb-8">
        <button
          type="button"
          onClick={() => onSave(memo.trim() || undefined)}
          className="w-full max-w-sm mx-auto block bg-[#6B705C] text-white py-3.5 rounded-2xl text-base font-semibold hover:bg-[#5A5F4D] transition-colors"
        >
          저장
        </button>
      </div>
    </div>
  );
};
