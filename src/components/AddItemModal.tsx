import { useState, type FormEvent } from 'react';

interface AddItemModalProps {
  currentCount: number;
  onAdd: (title: string) => boolean;
  onClose: () => void;
}

export const AddItemModal = ({ currentCount, onAdd, onClose }: AddItemModalProps) => {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setError('조목 이름을 입력해주세요.');
      return;
    }
    const success = onAdd(trimmed);
    if (!success) {
      setError('조목은 최대 5개까지 등록할 수 있습니다.');
      return;
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-end sm:items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-sm rounded-2xl p-5 shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-base font-bold text-[#3E3A35]">새 조목 추가</h3>
          <button type="button" onClick={onClose} className="text-[#8A847C] p-1">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <p className="text-xs text-[#8A847C] mb-4">
          나만의 생활 조목을 등록하세요. ({currentCount}/5)
        </p>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            value={title}
            onChange={(e) => { setTitle(e.target.value); setError(''); }}
            placeholder="예: 감사 표현하기"
            maxLength={20}
            autoFocus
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
      </div>
    </div>
  );
};
