# 마음콩 (MaumBean) — 디지털 마음일기 및 자기성찰 앱

> **기술명세서 (Technical Specification)**  
> 바이브코딩 표준 아키텍처: React 18+, Vite, TypeScript, Zustand, Tailwind CSS

---

## 목표 확인

제공해주신 ChatGPT 기반의 기획안을 바탕으로, 바이브코딩 표준 아키텍처(React 18+, Vite, TypeScript, Zustand, Tailwind CSS)에 최적화된 **'마음콩 (MaumBean) - 디지털 마음일기 및 자기성찰 앱'**의 프로덕션 수준 기술명세서와 핵심 스캐폴딩 코드를 작성합니다.

### 구조 설명

- 데이터 계약서 역할을 할 TypeScript 타입 정의 (`src/types/`)
- LocalStorage 기반으로 유념/무념 상태 변화를 추적하는 Zustand 전역 스토어 (`src/store/`)
- 단일 책임 원칙에 따라 메인 대시보드 화면을 구성하여 **지연 없는 1~2초 내 즉시 기록 UX** 구현

---

## 1. 개요 (Overview)

| 항목 | 내용 |
|------|------|
| **프로젝트명** | 마음콩 (MaumBean) — 생각과 행동을 기록하는 디지털 마음일기 |
| **목적** | 일상 속 실천 항목(조목)에 대한 '유념(의식적 실천)'과 '무념(무의식적 놓침)'을 실시간 이벤트 방식으로 기록하여 주간 패턴 분석 및 자기성찰을 돕는 모바일 퍼스트(Mobile-First) 웹 애플리케이션 |
| **디자인 테마** | 시각적 피로도를 낮추고 마음의 안정감을 주는 차분한 미색 배경(Warm Ivory/Beige), 자연을 닮은 소프트 그린 포인트 컬러, 라운딩 처리가 돋보이는 모던 미니멀리즘 카드 레이아웃 |

---

## 2. 기술 스택 (Technical Stack)

| 영역 | 기술 |
|------|------|
| **프론트엔드 프레임워크** | React 18+ (함수형 컴포넌트 + Hooks 전용) |
| **빌드 도구** | Vite + TypeScript (타입 안전성 및 초고속 핫 리로딩 확보) |
| **스타일링** | Tailwind CSS (반응형 뼈대 및 동적 테마 구현) |
| **상태 관리 & 저장** | Zustand + LocalStorage 영속성(Persist) 미들웨어 연동 (서버 없이 로컬 기기 내 보안 및 정적 데이터 유지) |
| **배포 환경** | Vercel (출력 디렉토리: `dist`, 빌드 명령어: `npm run build`) |

---

## 3. 프로젝트 구조

```
src/
├── types/
│   └── maum.ts              # 데이터 계약서 (TypeScript 타입 정의)
├── store/
│   └── useMaumStore.ts      # Zustand 전역 상태 스토어
├── pages/
│   └── Dashboard.tsx        # 메인 대시보드 화면
└── App.tsx                  # 메인 진입 스크립트
```

---

## 4. 핵심 구조 및 소스코드 구현

### 4.1 타입 정의 (`src/types/maum.ts`)

```typescript
export interface StudyItem {
  id: string;
  title: string;
  createdAt: string;
}

export interface EventRecord {
  id: string;
  itemId: string;
  result: 'AWARE' | 'UNAWARE';
  memo?: string;
  createdAt: string; // ISO String
}

export interface DailySummary {
  date: string; // YYYY-MM-DD
  awareCount: number;
  unawareCount: number;
  awarenessRate: number; // 유념 / (유념 + 무념) * 100
}
```

### 4.2 Zustand 전역 상태 스토어 (`src/store/useMaumStore.ts`)

```typescript
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { StudyItem, EventRecord } from '../types/maum';

interface MaumState {
  items: StudyItem[];
  records: EventRecord[];
  addItem: (title: string) => void;
  deleteItem: (id: string) => void;
  addRecord: (itemId: string, result: 'AWARE' | 'UNAWARE', memo?: string) => void;
  getDailySummary: (dateStr: string) => { awareCount: number; unawareCount: number; awarenessRate: number };
}

export const useMaumStore = create<MaumState>()(
  persist(
    (set, get) => ({
      items: [
        { id: '1', title: '감사 표현하기', createdAt: new Date().toISOString() },
        { id: '2', title: '휴대폰 사용 줄이기', createdAt: new Date().toISOString() },
        { id: '3', title: '화내기 전에 3초 생각하기', createdAt: new Date().toISOString() },
      ],
      records: [],

      addItem: (title) => set((state) => {
        if (state.items.length >= 5) return state; // 최대 5개 제한
        const newItem: StudyItem = {
          id: crypto.randomUUID(),
          title,
          createdAt: new Date().toISOString(),
        };
        return { items: [...state.items, newItem] };
      }),

      deleteItem: (id) => set((state) => ({
        items: state.items.filter((item) => item.id !== id),
        records: state.records.filter((record) => record.itemId !== id), // 연관 기록도 함께 삭제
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
    }),
    {
      name: 'maum-bean-storage',
    }
  )
);
```

#### 스토어 주요 동작

| 메서드 | 설명 |
|--------|------|
| `addItem` | 새 실천 조목 추가 (최대 5개 제한) |
| `deleteItem` | 조목 삭제 시 연관 기록도 함께 삭제 |
| `addRecord` | 유념(AWARE) / 무념(UNAWARE) 이벤트 기록 |
| `getDailySummary` | 특정 날짜의 유념·무념 집계 및 집중도(%) 계산 |

### 4.3 메인 대시보드 컴포넌트 (`src/pages/Dashboard.tsx`)

```typescript
import React, { useState } from 'react';
import { useMaumStore } from '../store/useMaumStore';

export const Dashboard: React.FC = () => {
  const { items, records, addItem, addRecord, getDailySummary } = useMaumStore();
  const [newItemTitle, setNewItemTitle] = useState('');
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [recordType, setRecordType] = useState<'AWARE' | 'UNAWARE' | null>(null);
  const [memo, setMemo] = useState('');

  const todayStr = new Date().toISOString().split('T')[0];
  const summary = getDailySummary(todayStr);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemTitle.trim()) return;
    addItem(newItemTitle.trim());
    setNewItemTitle('');
  };

  const openRecordModal = (itemId: string, type: 'AWARE' | 'UNAWARE') => {
    setSelectedItemId(itemId);
    setRecordType(type);
  };

  const handleSaveRecord = () => {
    if (!selectedItemId || !recordType) return;
    addRecord(selectedItemId, recordType, memo.trim() || undefined);
    // Modal Reset
    setSelectedItemId(null);
    setRecordType(null);
    setMemo('');
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#3E3A35] font-sans pb-12">
      {/* 상단 헤더 */}
      <header className="max-w-md mx-auto pt-8 px-4 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#2C5E3B]">마음콩</h1>
          <p className="text-xs text-[#8A847C] mt-0.5">의식적인 행동과 성찰의 기록</p>
        </div>
        <div className="bg-[#EBF4ED] text-[#2C5E3B] px-3 py-1 rounded-full text-xs font-semibold">
          오늘 집중도 {summary.awarenessRate}%
        </div>
      </header>

      {/* 종합 현황 카드 */}
      <main className="max-w-md mx-auto mt-6 px-4 space-y-6">
        <section className="bg-white border border-[#EFECE6] rounded-2xl p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-[#6E6860] mb-3">오늘의 결과 요약</h2>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-[#F4F9F5] p-3 rounded-xl">
              <span className="block text-xs text-[#52795D]">유념 (Aware)</span>
              <span className="text-xl font-bold text-[#2C5E3B]">{summary.awareCount}회</span>
            </div>
            <div className="bg-[#FFF5F5] p-3 rounded-xl">
              <span className="block text-xs text-[#C94A4A]">무념 (Unaware)</span>
              <span className="text-xl font-bold text-[#A63232]">{summary.unawareCount}회</span>
            </div>
            <div className="bg-[#F7F6F0] p-3 rounded-xl flex flex-col justify-center">
              <span className="block text-[10px] text-[#8A847C]">전체 빈도</span>
              <span className="text-lg font-bold text-[#3E3A35]">
                {summary.awareCount + summary.unawareCount}회
              </span>
            </div>
          </div>
        </section>

        {/* 조목 실천 리스트 */}
        <section className="space-y-3">
          <div className="flex justify-between items-center">
            <h2 className="text-sm font-semibold text-[#6E6860]">나의 생활 조목 (최대 5개)</h2>
            <span className="text-xs text-[#8A847C]">{items.length}/5</span>
          </div>

          <div className="space-y-3">
            {items.map((item) => {
              const todayItemRecords = records.filter(
                (r) => r.itemId === item.id && r.createdAt.split('T')[0] === todayStr
              );
              const itemAware = todayItemRecords.filter((r) => r.result === 'AWARE').length;
              const itemUnaware = todayItemRecords.filter((r) => r.result === 'UNAWARE').length;

              return (
                <div key={item.id} className="bg-white border border-[#EFECE6] rounded-2xl p-4 shadow-sm flex flex-col justify-between space-y-3">
                  <div className="flex justify-between items-start">
                    <span className="font-medium text-[15px]">{item.title}</span>
                    <span className="text-xs text-[#8A847C]">
                      유념 {itemAware} · 무념 {itemUnaware}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => openRecordModal(item.id, 'AWARE')}
                      className="bg-[#2C5E3B] text-white py-2 rounded-xl text-xs font-medium hover:bg-[#234B2F] transition-colors"
                    >
                      유념 [+]
                    </button>
                    <button
                      onClick={() => openRecordModal(item.id, 'UNAWARE')}
                      className="bg-[#A63232] text-white py-2 rounded-xl text-xs font-medium hover:bg-[#852727] transition-colors"
                    >
                      무념 [+]
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 조목 추가 양식 */}
        {items.length < 5 && (
          <form onSubmit={handleAddItem} className="flex gap-2">
            <input
              type="text"
              value={newItemTitle}
              onChange={(e) => setNewItemTitle(e.target.value)}
              placeholder="새로운 실천 조목 입력..."
              maxLength={20}
              className="flex-1 px-4 py-2.5 bg-white border border-[#EFECE6] rounded-xl text-sm focus:outline-none focus:border-[#2C5E3B]"
            />
            <button
              type="submit"
              className="bg-[#F1EDE4] text-[#3E3A35] px-4 rounded-xl text-sm font-medium hover:bg-[#E6E0D3] transition-colors"
            >
              추가
            </button>
          </form>
        )}
      </main>

      {/* 기록 상세 모달 구현 */}
      {selectedItemId && recordType && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-sm rounded-2xl p-5 shadow-xl space-y-4">
            <div>
              <h3 className="text-base font-bold">
                {recordType === 'AWARE' ? '🟢 유념으로 기록' : '🔴 무념으로 기록'}
              </h3>
              <p className="text-xs text-[#8A847C] mt-0.5">상황을 기억할 수 있도록 간단한 한 줄 메모를 남겨보세요.</p>
            </div>
            <input
              type="text"
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              placeholder="선택 사항 (예: 친구에게 먼저 감사 인사함)"
              className="w-full px-3 py-2 bg-[#F7F6F0] border border-[#EFECE6] rounded-xl text-sm focus:outline-none focus:border-[#2C5E3B]"
            />
            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                onClick={() => { setSelectedItemId(null); setRecordType(null); }}
                className="py-2 bg-[#F7F6F0] text-[#6E6860] rounded-xl text-xs font-medium"
              >
                취소
              </button>
              <button
                onClick={handleSaveRecord}
                className="py-2 bg-[#3E3A35] text-white rounded-xl text-xs font-medium"
              >
                저장하기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
```

#### 대시보드 UI 구성

| 영역 | 기능 |
|------|------|
| **헤더** | 앱 타이틀, 오늘 집중도(%) 배지 |
| **오늘의 결과 요약** | 유념·무념·전체 빈도 3열 카드 |
| **나의 생활 조목** | 조목별 유념/무념 버튼 및 당일 집계 |
| **조목 추가** | 최대 5개 미만일 때만 표시 |
| **기록 모달** | 선택적 한 줄 메모 입력 후 저장 |

### 4.4 메인 진입 스크립트 (`src/App.tsx`)

```typescript
import React from 'react';
import { Dashboard } from './pages/Dashboard';

const App: React.FC = () => {
  return <Dashboard />;
};

export default App;
```

---

## 5. 디자인 시스템 (Color Palette)

| 용도 | 색상 코드 |
|------|-----------|
| 배경 (Warm Ivory) | `#FDFBF7` |
| 본문 텍스트 | `#3E3A35` |
| 포인트 그린 | `#2C5E3B` |
| 유념 배경 | `#F4F9F5` / `#EBF4ED` |
| 무념 강조 | `#A63232` / `#FFF5F5` |
| 보조 텍스트 | `#8A847C` / `#6E6860` |
| 카드 테두리 | `#EFECE6` |
| 입력 배경 | `#F7F6F0` |

---

## 6. 로컬 실행 방법

### 6.1 개발 서버 가동

```bash
npm run dev
```

### 6.2 브라우저 접속

터미널에 활성화되는 로컬 호스트 주소 `http://localhost:5173`을 웹 브라우저에 기입하여 마이크로 UX를 즉시 검증합니다.

---

## 7. 배포 파이프라인 (Vercel)

1. **빌드 명령 설정:** 본 프로젝트는 로컬 클라이언트 브라우저(`LocalStorage`) 자원을 활용하므로 서버 인프라 비용 없이 무제한 사용이 가능합니다.

2. Vercel Dashboard에 접속 후 GitHub 레포지토리를 연결하고 다음 설정을 유지합니다:

   | 설정 항목 | 값 |
   |-----------|-----|
   | **Build Command** | `npm run build` |
   | **Output Directory** | `dist` |

3. 배포 성공 즉시 전 세계에 공유 가능한 고유 수첩 주소(`.vercel.app`)가 즉각 생성됩니다.

---

## 8. 핵심 UX 원칙

- **즉시 기록:** 유념/무념 버튼 탭 후 1~2초 내 기록 완료
- **모바일 퍼스트:** `max-w-md` 중앙 정렬 레이아웃
- **오프라인 우선:** LocalStorage 기반, 서버 의존성 없음
- **최소 입력:** 메모는 선택 사항, 핵심은 빠른 탭 기록
- **시각적 안정감:** Warm Ivory + Soft Green 테마로 눈의 피로 최소화
