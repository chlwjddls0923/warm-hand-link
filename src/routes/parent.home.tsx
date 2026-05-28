import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Bell,
  Home,
  BookOpen,
  ClipboardList,
  FileText,
  Settings,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  PenLine,
  ArrowLeftRight,
} from "lucide-react";
import { CATEGORY_META, useMyNote } from "@/lib/parent-note-store";
import { FEATURED_POLICY_ID, getPolicy, POLICY_CATEGORY_META } from "@/lib/policy-data";
import { showPreparing } from "@/lib/preparing-toast";

export const Route = createFileRoute("/parent/home")({
  head: () => ({
    meta: [
      { title: "보호자 홈 — 다온케어" },
      {
        name: "description",
        content: "자녀의 오늘과 성장 리포트를 따뜻하게 받아보세요.",
      },
    ],
  }),
  component: ParentHome,
});

function ParentHome() {
  const navigate = useNavigate();
  const myNote = useMyNote();


  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-warm via-background to-primary-soft/30 flex justify-center font-sans">
      <main className="w-full max-w-[420px] min-h-screen bg-background/60 backdrop-blur-sm shadow-[var(--shadow-card)] flex flex-col pb-24">
        {/* Header */}
        <header className="flex items-center gap-2 px-4 pt-5 pb-3">
          <Link
            to="/"
            aria-label="역할 선택으로"
            className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center shadow-[var(--shadow-soft)] shrink-0"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </Link>
          <div className="flex-1 text-center px-1 min-w-0">
            <p className="text-[15px] font-medium text-foreground truncate">
              안녕하세요, <span className="font-semibold">지호 어머님</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => showPreparing("알림")}
            className="relative w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center shadow-[var(--shadow-soft)] shrink-0"
            aria-label="알림"
          >
            <Bell className="w-5 h-5 text-foreground" />
            <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-destructive" />
          </button>
        </header>

        <div className="flex-1 flex flex-col gap-3 px-5">
          {/* Greeting card */}
          <section className="rounded-2xl bg-warm border border-border/60 p-4 shadow-[var(--shadow-soft)]">
            <p className="text-[18px] leading-snug font-semibold text-foreground">
              오늘도 좋은 하루 보내고 계신가요? 🌿
            </p>
            <p className="text-[15px] text-muted-foreground mt-1">
              지호의 오늘이 도착했어요.
            </p>
          </section>

          {/* Today's one-line */}
          <section className="rounded-2xl bg-card border border-border p-4 shadow-[var(--shadow-card)]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[14px] font-semibold text-primary">
                📬 오늘 받은 한 줄
              </span>
            </div>

            <div className="flex items-end gap-2.5">
              <div className="w-9 h-9 rounded-full bg-primary-soft flex items-center justify-center shrink-0 text-primary font-bold">
                명
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[12px] text-muted-foreground mb-1 ml-1">
                  명은경 선생님 · 오후 3:42
                </div>
                <div className="rounded-2xl rounded-bl-md bg-[var(--preview-bubble)] px-4 py-3 text-[15.5px] leading-relaxed text-foreground">
                  [다온케어] 오늘 지호는 미술 활동에서 20분 집중! 또래와
                  손도 잡았어요 🌱
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => showPreparing("오늘 일지 자세히 보기")}
              className="mt-3 text-[14px] text-primary font-semibold flex items-center gap-1 hover:underline"
            >
              오늘 일지 자세히 보기
              <ArrowRight className="w-4 h-4" />
            </button>
          </section>

          {/* Weekly digest */}
          <section className="rounded-2xl bg-card border border-border p-4 shadow-[var(--shadow-card)]">
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-semibold text-foreground">
                📅 이번 주 다이제스트
              </span>
              <span className="text-[12px] text-muted-foreground">
                5월 18일 - 5월 24일
              </span>
            </div>

            <ul className="mt-2 space-y-1.5 text-[15px] text-foreground">
              <li className="flex items-center gap-2">
                <span className="text-primary">✅</span> 미술 활동 4회 참여
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary">✅</span> 또래 상호작용 2회
                시도
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary">✅</span> 새로운 음식 1가지
                시도
              </li>
            </ul>

            <button
              type="button"
              onClick={() => showPreparing("주간 리포트")}
              className="mt-3 text-[14px] text-primary font-semibold flex items-center gap-1 hover:underline"
            >
              주간 리포트 보기
              <ArrowRight className="w-4 h-4" />
            </button>
          </section>

          {/* ⏸ 묶음 D 보류 (교수님 피드백 2025-05-27) — 복원 시 주석 해제 */}
          {/* Featured policy
          {(() => {
            const featured = getPolicy(FEATURED_POLICY_ID);
            if (!featured) return null;
            const meta = POLICY_CATEGORY_META[featured.category];
            return (
              <section className="rounded-2xl bg-warm border border-border/60 p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[14px] font-semibold text-foreground">
                    📌 이번 주 추천 정책
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate({ to: "/parent/policies" })}
                    className="text-[12px] text-primary font-semibold hover:underline"
                  >
                    더보기 →
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    navigate({
                      to: "/parent/policies/$id",
                      params: { id: featured.id },
                    })
                  }
                  className="w-full rounded-xl bg-card border border-border p-3 text-left active:scale-[0.99] transition flex items-start gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary-soft flex items-center justify-center text-[20px] shrink-0">
                    {meta.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <div className="text-[15px] font-bold text-foreground">
                        {featured.title}
                      </div>
                      {featured.isDeadlineSoon && (
                        <span className="px-1.5 py-0.5 rounded-md bg-destructive text-destructive-foreground text-[10px] font-bold">
                          마감 임박
                        </span>
                      )}
                    </div>
                    <p className="text-[13px] text-muted-foreground line-clamp-1 mt-0.5">
                      {featured.summary}
                    </p>
                    {featured.isDeadlineSoon && (
                      <div className="text-[12px] text-destructive font-medium mt-1">
                        {featured.metaDeadline}
                      </div>
                    )}
                  </div>
                </button>
              </section>
            );
          })()}
          */}

          {/* Quarterly report — HERO */}
          <section className="rounded-3xl bg-gradient-to-br from-primary via-primary to-primary/85 text-primary-foreground p-5 shadow-[var(--shadow-card)] relative overflow-hidden">
            <div className="absolute -right-6 -top-6 w-32 h-32 rounded-full bg-primary-foreground/10 blur-2xl" />
            <div className="absolute -left-4 -bottom-8 w-28 h-28 rounded-full bg-primary-foreground/5 blur-2xl" />

            <div className="relative">
              <div className="flex items-center justify-between mb-2">
                <div className="inline-flex items-center gap-1.5 text-[13px] font-medium text-primary-foreground/85">
                  <Sparkles className="w-3.5 h-3.5" />
                  분기 성장 리포트
                </div>
                <span className="px-2 py-0.5 rounded-full bg-primary-foreground text-primary text-[11px] font-bold tracking-wide">
                  NEW
                </span>
              </div>

              <h2 className="text-[22px] font-bold leading-tight">
                2026년 2분기
                <br />
                성장 리포트
              </h2>
              <p className="text-[14px] text-primary-foreground/85 mt-0.5">
                4월 - 6월
              </p>

              <p className="mt-3 text-[15px] leading-relaxed text-primary-foreground/95">
                지호의 3개월이 데이터로
                <br />
                정리되었어요.
              </p>

              <button
                type="button"
                onClick={() =>
                  navigate({ to: "/parent/report/$quarter", params: { quarter: "2026-q2" } })
                }
                className="mt-4 w-full flex items-center justify-center gap-2 bg-primary-foreground text-primary font-semibold py-3.5 rounded-2xl shadow-[var(--shadow-soft)] active:scale-[0.98] transition"
              >
                리포트 열기
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>

          {/* Two-way note */}
          {myNote ? (
            <button
              type="button"
              onClick={() => navigate({ to: "/parent/note/new" })}
              className="rounded-2xl bg-card border border-primary/30 p-3 text-left active:scale-[0.99] transition"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[13px] font-semibold text-primary">
                  ✅ 오늘 보낸 한 줄
                </span>
                <span className="text-[11px] text-muted-foreground">
                  {myNote.time}
                </span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[18px] leading-none mt-0.5">
                  {CATEGORY_META[myNote.category].icon}
                </span>
                <p className="flex-1 text-[14px] text-foreground leading-relaxed line-clamp-2">
                  {myNote.content}
                </p>
              </div>
              <div className="mt-2 text-[12px] text-primary font-medium">
                수정하기 →
              </div>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate({ to: "/parent/note/new" })}
              className="rounded-2xl bg-card border border-dashed border-primary/40 p-3 flex items-center gap-3 text-left active:scale-[0.99] transition"
            >
              <div className="w-10 h-10 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
                <PenLine className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="text-[15px] font-semibold text-foreground">
                  이번 주 명은경 선생님께 한 줄 남기기
                </div>
                <div className="text-[13px] text-muted-foreground mt-0.5">
                  작은 인사도 큰 힘이 돼요
                </div>
              </div>
            </button>
          )}
        </div>

        {/* Demo notice */}
        <div className="px-5 pb-2 text-center">
          <p className="text-[11px] text-muted-foreground">
            💡 '역할 전환' 메뉴는 시연용으로, 실제 서비스에는 포함되지 않습니다
          </p>
        </div>

        {/* Bottom tab bar */}
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[420px] bg-background/95 backdrop-blur border-t border-border flex items-stretch h-16 px-1">
          <TabItem icon={<Home className="w-5 h-5" />} label="홈" active />
          <TabItem icon={<BookOpen className="w-5 h-5" />} label="일지" onClick={() => showPreparing("일지")} />
          <TabItem
            icon={<ArrowLeftRight className="w-5 h-5" />}
            label="역할 전환"
            onClick={() => navigate({ to: "/home" })}
          />
          {/* ⏸ 묶음 D 보류 (교수님 피드백 2025-05-27) — 복원 시 주석 해제
          <TabItem icon={<ClipboardList className="w-5 h-5" />} label="정책" onClick={() => navigate({ to: "/parent/policies" })} />
          */}
          <TabItem icon={<FileText className="w-5 h-5" />} label="리포트" onClick={() => showPreparing("리포트")} />
          <TabItem icon={<Settings className="w-5 h-5" />} label="설정" onClick={() => showPreparing("설정")} />
        </nav>
      </main>
    </div>
  );
}

function TabItem({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex-1 flex flex-col items-center justify-center gap-0.5 ${
        active ? "text-primary" : "text-muted-foreground"
      }`}
    >
      {icon}
      <span className="text-[11px] font-medium">{label}</span>
    </button>
  );
}
