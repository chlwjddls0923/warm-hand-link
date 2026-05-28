import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Search,
  ChevronRight,
  Plus,
  NotebookPen,
  BarChart3,
  Bell,
  Settings,
  Home,
  ArrowLeft,
} from "lucide-react";
import { useMemo, useState } from "react";
import { CATEGORY_META, useInbox } from "@/lib/parent-note-store";
import { showPreparing } from "@/lib/preparing-toast";

export const Route = createFileRoute("/worker/journals/")({
  head: () => ({
    meta: [
      { title: "일지 목록 — 다온케어" },
      { name: "description", content: "담당 아동의 일지 목록을 확인하세요." },
    ],
  }),
  component: WorkerJournals,
});

type Child = {
  id: string;
  name: string;
  age: number;
  lastDate: string;
  preview: string;
};

const CHILDREN: Child[] = [
  {
    id: "minjun",
    name: "이민준",
    age: 7,
    lastDate: "2026.05.23",
    preview: "오늘은 미술 활동에서 색칠을 끝까지 집중해서 완성했어요.",
  },
  {
    id: "seoa",
    name: "박서아",
    age: 5,
    lastDate: "2026.05.22",
    preview: "점심 식사 시간에 새로운 반찬도 한 입 먹어 보았어요.",
  },
  {
    id: "doyun",
    name: "김도윤",
    age: 9,
    lastDate: "2026.05.21",
    preview: "친구와 블록 놀이를 하며 차례 지키기를 잘 했어요.",
  },
  {
    id: "harin",
    name: "정하린",
    age: 6,
    lastDate: "2026.05.20",
    preview: "산책 중 새 소리를 듣고 손가락으로 가리키며 표현했어요.",
  },
];

function WorkerJournals() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const inbox = useInbox();

  const today = useMemo(() => {
    const d = new Date();
    return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`;
  }, []);

  const filtered = CHILDREN.filter((c) => c.name.includes(q.trim()));

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-warm via-background to-primary-soft/30 flex justify-center font-sans">
      <main className="relative w-full max-w-[420px] min-h-screen bg-background/60 backdrop-blur-sm shadow-[var(--shadow-card)] flex flex-col pb-24">
        {/* Header */}
        <header className="px-5 pt-5 pb-3">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              aria-label="역할 선택으로"
              className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center shadow-[var(--shadow-soft)] shrink-0"
            >
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </Link>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-muted-foreground">{today}</p>
              <h1 className="mt-0.5 text-[20px] font-bold text-foreground tracking-tight truncate">
                안녕하세요, <span className="text-primary">명은경 선생님</span>
              </h1>
            </div>
          </div>
        </header>

        {/* Parent notes inbox */}
        {inbox.length > 0 && (
          <section className="px-5 mb-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[14px] font-semibold text-foreground">
                📬 오늘 받은 보호자 메모
              </span>
              <button
                type="button"
                onClick={() => showPreparing("보호자 메모 전체 보기")}
                className="text-[12px] text-primary font-medium"
              >
                전체 보기 →
              </button>
            </div>
            <ul className="flex flex-col gap-2">
              {inbox.slice(0, 3).map((n) => {
                const meta = CATEGORY_META[n.category];
                return (
                  <li key={n.id}>
                    <button
                      type="button"
                      onClick={() =>
                        navigate({
                          to: "/worker/children/$childId",
                          params: { childId: n.childId },
                        })
                      }
                      className="w-full flex items-center gap-3 p-3 rounded-2xl bg-card border border-border text-left active:scale-[0.99] transition"
                    >
                      <div className="w-9 h-9 rounded-full bg-primary-soft flex items-center justify-center text-[18px] shrink-0">
                        {meta.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[11px] text-muted-foreground">
                          {n.parentLabel}
                        </div>
                        <p className="text-[14px] text-foreground line-clamp-1">
                          {n.content}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <span className="text-[11px] text-muted-foreground">
                          {n.time}
                        </span>
                        {n.unread && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-primary text-primary-foreground">
                            NEW
                          </span>
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {/* Search */}
        <div className="px-5">
          <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-card border border-border shadow-[var(--shadow-soft)]">
            <Search className="w-5 h-5 text-muted-foreground shrink-0" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="아동 이름으로 검색"
              className="flex-1 bg-transparent outline-none text-[16px] placeholder:text-muted-foreground"
            />
          </div>
        </div>

        {/* List */}
        <section className="px-5 mt-4 flex flex-col gap-2">

          <p className="text-sm font-medium text-muted-foreground">
            담당 아동 {filtered.length}명
          </p>

          {filtered.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() =>
                navigate({
                  to: "/worker/children/$childId",
                  params: { childId: c.id },
                })
              }
              className="group flex items-center gap-3 p-3 rounded-2xl bg-card border border-border shadow-[var(--shadow-card)] text-left transition-all active:scale-[0.99] hover:border-primary/40"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary-soft text-primary flex items-center justify-center shrink-0 font-bold text-[16px]">
                {c.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[16px] font-semibold text-foreground">
                    {c.name}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    만 {c.age}세
                  </span>
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  마지막 일지 · {c.lastDate}
                </div>
                <p className="mt-1.5 text-sm text-foreground/80 line-clamp-1">
                  {c.preview}
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0 transition-transform group-hover:translate-x-0.5" />
            </button>
          ))}

          {filtered.length === 0 && (
            <div className="text-center text-sm text-muted-foreground py-10">
              검색 결과가 없어요.
            </div>
          )}
        </section>

        {/* Floating action button — extended FAB */}
        <Link
          to="/worker/journals/new"
          aria-label="새 일지 작성"
          className="absolute right-5 bottom-24 h-14 pl-4 pr-5 rounded-full bg-primary text-primary-foreground flex items-center gap-2 shadow-[var(--shadow-soft)] transition-all active:scale-95 hover:brightness-105"
        >
          <Plus className="w-6 h-6" strokeWidth={2.6} />
          <span className="text-[15px] font-semibold">새 일지</span>
        </Link>

        {/* Bottom tab bar */}
        <nav className="absolute bottom-0 left-0 right-0 bg-card/95 backdrop-blur border-t border-border">
          <ul className="grid grid-cols-5">
            <TabItem icon={<NotebookPen className="w-5 h-5" />} label="일지" active />
            <TabItem icon={<BarChart3 className="w-5 h-5" />} label="통계" onClick={() => showPreparing("통계")} />
            <TabItem
              icon={<Home className="w-5 h-5" />}
              label="홈"
              onClick={() => navigate({ to: "/home" })}
            />
            <TabItem icon={<Bell className="w-5 h-5" />} label="알림" onClick={() => showPreparing("알림")} />
            <TabItem icon={<Settings className="w-5 h-5" />} label="설정" onClick={() => showPreparing("설정")} />
          </ul>
        </nav>
      </main>
    </div>
  );
}

function TabItem({
  icon,
  label,
  active = false,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        className={`w-full flex flex-col items-center gap-1 py-3 text-xs ${
          active ? "text-primary font-semibold" : "text-muted-foreground"
        }`}
      >
        {icon}
        {label}
      </button>
    </li>
  );
}
