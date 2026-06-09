interface ItemCardProps {
  title: string;
  awareCount: number;
  unawareCount: number;
  onAware: () => void;
  onUnaware: () => void;
  onDelete?: () => void;
  onViewMemos?: () => void;
  showDelete?: boolean;
  compact?: boolean;
}

export const ItemCard = ({
  title,
  awareCount,
  unawareCount,
  onAware,
  onUnaware,
  onDelete,
  onViewMemos,
  showDelete = false,
  compact = false,
}: ItemCardProps) => (
  <div className={`bg-white rounded-2xl shadow-sm border border-[#EDE9E1] ${compact ? 'p-3' : 'p-4'}`}>
    <div className="flex justify-between items-start gap-2">
      <p className={`font-medium text-[#3E3A35] ${compact ? 'text-sm' : 'text-[15px]'}`}>
        &ldquo;{title}&rdquo;
      </p>
      {showDelete && onDelete && (
        <button
          type="button"
          onClick={onDelete}
          className="shrink-0 text-[#B0ACA4] hover:text-[#A63232] transition-colors p-1"
          aria-label="조목 삭제"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
          </svg>
        </button>
      )}
    </div>

    {!compact && (
      <div className="flex items-center justify-between mt-3">
        <div className="flex items-center gap-4 text-sm text-[#6E6860]">
          <span>유념 <strong className="text-[#6B705C]">{awareCount}</strong></span>
          <span>무념 <strong className="text-[#A63232]">{unawareCount}</strong></span>
        </div>
        {onViewMemos && (awareCount + unawareCount) > 0 && (
          <button
            type="button"
            onClick={onViewMemos}
            className="text-xs text-[#6B705C] font-medium hover:underline"
          >
            메모 보기
          </button>
        )}
      </div>
    )}

    {compact && (
      <div className="flex items-center gap-3 mt-1.5 text-xs text-[#8A847C]">
        <span>유념 {awareCount}</span>
        <span>무념 {unawareCount}</span>
      </div>
    )}

    {!compact && (
      <div className="grid grid-cols-2 gap-2 mt-3">
        <button
          type="button"
          onClick={onAware}
          className="bg-[#F1EDE4] text-[#6B705C] py-2.5 rounded-xl text-sm font-medium hover:bg-[#E6E0D3] transition-colors"
        >
          [유념 +]
        </button>
        <button
          type="button"
          onClick={onUnaware}
          className="bg-[#F1EDE4] text-[#6B705C] py-2.5 rounded-xl text-sm font-medium hover:bg-[#E6E0D3] transition-colors"
        >
          [무념 +]
        </button>
      </div>
    )}
  </div>
);
