import { useState } from 'react';
import { useMaumStore } from '../store/useMaumStore';
import { ItemCard } from '../components/ItemCard';
import { RecordModal } from '../components/RecordModal';
import { AddItemModal } from '../components/AddItemModal';
import { ItemMemoModal } from '../components/ItemMemoModal';
import { toDateStr } from '../utils/date';

export const Home = () => {
  const { items, addItem, addRecord, deleteItem, getItemCountsForDate, getRecordsForItemOnDate } = useMaumStore();
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [recordType, setRecordType] = useState<'AWARE' | 'UNAWARE' | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [memoViewItemId, setMemoViewItemId] = useState<string | null>(null);

  const todayStr = toDateStr(new Date());
  const selectedItem = items.find((i) => i.id === selectedItemId);
  const memoViewItem = items.find((i) => i.id === memoViewItemId);

  const openRecord = (itemId: string, type: 'AWARE' | 'UNAWARE') => {
    setSelectedItemId(itemId);
    setRecordType(type);
  };

  const handleSaveRecord = (memo?: string) => {
    if (!selectedItemId || !recordType) return;
    addRecord(selectedItemId, recordType, memo);
    setSelectedItemId(null);
    setRecordType(null);
  };

  const handleDelete = (id: string, title: string) => {
    if (window.confirm(`"${title}" 조목을 삭제할까요?\n관련 기록도 함께 삭제됩니다.`)) {
      deleteItem(id);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F7F2] pb-24">
      <header className="max-w-md mx-auto pt-10 px-5">
        <h1 className="text-2xl font-bold text-[#3E3A35]">마음콩</h1>
        <p className="text-sm text-[#8A847C] mt-1">오늘의 유무념 공부</p>
      </header>

      <main className="max-w-md mx-auto mt-6 px-5">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-sm font-semibold text-[#6E6860]">유무념 조목 (권장 최대 5)</h2>
          <span className="text-xs text-[#B0ACA4]">{items.length}/5</span>
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-[#D5D0C8] p-8 text-center">
            <p className="text-sm text-[#8A847C] mb-1">등록된 조목이 없습니다</p>
            <p className="text-xs text-[#B0ACA4]">+ 버튼을 눌러 나만의 생활 조목을 추가해보세요</p>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((item) => {
              const counts = getItemCountsForDate(item.id, todayStr);
              return (
                <ItemCard
                  key={item.id}
                  title={item.title}
                  awareCount={counts.aware}
                  unawareCount={counts.unaware}
                  onAware={() => openRecord(item.id, 'AWARE')}
                  onUnaware={() => openRecord(item.id, 'UNAWARE')}
                  onDelete={() => handleDelete(item.id, item.title)}
                  onViewMemos={() => setMemoViewItemId(item.id)}
                  showDelete
                />
              );
            })}
          </div>
        )}
      </main>

      {items.length < 5 && (
        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="fixed bottom-20 right-5 w-14 h-14 bg-[#6B705C] text-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#5A5F4D] transition-colors z-30"
          aria-label="조목 추가"
        >
          <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </button>
      )}

      {selectedItemId && recordType && selectedItem && (
        <RecordModal
          recordType={recordType}
          itemTitle={selectedItem.title}
          onSave={handleSaveRecord}
          onClose={() => { setSelectedItemId(null); setRecordType(null); }}
        />
      )}

      {showAddModal && (
        <AddItemModal
          currentCount={items.length}
          onAdd={addItem}
          onClose={() => setShowAddModal(false)}
        />
      )}

      {memoViewItemId && memoViewItem && (
        <ItemMemoModal
          itemTitle={memoViewItem.title}
          records={getRecordsForItemOnDate(memoViewItemId, todayStr)}
          items={items}
          onClose={() => setMemoViewItemId(null)}
        />
      )}
    </div>
  );
};
