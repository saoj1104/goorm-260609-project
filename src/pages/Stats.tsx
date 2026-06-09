import { useMaumStore } from '../store/useMaumStore';
import { getWeekdayLabel } from '../utils/date';

export const Stats = () => {
  const { getWeeklySummary, getMostMissedItem } = useMaumStore();
  const weeklyData = getWeeklySummary();
  const mostMissed = getMostMissedItem(7);
  const maxRate = Math.max(...weeklyData.map((d) => d.awarenessRate), 1);

  const avgRate = weeklyData.length > 0
    ? Math.round(weeklyData.reduce((sum, d) => sum + d.awarenessRate, 0) / weeklyData.length)
    : 0;

  return (
    <div className="min-h-screen bg-[#F9F7F2] pb-24">
      <header className="max-w-md mx-auto pt-10 px-5">
        <h1 className="text-2xl font-bold text-[#3E3A35]">통계</h1>
      </header>

      <main className="max-w-md mx-auto mt-6 px-5 space-y-5">
        <section className="bg-white rounded-2xl border border-[#EDE9E1] p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-[#6E6860] mb-5">주간/월간 분석</h2>

          <p className="text-xs text-[#8A847C] mb-4">주간 유념률</p>
          <div className="flex items-end justify-between gap-1.5 h-36 px-1">
            {weeklyData.map((day) => {
              const height = day.awarenessRate > 0
                ? Math.max((day.awarenessRate / maxRate) * 100, 12)
                : 4;
              return (
                <div key={day.date} className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-[10px] text-[#6B705C] font-medium">
                    {day.awarenessRate > 0 ? `${day.awarenessRate}%` : ''}
                  </span>
                  <div
                    className="w-full bg-[#6B705C] rounded-t-lg transition-all"
                    style={{ height: `${height}%`, minHeight: day.awarenessRate > 0 ? '8px' : '4px', opacity: day.awarenessRate > 0 ? 1 : 0.2 }}
                  />
                  <span className="text-[10px] text-[#8A847C]">{getWeekdayLabel(day.date)}</span>
                </div>
              );
            })}
          </div>

          <p className="text-xs text-[#8A847C] mt-4 text-center">
            이번 주 평균 유념률 <strong className="text-[#6B705C]">{avgRate}%</strong>
          </p>
        </section>

        <section className="bg-white rounded-2xl border border-[#EDE9E1] p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-[#6E6860] mb-4">가장 자주 놓치는 조목</h2>
          {mostMissed ? (
            <div className="flex items-start gap-3">
              <span className="bg-[#FFF0F0] text-[#A63232] text-xs font-bold px-2 py-1 rounded-lg shrink-0">
                1위
              </span>
              <div>
                <p className="text-sm font-medium text-[#3E3A35]">
                  &ldquo;{mostMissed.item.title}&rdquo;
                </p>
                <p className="text-xs text-[#8A847C] mt-1">
                  최근 7일 무념 <strong className="text-[#A63232]">{mostMissed.count}회</strong>
                </p>
              </div>
            </div>
          ) : (
            <p className="text-sm text-[#8A847C]">아직 무념 기록이 없습니다</p>
          )}
        </section>

        <section className="bg-[#F1EDE4] rounded-2xl border border-[#E6E0D3] p-5">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-[#6B705C] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
              AI 기능 V2
            </span>
          </div>
          <p className="text-sm text-[#3E3A35] leading-relaxed">
            {mostMissed
              ? `"${mostMissed.item.title}" 항목에서 무념이 자주 발생하고 있어요. 이 조목을 하루 중 특정 시간(예: 아침, 점심 후)에 미리 떠올려 보는 것이 도움이 될 수 있습니다.`
              : avgRate >= 70
                ? '이번 주 유념률이 좋은 편이에요! 꾸준히 기록하며 자신의 패턴을 알아가 보세요.'
                : '기록을 쌓으면 AI가 나만의 성찰 조언을 제공해 드릴 예정입니다.'}
          </p>
        </section>
      </main>
    </div>
  );
};
