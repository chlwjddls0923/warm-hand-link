import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ChevronLeft,
  Share2,
  FileDown,
  CalendarPlus,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  LabelList,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { toast } from "sonner";
import { showPreparing } from "@/lib/preparing-toast";

export const Route = createFileRoute("/parent/report/$quarter")({
  head: () => ({
    meta: [{ title: "지호의 2026년 2분기 성장 리포트 — 다온케어" }],
  }),
  component: QuarterReport,
});

const activityData = [
  { month: "4월", hours: 12 },
  { month: "5월", hours: 16 },
  { month: "6월", hours: 19 },
];

const firsts = [
  {
    title: "또래 친구와 손잡기 시도",
    date: "5월 12일 첫 관찰",
    note: "쉬는 시간에 자연스럽게 다가갔어요.",
  },
  {
    title: "20분 이상 집중하기",
    date: "5월 18일 첫 달성",
    note: "미술 활동에서 끝까지 마무리했어요.",
  },
  {
    title: "스스로 신발 신기",
    date: "6월 3일 첫 성공",
    note: "도와달라 하지 않고 혼자 해냈어요.",
  },
  {
    title: "새로운 음식 5가지 시도",
    date: "분기 누적",
    note: "특히 단호박을 좋아하게 됐어요.",
  },
];

const moments = [
  { emoji: "🤝", title: "친구 손을 처음 잡은 날", date: "5월 12일", tone: "from-primary-soft to-warm" },
  { emoji: "👟", title: "혼자 신발 신은 날", date: "6월 3일", tone: "from-warm to-amber-100" },
  { emoji: "🍱", title: "새 반찬을 시도한 점심", date: "5월 20일", tone: "from-primary-soft/70 to-warm" },
];

const stats = [
  { label: "작성된 일지", value: "76", unit: "개" },
  { label: "참여한 활동", value: "24", unit: "회" },
  { label: "또래 상호작용", value: "8", unit: "회" },
  { label: "새로 시도한 것", value: "5", unit: "가지" },
];

function QuarterReport() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-warm via-background to-primary-soft/30 flex justify-center font-sans">
      <main className="w-full max-w-[420px] min-h-screen bg-background/60 backdrop-blur-sm shadow-[var(--shadow-card)] flex flex-col pb-10">
        {/* Sticky header */}
        <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border/60 flex items-center gap-2 px-4 py-3">
          <Link
            to="/parent/home"
            className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center shrink-0"
            aria-label="뒤로가기"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </Link>
          <h1 className="flex-1 text-center text-[15px] font-semibold text-foreground truncate">
            2026년 2분기 성장 리포트
          </h1>
          <button
            type="button"
            onClick={() => toast("공유 링크를 복사했어요")}
            className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center shrink-0"
            aria-label="공유"
          >
            <Share2 className="w-4.5 h-4.5 text-foreground" />
          </button>
        </header>

        <div className="flex flex-col gap-4 px-5 pt-4">
          {/* Cover */}
          <section className="rounded-3xl bg-gradient-to-br from-warm via-primary-soft to-primary/85 text-foreground px-5 py-4 shadow-[var(--shadow-card)] relative overflow-hidden">
            <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-primary/15 blur-2xl" />
            <div className="relative">
              <div className="inline-flex items-center gap-1.5 text-[12px] font-medium text-primary bg-background/80 px-2.5 py-0.5 rounded-full mb-1.5">
                <Sparkles className="w-3 h-3" />
                Quarterly Report
              </div>
              <h2 className="text-[22px] font-bold leading-[1.1] tracking-tight">
                지호의 2026년 2분기
              </h2>
              <p className="text-[12.5px] text-foreground/85 mt-0.5">
                4월 1일 - 6월 30일
              </p>
              <p className="text-[14px] text-foreground mt-2 leading-snug font-medium">
                지호의 3개월이 이렇게 지나갔어요 🌿
              </p>
              <p className="text-[11.5px] text-foreground/80 mt-1.5">
                작성자 · 명은경 선생님
              </p>
            </div>
          </section>

          {/* Activity bar chart */}
          <section className="rounded-2xl bg-card border border-border p-4 shadow-[var(--shadow-card)]">
            <div className="text-[12px] font-semibold text-primary mb-1">
              📈 활동 참여도
            </div>
            <h3 className="text-[18px] font-bold text-foreground leading-snug">
              활동 참여 시간이 늘었어요
            </h3>
            <p className="text-[13.5px] text-muted-foreground mt-1">
              이번 분기 동안 점점 더 오래 머물 수 있게 됐어요.
            </p>

            <div className="h-44 mt-3 -ml-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={activityData} margin={{ top: 24, right: 8, bottom: 0, left: 0 }}>
                  <defs>
                    <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--primary)" stopOpacity={1} />
                      <stop offset="100%" stopColor="var(--primary)" stopOpacity={0.55} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 13, fill: "var(--muted-foreground)" }}
                  />
                  <YAxis hide domain={[0, 24]} />
                  <Bar dataKey="hours" radius={[12, 12, 4, 4]} barSize={36}>
                    {activityData.map((_, i) => (
                      <Cell key={i} fill="url(#barGrad)" />
                    ))}
                    <LabelList
                      dataKey="hours"
                      position="top"
                      formatter={(v: number) => `${v}h`}
                      style={{ fontSize: 13, fontWeight: 600, fill: "var(--primary)" }}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-2 rounded-xl bg-primary-soft/60 px-3 py-2 text-[13px] text-foreground">
              지난 분기 대비 <span className="font-semibold text-primary">+5.3시간</span> · 총{" "}
              <span className="font-semibold">47시간</span>
            </div>
          </section>

          {/* Firsts */}
          <section>
            <div className="text-[12px] font-semibold text-primary mb-1 px-1">
              🎯 새롭게 할 수 있게 된 것
            </div>
            <h3 className="text-[18px] font-bold text-foreground leading-snug px-1">
              이번 분기에 처음 한 일들
            </h3>
            <p className="text-[13.5px] text-muted-foreground mt-1 mb-2 px-1">
              작은 시작들이 모여 큰 변화가 됐어요.
            </p>

            <ul className="flex flex-col gap-1.5">
              {firsts.map((f) => (
                <li
                  key={f.title}
                  className="rounded-2xl bg-card border border-border p-3 shadow-[var(--shadow-soft)] flex gap-3"
                >
                  <div className="w-9 h-9 rounded-xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-[15.5px] font-semibold text-foreground leading-snug">
                        ✨ {f.title}
                      </p>
                    </div>
                    <p className="text-[12px] text-primary mt-0.5">{f.date}</p>
                    <p className="text-[13px] text-muted-foreground mt-1.5 leading-relaxed">
                      “{f.note}” — 명은경 선생님
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Memorable moments — horizontal scroll */}
          <section>
            <div className="text-[12px] font-semibold text-primary mb-1 px-1">
              📸 기억에 남는 순간
            </div>
            <h3 className="text-[18px] font-bold text-foreground leading-snug px-1">
              이번 분기의 빛나는 순간
            </h3>
            <p className="text-[13.5px] text-muted-foreground mt-1 mb-2 px-1">
              선생님이 골라주신 3가지 장면
            </p>

            <div className="-mx-5 px-5 overflow-x-auto">
              <div className="flex gap-3 pb-2">
                {moments.map((m) => (
                  <div
                    key={m.title}
                    className="w-44 shrink-0 rounded-2xl bg-card border border-border overflow-hidden shadow-[var(--shadow-card)]"
                  >
                    <div
                      className={`h-28 bg-gradient-to-br ${m.tone} flex items-center justify-center text-5xl`}
                    >
                      {m.emoji}
                    </div>
                    <div className="p-3">
                      <p className="text-[14px] font-semibold text-foreground leading-snug">
                        {m.title}
                      </p>
                      <p className="text-[12px] text-muted-foreground mt-1">
                        {m.date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Stats grid */}
          <section>
            <div className="text-[12px] font-semibold text-primary mb-1 px-1">
              📊 작은 변화들
            </div>
            <h3 className="text-[18px] font-bold text-foreground leading-snug px-1 mb-2">
              숫자로 보는 3개월
            </h3>

            <div className="grid grid-cols-2 gap-2">

              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl bg-card border border-border p-3 shadow-[var(--shadow-soft)]"
                >
                  <p className="text-[12.5px] text-muted-foreground">
                    {s.label}
                  </p>
                  <p className="mt-1 text-foreground">
                    <span className="text-[26px] font-bold text-primary leading-none">
                      {s.value}
                    </span>
                    <span className="ml-1 text-[13px] text-muted-foreground">
                      {s.unit}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Teacher letter */}
          <section className="rounded-3xl bg-warm border border-border/70 p-5 shadow-[var(--shadow-soft)] relative">
            <div className="text-[12px] font-semibold text-primary mb-2">
              💬 선생님의 메시지
            </div>
            <p className="text-[16px] font-semibold text-foreground mb-2">
              지호 어머님께,
            </p>
            <p className="text-[15px] leading-[1.7] text-foreground/85 whitespace-pre-line">
              {`이번 분기 동안 지호가 보여준 변화가 정말 인상 깊었어요. 특히 5월 중순부터 또래 친구에게 먼저 다가가려는 모습이 자주 보였습니다.

작은 시도들이 쌓여 큰 변화가 되고 있어요. 다음 분기에는 함께 산책 그룹 활동도 시도해 볼 예정입니다.

항상 응원해 주셔서 감사합니다.`}
            </p>
            <div className="mt-4 text-right">
              <p className="text-[14px] font-semibold text-foreground">
                — 명은경 선생님
              </p>
              <p className="text-[12px] text-muted-foreground mt-0.5">
                2026년 6월 30일
              </p>
            </div>
          </section>

          {/* Actions */}
          <section className="flex flex-col gap-2 mt-0">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => toast.success("PDF로 저장했어요")}
                className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold py-3.5 rounded-2xl shadow-[var(--shadow-soft)] active:scale-[0.98] transition"
              >
                <FileDown className="w-4.5 h-4.5" />
                PDF 저장
              </button>
              <button
                type="button"
                onClick={() => toast("캘린더에 추가했어요")}
                className="w-full flex items-center justify-center gap-2 bg-card border border-primary/40 text-primary font-semibold py-3.5 rounded-2xl active:scale-[0.98] transition"
              >
                <CalendarPlus className="w-4.5 h-4.5" />
                면담 때 가져가기
              </button>
            </div>
            <p className="text-[12px] text-muted-foreground text-center leading-relaxed mt-1 px-2">
              이 리포트는 지호의 3개월간 명은경 선생님이 기록한
              <br />
              <span className="font-semibold text-foreground/70">76개의 일지</span>를 바탕으로 자동 생성되었어요.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
