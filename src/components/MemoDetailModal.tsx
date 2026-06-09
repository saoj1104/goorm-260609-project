import type { EventRecord } from '../types/maum';
import { formatTime } from '../utils/date';

interface MemoDetailModalProps {
  record: EventRecord;
  itemTitle: string;
  onClose: () => void;
}

export const MemoDetailModal = ({ record, itemTitle, onClose }: MemoDetailModalProps) => {
  const isAware = record.result === 'AWARE';

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-end sm:items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-sm rounded-2xl p-5 shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-base font-bold text-[#3E3A35]">기록 상세</h3>
          <button type="button" onClick={onClose} className="text-[#8A847C] p-1">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                isAware ? 'bg-[#EBF4ED] text-[#6B705C]' : 'bg-[#FFF0F0] text-[#A63232]'
              }`}
            >
              {isAware ? '유념' : '무념'}
            </span>
            <span className="text-xs text-[#8A847C]">{formatTime(record.createdAt)}</span>
          </div>

          <div>
            <p className="text-xs text-[#8A847C] mb-1">조목</p>
            <p className="text-sm font-medium text-[#3E3A35]">&ldquo;{itemTitle}&rdquo;</p>
          </div>

          <div>
            <p className="text-xs text-[#8A847C] mb-1">메모</p>
            {record.memo ? (
              <p className="text-sm text-[#3E3A35] bg-[#F9F7F2] rounded-xl p-3 leading-relaxed">
                {record.memo}
              </p>
            ) : (
              <p className="text-sm text-[#B0ACA4] bg-[#F9F7F2] rounded-xl p-3">메모 없음</p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full mt-5 bg-[#6B705C] text-white py-3 rounded-xl text-sm font-semibold hover:bg-[#5A5F4D] transition-colors"
        >
          닫기
        </button>
      </div>
    </div>
  );
};
