import { useState } from 'react';
import type { EventRecord, StudyItem } from '../types/maum';
import { formatTime } from '../utils/date';
import { MemoDetailModal } from './MemoDetailModal';

interface RecordMemoListProps {
  records: EventRecord[];
  items: StudyItem[];
  emptyMessage?: string;
}

export const RecordMemoList = ({ records, items, emptyMessage = '이 날의 기록이 없습니다' }: RecordMemoListProps) => {
  const [selectedRecord, setSelectedRecord] = useState<EventRecord | null>(null);

  const getItemTitle = (itemId: string) =>
    items.find((i) => i.id === itemId)?.title ?? '삭제된 조목';

  if (records.length === 0) {
    return (
      <p className="text-sm text-[#8A847C] text-center py-6">{emptyMessage}</p>
    );
  }

  const selectedItemTitle = selectedRecord
    ? getItemTitle(selectedRecord.itemId)
    : '';

  return (
    <>
      <div className="space-y-2">
        {records.map((record) => {
          const isAware = record.result === 'AWARE';
          const itemTitle = getItemTitle(record.itemId);

          return (
            <button
              key={record.id}
              type="button"
              onClick={() => setSelectedRecord(record)}
              className="w-full text-left bg-white rounded-2xl border border-[#EDE9E1] p-4 shadow-sm hover:border-[#6B705C]/30 transition-colors"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      isAware ? 'bg-[#EBF4ED] text-[#6B705C]' : 'bg-[#FFF0F0] text-[#A63232]'
                    }`}
                  >
                    {isAware ? '유념' : '무념'}
                  </span>
                  <span className="text-sm font-medium text-[#3E3A35] truncate">
                    &ldquo;{itemTitle}&rdquo;
                  </span>
                </div>
                <span className="text-[10px] text-[#B0ACA4] shrink-0">
                  {formatTime(record.createdAt)}
                </span>
              </div>

              {record.memo ? (
                <p className="text-sm text-[#6E6860] line-clamp-2 leading-relaxed">
                  {record.memo}
                </p>
              ) : (
                <p className="text-xs text-[#C5C0B8]">메모 없음 · 탭하여 상세 보기</p>
              )}
            </button>
          );
        })}
      </div>

      {selectedRecord && (
        <MemoDetailModal
          record={selectedRecord}
          itemTitle={selectedItemTitle}
          onClose={() => setSelectedRecord(null)}
        />
      )}
    </>
  );
};
