import { useState, type FormEvent } from 'react';
import { useMaumStore } from '../store/useMaumStore';

export const Settings = () => {
  const { items, addItem, deleteItem } = useMaumStore();
  const [newTitle, setNewTitle] = useState('');
  const [error, setError] = useState('');

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) {
      setError('조목 이름을 입력해주세요.');
      return;
    }
    const success = addItem(trimmed);
    if (!success) {
      setError('조목은 최대 5개까지 등록할 수 있습니다.');
      return;
    }
    setNewTitle('');
    setError('');
  };

  const handleDelete = (id: string, title: string) => {
    if (window.confirm(`"${title}" 조목을 삭제할까요?\n관련 기록도 함께 삭제됩니다.`)) {
      deleteItem(id);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F7F2] pb-24">
      <header className="max-w-md mx-auto pt-10 px-5">
        <h1 className="text-2xl font-bold text-[#3E3A35]">설정</h1>
        <p className="text-sm text-[#8A847C] mt-1">나의 생활 조목 관리</p>
      </header>

      <main className="max-w-md mx-auto mt-6 px-5 space-y-5">
        <section className="bg-white rounded-2xl border border-[#EDE9E1] p-5 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-sm font-semibold text-[#6E6860]">등록된 조목</h2>
            <span className="text-xs text-[#B0ACA4]">{items.length}/5</span>
          </div>

          {items.length === 0 ? (
            <p className="text-sm text-[#8A847C] text-center py-4">등록된 조목이 없습니다</p>
          ) : (
            <ul className="space-y-2">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between bg-[#F9F7F2] rounded-xl px-4 py-3"
                >
                  <span className="text-sm font-medium text-[#3E3A35]">
                    &ldquo;{item.title}&rdquo;
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id, item.title)}
                    className="text-xs text-[#A63232] hover:text-[#852727] font-medium px-2 py-1"
                  >
                    삭제
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        {items.length < 5 && (
          <section className="bg-white rounded-2xl border border-[#EDE9E1] p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-[#6E6860] mb-3">새 조목 추가</h2>
            <form onSubmit={handleAdd} className="space-y-3">
              <input
                type="text"
                value={newTitle}
                onChange={(e) => { setNewTitle(e.target.value); setError(''); }}
                placeholder="예: 감사 표현하기"
                maxLength={20}
                className="w-full px-4 py-3 bg-[#F9F7F2] border border-[#EDE9E1] rounded-xl text-sm focus:outline-none focus:border-[#6B705C]"
              />
              {error && <p className="text-xs text-[#A63232]">{error}</p>}
              <button
                type="submit"
                className="w-full bg-[#6B705C] text-white py-3 rounded-xl text-sm font-semibold hover:bg-[#5A5F4D] transition-colors"
              >
                추가하기
              </button>
            </form>
          </section>
        )}

        <section className="text-center py-4">
          <p className="text-xs text-[#B0ACA4]">마음콩 v1.0 · 데이터는 기기에만 저장됩니다</p>
        </section>
      </main>
    </div>
  );
};
