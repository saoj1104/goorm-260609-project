import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { StudyItem, EventRecord } from '../types/maum';
import { toDateStr } from '../utils/date';

interface DailyStats {
  awareCount: number;
  unawareCount: number;
  awarenessRate: number;
}

interface WeeklyDay extends DailyStats {
  date: string;
}

interface MostMissedItem {
  item: StudyItem;
  count: number;
}

interface MaumState {
  items: StudyItem[];
  records: EventRecord[];
  addItem: (title: string) => boolean;
  deleteItem: (id: string) => void;
  addRecord: (itemId: string, result: 'AWARE' | 'UNAWARE', memo?: string) => void;
  getDailySummary: (dateStr: string) => DailyStats;
  getItemCountsForDate: (itemId: string, dateStr: string) => { aware: number; unaware: number };
  getRecordsForDate: (dateStr: string) => EventRecord[];
  getRecordsForItemOnDate: (itemId: string, dateStr: string) => EventRecord[];
  getWeeklySummary: () => WeeklyDay[];
  getMostMissedItem: (days?: number) => MostMissedItem | null;
}

export const useMaumStore = create<MaumState>()(
  persist(
    (set, get) => ({
      items: [
        { id: '1', title: '감사 표현하기', createdAt: new Date().toISOString() },
        { id: '2', title: '화장실에 휴대폰 안 들고가기', createdAt: new Date().toISOString() },
        { id: '3', title: '화내기 전에 3초 생각하기', createdAt: new Date().toISOString() },
      ],
      records: [],

      addItem: (title) => {
        const state = get();
        if (state.items.length >= 5) return false;
        const newItem: StudyItem = {
          id: crypto.randomUUID(),
          title,
          createdAt: new Date().toISOString(),
        };
        set({ items: [...state.items, newItem] });
        return true;
      },

      deleteItem: (id) => set((state) => ({
        items: state.items.filter((item) => item.id !== id),
        records: state.records.filter((record) => record.itemId !== id),
      })),

      addRecord: (itemId, result, memo) => set((state) => {
        const newRecord: EventRecord = {
          id: crypto.randomUUID(),
          itemId,
          result,
          memo,
          createdAt: new Date().toISOString(),
        };
        return { records: [...state.records, newRecord] };
      }),

      getDailySummary: (dateStr) => {
        const targetRecords = get().records.filter(
          (r) => r.createdAt.split('T')[0] === dateStr
        );
        const awareCount = targetRecords.filter((r) => r.result === 'AWARE').length;
        const unawareCount = targetRecords.filter((r) => r.result === 'UNAWARE').length;
        const total = awareCount + unawareCount;
        const awarenessRate = total > 0 ? Math.round((awareCount / total) * 100) : 0;

        return { awareCount, unawareCount, awarenessRate };
      },

      getItemCountsForDate: (itemId, dateStr) => {
        const itemRecords = get().records.filter(
          (r) => r.itemId === itemId && r.createdAt.split('T')[0] === dateStr
        );
        return {
          aware: itemRecords.filter((r) => r.result === 'AWARE').length,
          unaware: itemRecords.filter((r) => r.result === 'UNAWARE').length,
        };
      },

      getRecordsForDate: (dateStr) => get().records
        .filter((r) => r.createdAt.split('T')[0] === dateStr)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),

      getRecordsForItemOnDate: (itemId, dateStr) => get().records
        .filter((r) => r.itemId === itemId && r.createdAt.split('T')[0] === dateStr)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),

      getWeeklySummary: () => {
        const days: WeeklyDay[] = [];
        for (let i = 6; i >= 0; i--) {
          const date = new Date();
          date.setDate(date.getDate() - i);
          const dateStr = toDateStr(date);
          days.push({ date: dateStr, ...get().getDailySummary(dateStr) });
        }
        return days;
      },

      getMostMissedItem: (days = 7) => {
        const { items, records } = get();
        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - days);
        const cutoffStr = toDateStr(cutoff);

        const counts: Record<string, number> = {};
        for (const record of records) {
          if (record.result !== 'UNAWARE') continue;
          if (record.createdAt.split('T')[0] < cutoffStr) continue;
          counts[record.itemId] = (counts[record.itemId] ?? 0) + 1;
        }

        let maxId = '';
        let maxCount = 0;
        for (const [id, count] of Object.entries(counts)) {
          if (count > maxCount) {
            maxCount = count;
            maxId = id;
          }
        }

        const item = items.find((i) => i.id === maxId);
        return item ? { item, count: maxCount } : null;
      },
    }),
    {
      name: 'maum-bean-storage',
    }
  )
);
