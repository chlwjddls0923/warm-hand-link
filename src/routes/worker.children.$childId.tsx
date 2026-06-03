import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, MoreHorizontal, ChevronRight, Mic } from "lucide-react";
import { showPreparing } from "@/lib/preparing-toast";

export const Route = createFileRoute("/worker/children/$childId")({
  head: () => ({
    meta: [{ title: "아동 상세 — 다온케어" }],
  }),
  component: ChildDetail,
});

type ChildInfo = {
  name: string;
  age: number;
  guardian: string;
  startedAt: string;
  totalJournals: number;
  recent: { date: string; summary: string };
  history: { date: string; summary: string }[];
  stats: {
    quarterJournals: number;
    newTries: number;
    peerInteractions: number;
    avgInterval: string;
  };
};

const CHILDREN: Record<string, ChildInfo> = {
  minjun: {
    name: "이민준",
    age: 7,
    guardian: "어머님 (정수진)",
    startedAt: "2025년 9월",
    totalJournals: 76,
    recent: {
      date: "2026년 5월 23일",
      summary: "오늘은 미술 활동에서 색칠을 끝까지 집중해서 완성했어요.",
    },
    history: [
      { date: "2026.05.23", summary: "오늘은 미술 활동에서 색칠을 끝까지 집중해서 완성했어요." },
      { date: "2026.05.21", summary: "친구와 블록 놀이를 하며 차례 지키기를 잘 했어요." },
      { date: "2026.05.19", summary: "산책 중 새 소리를 듣고 손가락으로 가리키며 표현했어요." },
      { date: "2026.05.17", summary: "점심 시간에 새로운 반찬을 한 입 시도했어요." },
    ],
    stats: { quarterJournals: 24, newTries: 5, peerInteractions: 8, avgInterval: "2.1일" },
  },
  seoa: {
    name: "박서아",
    age: 5,
    guardian: "어머님 (김지연)",
    startedAt: "2025년 11월",
    totalJournals: 52,
    recent: {
      date: "2026년 5월 22일",
      summary: "점심 식사 시간에 새로운 반찬도 한 입 먹어 보았어요.",
    },
    history: [
      { date: "2026.05.22", summary: "점심 식사 시간에 새로운 반찬도 한 입 먹어 보았어요." },
      { date: "2026.05.20", summary: "노래 시간에 박수를 따라 치며 끝까지 함께했어요." },
      { date: "2026.05.18", summary: "친구가 건넨 인형을 받아 안아 주었어요." },
      { date: "2026.05.16", summary: "신발을 혼자 신어 보려 시도했어요." },
    ],
    stats: { quarterJournals: 18, newTries: 4, peerInteractions: 6, avgInterval: "2.5일" },
  },
  doyun: {
    name: "김도윤",
    age: 9,
    guardian: "아버님 (김성호)",
    startedAt: "2025년 6월",
    totalJournals: 102,
    recent: {
      date: "2026년 5월 21일",
      summary: "친구와 블록 놀이를 하며 차례 지키기를 잘 했어요.",
    },
    history: [
      { date: "2026.05.21", summary: "친구와 블록 놀이를 하며 차례 지키기를 잘 했어요." },
      { date: "2026.05.19", summary: "수학 활동지 절반을 스스로 해냈어요." },
      { date: "2026.05.17", summary: "동생을 도와 신발 정리를 함께 했어요." },
      { date: "2026.05.15", summary: "큰 소리에 놀라지 않고 차분히 반응했어요." },
    ],
    stats: { quarterJournals: 31, newTries: 6, peerInteractions: 12, avgInterval: "1.8일" },
  },
  harin: {
    name: "정하린",
    age: 6,
    guardian: "어머님 (이수연)",
    startedAt: "2026년 2월",
    totalJournals: 31,
    recent: {
      date: "2026년 5월 20일",
      summary: "산책 중 새 소리를 듣고 손가락으로 가리키며 표현했어요.",
    },
    history: [
      { date: "2026.05.20", summary: "산책 중 새 소리를 듣고 손가락으로 가리키며 표현했어요." },
      { date: "2026.05.18", summary: "선생님 이름을 처음으로 또렷이 불러 주었어요." },
      { date: "2026.05.16", summary: "퍼즐 한 조각을 스스로 맞춰 넣었어요." },
      { date: "2026.05.14", summary: "친구 옆자리에 앉아 5분간 함께 그림을 봤어요." },
    ],
    stats: { quarterJournals: 14, newTries: 3, peerInteractions: 4, avgInterval: "2.8일" },
  },
};

function ChildDetail() {
  const { childId } = Route.useParams();
  const navigate = useNavigate();
  const child = CHILDREN[childId] ?? CHILDREN.minjun;

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-warm via-background to-primary-soft/30 flex justify-center font-sans">
      <main className="relative w-full max-w-[420px] min-h-screen bg-background/60 backdrop-blur-sm shadow-[var(--shadow-card)] flex flex-col pb-28">
        {/* Header */}
        <header className="sticky top-0 z-10 flex items-center justify-between px-4 pt-5 pb-3 bg-background/80 backdrop-blur">
          <Link
            to="/worker/journals"
            aria-label="뒤로가기"
            className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center shadow-[var(--shadow-soft)]"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </Link>
          <h1 className="text-[16px] font-semibold text-foreground">
            {child.name} 만 {child.age}세
          </h1>
          <button
            type="button"
            onClick={() => showPreparing("더보기")}
            aria-label="더보기"
            className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center shadow-[var(--shadow-soft)]"
          >
            <MoreHorizontal className="w-5 h-5 text-foreground" />
          </button>
        </header>

        <div className="flex flex-col gap-3 px-5 mt-2">
          {/* Profile card */}
          <section className="rounded-2xl bg-card border border-border p-4 shadow-[var(--shadow-card)] flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary-soft text-primary flex items-center justify-center text-[26px] font-bold shrink-0">
              {child.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[18px] font-bold text-foreground">
                {child.name}{" "}
                <span className="text-[14px] font-medium text-muted-foreground">
                  만 {child.age}세
                </span>
              </div>
              <div className="mt-1 text-[13px] text-muted-foreground space-y-0.5">
                <div>담당 시작 · {child.startedAt}부터</div>
                <div>보호자 · {child.guardian}</div>
                <div>누적 일지 · {child.totalJournals}개</div>
              </div>
            </div>
          </section>

          {/* Recent journal */}
          <button
            type="button"
            onClick={() => showPreparing("일지 상세 보기")}
            className="rounded-2xl bg-card border border-border p-3 shadow-[var(--shadow-card)] flex items-center gap-3 text-left active:scale-[0.99]"
          >
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-semibold text-primary">📝 가장 최근 일지</div>
              <div className="text-[12px] text-muted-foreground mt-0.5">{child.recent.date}</div>
              <div className="text-[14px] text-foreground mt-1 line-clamp-2">
                {child.recent.summary}
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
          </button>

          {/* Quarter stats */}
          <section>
            <div className="text-[13px] font-semibold text-foreground mb-2 px-1">
              ✨ 이번 분기 하이라이트
            </div>
            <div className="grid grid-cols-2 gap-2">
              <StatBox label="작성된 일지" value={`${child.stats.quarterJournals}개`} />
              <StatBox label="새로 시도한 것" value={`${child.stats.newTries}가지`} />
              <StatBox label="또래 상호작용" value={`${child.stats.peerInteractions}회`} />
              <StatBox label="평균 작성 주기" value={child.stats.avgInterval} />
            </div>
          </section>

          {/* History */}
          <section>
            <div className="flex items-center justify-between mb-2 px-1">
              <div className="text-[13px] font-semibold text-foreground">📚 이전 일지</div>
              <button
                type="button"
                onClick={() => showPreparing("전체 일지 보기")}
                className="text-[13px] text-primary font-semibold"
              >
                전체 보기 →
              </button>
            </div>
            <ul className="flex flex-col gap-1.5">
              {child.history.map((j) => (
                <li key={j.date}>
                  <button
                    type="button"
                    onClick={() => showPreparing("일지 상세 보기")}
                    className="w-full flex items-center gap-3 p-3 rounded-2xl bg-card border border-border shadow-[var(--shadow-soft)] text-left active:scale-[0.99]"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="text-[12px] text-muted-foreground">{j.date}</div>
                      <div className="text-[14px] text-foreground mt-0.5 line-clamp-1">
                        {j.summary}
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Sticky bottom CTA */}
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[420px] px-5 pb-5 pt-3 bg-gradient-to-t from-background via-background/95 to-transparent">
          <button
            type="button"
            onClick={() =>
              navigate({
                to: "/worker/journals/new",
                search: { childId },
              })
            }
            className="w-full h-14 rounded-2xl bg-primary text-primary-foreground font-semibold text-[16px] shadow-[var(--shadow-soft)] flex items-center justify-center gap-2 active:scale-[0.99]"
          >
            <Mic className="w-5 h-5" />
            {child.name}이의 새 일지 작성
          </button>
        </div>
      </main>
    </div>
  );
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-card border border-border p-3 shadow-[var(--shadow-soft)]">
      <div className="text-[12px] text-muted-foreground">{label}</div>
      <div className="text-[18px] font-bold text-foreground mt-0.5">{value}</div>
    </div>
  );
}
