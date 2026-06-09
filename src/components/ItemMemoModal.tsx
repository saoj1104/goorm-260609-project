import type { EventRecord, StudyItem } from '../types/maum';
import { RecordMemoList } from './RecordMemoList';

interface ItemMemoModalProps {
  itemTitle: string;
  records: EventRecord[];
  items: StudyItem[];
  onClose: () => void;
}

export const ItemMemoModal = ({ itemTitle, records, items, onClose }: ItemMemoModalProps) => (
  <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-end sm:items-center justify-center z-50 p-4">
    <div className="bg-[#F9F7F2] w-full max-w-sm rounded-2xl shadow-xl max-h-[80vh] flex flex-col">
      <div className="flex justify-between items-center p-5 border-b border-[#EDE9E1]">
        <div>
          <h3 className="text-base font-bold text-[#3E3A35]">오늘의 기록</h3>
          <p className="text-xs text-[#8A847C] mt-0.5">&ldquo;{itemTitle}&rdquo;</p>
        </div>
        <button type="button" onClick={onClose} className="text-[#8A847C] p-1">
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="overflow-y-auto p-5 flex-1">
        <RecordMemoList
          records={records}
          items={items}
          emptyMessage="오늘 기록이 없습니다"
        />
      </div>
    </div>
  </div>
);
