import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Share2 } from "lucide-react";
import { getPolicy, POLICY_CATEGORY_META } from "@/lib/policy-data";
import { showPreparing } from "@/lib/preparing-toast";

export const Route = createFileRoute("/parent/policies/$id")({
  head: () => ({
    meta: [{ title: "정책 상세 — 다온케어" }],
  }),
  component: PolicyDetail,
});

function PolicyDetail() {
  const { id } = Route.useParams();
  const isCheckRoute = useRouterState({
    select: (state) => state.location.pathname.startsWith(`/parent/policies/${id}/check`),
  });
  const policy = getPolicy(id);

  if (isCheckRoute) {
    return <Outlet />;
  }

  if (!policy) {
    return (
      <div className="min-h-screen flex items-center justify-center text-foreground">
        정책을 찾을 수 없어요
      </div>
    );
  }

  const meta = POLICY_CATEGORY_META[policy.category];

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-warm via-background to-primary-soft/30 flex justify-center font-sans">
      <main className="w-full max-w-[420px] min-h-screen bg-background/60 backdrop-blur-sm flex flex-col pb-32">
        {/* Header */}
        <header className="flex items-center gap-2 px-4 pt-5 pb-3">
          <Link
            to="/parent/policies"
            aria-label="뒤로"
            className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center shadow-[var(--shadow-soft)] shrink-0"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </Link>
          <h1 className="flex-1 text-center text-[15px] font-semibold text-foreground">
            정책 상세
          </h1>
          <button
            type="button"
            onClick={() => showPreparing("공유하기")}
            className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center shadow-[var(--shadow-soft)] shrink-0"
            aria-label="공유"
          >
            <Share2 className="w-5 h-5 text-foreground" />
          </button>
        </header>

        <div className="flex-1 flex flex-col gap-4 px-5">
          {/* Policy header card */}
          <section className="rounded-2xl bg-primary-soft border border-primary/20 p-4">
            <div className="text-[12px] font-medium text-primary mb-1">
              {meta.icon} {meta.label}
            </div>
            <div className="flex items-center gap-1.5 flex-wrap mb-1.5">
              <h2 className="text-[20px] font-bold text-foreground">
                {policy.title}
              </h2>
              {policy.isNew && (
                <span className="px-1.5 py-0.5 rounded-md bg-primary text-primary-foreground text-[10px] font-bold tracking-wide">
                  NEW
                </span>
              )}
              {policy.isDeadlineSoon && (
                <span className="px-1.5 py-0.5 rounded-md bg-destructive text-destructive-foreground text-[10px] font-bold tracking-wide">
                  마감 임박
                </span>
              )}
            </div>
            <p className="text-[14px] text-foreground/80 leading-relaxed">
              {policy.summary}
            </p>
          </section>

          {/* ⏸ 묶음 E 보류 (교수님 피드백 2025-05-27) — 복원 시 주석 해제 */}
          {/* Eligibility check CTA
          <Link
            to="/parent/policies/$id/check"
            params={{ id: policy.id }}
            className="rounded-2xl bg-primary text-primary-foreground p-4 flex items-center gap-3 text-left active:scale-[0.99] transition shadow-[var(--shadow-card)]"
          >
            <div className="text-[26px] shrink-0">🎯</div>
            <div className="flex-1 min-w-0">
              <div className="text-[15px] font-bold mb-0.5">자격 확인하기</div>
              <div className="text-[13px] text-primary-foreground/85">
                5분이면 자격 여부를 확인할 수 있어요
              </div>
            </div>
            <ArrowRight className="w-5 h-5 shrink-0" />
          </Link>
          */}

          <Section title="📋 지원 대상">
            <ul className="space-y-1.5">
              {policy.eligibility.map((e, i) => (
                <li key={i} className="flex gap-2 text-[14px] text-foreground/90">
                  <span className="text-primary">•</span>
                  <span>{e}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="💰 지원 내용">
            <ul className="space-y-1.5">
              {policy.benefits.map((b, i) => (
                <li key={i} className="flex gap-2 text-[14px] text-foreground/90">
                  <span className="text-primary">•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="📝 신청 방법">
            <ol className="space-y-2">
              {policy.applySteps.map((step, i) => (
                <li
                  key={i}
                  className="flex gap-2.5 text-[14px] text-foreground/90"
                >
                  <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <div className="mt-3 pt-3 border-t border-border/60">
              <div className="text-[12px] font-semibold text-muted-foreground mb-1.5">
                필요 서류
              </div>
              <ul className="space-y-1">
                {policy.requiredDocs.map((d, i) => (
                  <li
                    key={i}
                    className="text-[13px] text-foreground/80 flex gap-1.5"
                  >
                    <span className="text-muted-foreground">·</span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </Section>

          <Section title="📞 관련 기관">
            <div className="text-[14px] text-foreground font-semibold">
              {policy.agency.name}
            </div>
            <div className="mt-1.5 flex flex-col gap-1">
              <button
                type="button"
                onClick={() => showPreparing("전화 연결")}
                className="text-[14px] text-primary font-medium text-left hover:underline"
              >
                📞 {policy.agency.phone}
              </button>
              <button
                type="button"
                onClick={() => showPreparing("외부 사이트 이동")}
                className="text-[14px] text-primary font-medium text-left hover:underline"
              >
                🔗 {policy.agency.website}
              </button>
            </div>
          </Section>

          {/* Daon note */}
          <section className="rounded-2xl bg-warm border border-border/60 p-3">
            <div className="text-[13px] font-semibold text-foreground mb-1">
              💡 다온케어의 한 마디
            </div>
            <p className="text-[14px] text-foreground/85 leading-relaxed">
              {policy.daonNote}
            </p>
          </section>
        </div>

        {/* Sticky bottom actions */}
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[420px] bg-background/95 backdrop-blur border-t border-border px-5 py-3 flex gap-2">
          <button
            type="button"
            onClick={() => showPreparing("관심 정책 저장")}
            className="flex-1 h-12 rounded-2xl border border-border bg-card text-foreground text-[14px] font-semibold active:scale-[0.99] transition"
          >
            관심 정책에 저장
          </button>
          <button
            type="button"
            onClick={() => showPreparing("신청 방법 안내")}
            className="flex-1 h-12 rounded-2xl bg-primary text-primary-foreground text-[14px] font-semibold active:scale-[0.99] transition"
          >
            신청 방법 보러가기
          </button>
        </div>
      </main>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl bg-card border border-border p-3">
      <div className="text-[14px] font-bold text-foreground mb-2">{title}</div>
      {children}
    </section>
  );
}
