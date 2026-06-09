import { useMemo, useState } from 'react';
import { useMaumStore } from '../store/useMaumStore';
import { ItemCard } from '../components/ItemCard';
import { RecordMemoList } from '../components/RecordMemoList';
import { addDays, formatDisplayDate, toDateStr } from '../utils/date';

type FilterType = 'all' | 'AWARE' | 'UNAWARE' | 'memo';

export const Diary = () => {
  const { items, getDailySummary, getItemCountsForDate, getRecordsForDate } = useMaumStore();
  const [selectedDate, setSelectedDate] = useState(toDateStr(new Date()));
  const [filter, setFilter] = useState<FilterType>('all');

  const summary = getDailySummary(selectedDate);
  const total = summary.awareCount + summary.unawareCount;
  const isToday = selectedDate === toDateStr(new Date());
  const allRecords = getRecordsForDate(selectedDate);

  const filteredRecords = useMemo(() => {
    switch (filter) {
      case 'AWARE':
        return allRecords.filter((r) => r.result === 'AWARE');
      case 'UNAWARE':
        return allRecords.filter((r) => r.result === 'UNAWARE');
      case 'memo':
        return allRecords.filter((r) => r.memo);
      default:
        return allRecords;
    }
  }, [allRecords, filter]);

  const memoCount = allRecords.filter((r) => r.memo).length;

  const filters: { id: FilterType; label: string }[] = [
    { id: 'all', label: `전체 ${allRecords.length}` },
    { id: 'AWARE', label: `유념 ${summary.awareCount}` },
    { id: 'UNAWARE', label: `무념 ${summary.unawareCount}` },
    { id: 'memo', label: `메모 ${memoCount}` },
  ];

  return (
    <div className="min-h-screen bg-[#F9F7F2] pb-24">
      <header className="max-w-md mx-auto pt-10 px-5">
        <h1 className="text-2xl font-bold text-[#3E3A35]">일기</h1>
      </header>

      <main className="max-w-md mx-auto mt-6 px-5 space-y-5">
        <section className="bg-white rounded-2xl border border-[#EDE9E1] p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-[#6E6860] mb-4">오늘 결과</h2>

          <div className="flex items-center justify-center gap-4 mb-5">
            <button
              type="button"
              onClick={() => setSelectedDate(addDays(selectedDate, -1))}
              className="text-[#8A847C] hover:text-[#3E3A35] p-1"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <span className="text-base font-semibold text-[#3E3A35] min-w-[120px] text-center">
              {isToday ? '오늘' : ''} {formatDisplayDate(selectedDate)}
            </span>
            <button
              type="button"
              onClick={() => setSelectedDate(addDays(selectedDate, 1))}
              disabled={selectedDate >= toDateStr(new Date())}
              className="text-[#8A847C] hover:text-[#3E3A35] p-1 disabled:opacity-30"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-[#F4F9F5] rounded-xl p-4 text-center">
              <span className="block text-xs text-[#52795D] mb-1">유념</span>
              <span className="text-2xl font-bold text-[#6B705C]">{summary.awareCount}</span>
            </div>
            <div className="bg-[#FFF5F5] rounded-xl p-4 text-center">
              <span className="block text-xs text-[#C94A4A] mb-1">무념</span>
              <span className="text-2xl font-bold text-[#A63232]">{summary.unawareCount}</span>
            </div>
          </div>

          <div className="bg-[#F9F7F2] rounded-xl p-4 text-center">
            <span className="block text-xs text-[#8A847C] mb-1">유념률</span>
            <span className="text-xl font-bold text-[#3E3A35]">
              {summary.awarenessRate}%
              {total > 0 && (
                <span className="text-sm font-normal text-[#8A847C] ml-1">
                  ({summary.awareCount} / {total})
                </span>
              )}
            </span>
          </div>
        </section>

        <section>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-sm font-semibold text-[#6E6860]">기록 & 메모</h2>
          </div>

          <div className="flex gap-1.5 mb-3 overflow-x-auto pb-1">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`shrink-0 text-xs font-medium px-3 py-1.5 rounded-full transition-colors ${
                  filter === f.id
                    ? 'bg-[#6B705C] text-white'
                    : 'bg-white text-[#6E6860] border border-[#EDE9E1]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <RecordMemoList
            records={filteredRecords}
            items={items}
            emptyMessage={
              filter === 'memo'
                ? '메모가 있는 기록이 없습니다'
                : '이 날의 기록이 없습니다'
            }
          />
        </section>

        <section>
          <h2 className="text-sm font-semibold text-[#6E6860] mb-3">조목별</h2>
          {items.length === 0 ? (
            <p className="text-sm text-[#8A847C] text-center py-6">등록된 조목이 없습니다</p>
          ) : (
            <div className="space-y-2">
              {items.map((item) => {
                const counts = getItemCountsForDate(item.id, selectedDate);
                return (
                  <ItemCard
                    key={item.id}
                    title={item.title}
                    awareCount={counts.aware}
                    unawareCount={counts.unaware}
                    onAware={() => {}}
                    onUnaware={() => {}}
                    compact
                  />
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};
