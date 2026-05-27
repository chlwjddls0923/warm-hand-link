import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { getPolicy } from "@/lib/policy-data";
import { getAnswers } from "@/lib/eligibility-store";
import { showPreparing } from "@/lib/preparing-toast";

export const Route = createFileRoute("/parent/policies/$id/check/result")({
  head: () => ({ meta: [{ title: "확인 결과 — 다온케어" }] }),
  component: EligibilityResult,
});

function EligibilityResult() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const policy = getPolicy(id);
  const a = getAnswers();

  const items = [
    { answer: a.age, note: "정책 대상 연령 범위" },
    { answer: a.registration, note: "신청 자격 충족" },
    { answer: a.income, note: "소득 기준 부합" },
    {
      answer:
        a.otherBenefits.length > 0 ? a.otherBenefits.join(", ") : "해당 없음",
      note: "중복 수령 가능",
    },
  ];

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-warm via-background to-primary-soft/30 flex justify-center font-sans">
      <main className="w-full max-w-[420px] min-h-screen bg-background/60 backdrop-blur-sm flex flex-col pb-32">
        {/* Header */}
        <header className="flex items-center gap-2 px-4 pt-5 pb-3">
          <Link
            to="/parent/policies/$id"
            params={{ id }}
            aria-label="뒤로"
            className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center shadow-[var(--shadow-soft)] shrink-0"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </Link>
          <h1 className="flex-1 text-center text-[15px] font-semibold text-foreground">
            확인 결과
          </h1>
          <div className="w-10 h-10 shrink-0" />
        </header>

        <div className="flex-1 flex flex-col gap-4 px-5">
          {/* Main result */}
          <section className="rounded-2xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground p-5 shadow-[var(--shadow-card)]">
            <div className="text-[40px] leading-none mb-2">🎉</div>
            <h2 className="text-[22px] font-bold leading-snug">
              자격 충족 가능성이 높아요
            </h2>
            <div className="mt-1 text-[13px] text-primary-foreground/85">
              {policy?.title}
            </div>
            <p className="mt-3 text-[14px] text-primary-foreground/95 leading-relaxed">
              📋 답변하신 4가지 항목이 모두 신청 자격에 부합해요
            </p>
          </section>

          {/* Confirmed answers */}
          <section className="rounded-2xl bg-card border border-border p-4">
            <div className="text-[14px] font-bold text-foreground mb-3">
              📝 확인 내용
            </div>
            <ul className="flex flex-col gap-2.5">
              {items.map((it, i) => (
                <li key={i} className="flex gap-2.5 items-start">
                  <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    ✓
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="text-[14px] text-foreground font-medium leading-snug">
                      {it.answer}
                    </div>
                    <div className="text-[12px] text-muted-foreground mt-0.5">
                      {it.note}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Disclaimer */}
          <section className="rounded-2xl bg-yellow-50 border border-yellow-200 p-3.5">
            <div className="text-[13px] text-yellow-900 leading-relaxed">
              ⚠️ 이 결과는 입력하신 정보를 기반으로 한 예상 자격이에요.
              실제 신청 시 동주민센터에서 추가 서류 확인 후 최종 결정됩니다.
            </div>
          </section>

          {/* Next steps */}
          <section className="rounded-2xl bg-warm border border-border/60 p-4">
            <div className="text-[14px] font-bold text-foreground mb-1">
              💡 다음 단계
            </div>
            <p className="text-[13px] text-muted-foreground mb-3">
              다음 단계로 무엇을 도와드릴까요?
            </p>
            <div className="flex flex-col gap-2">
              <Link
                to="/parent/policies/$id"
                params={{ id }}
                className="rounded-2xl bg-primary text-primary-foreground p-3.5 text-[14px] font-semibold text-left active:scale-[0.99] transition"
              >
                📋 신청 방법 자세히 보기
              </Link>
              <button
                type="button"
                onClick={() => showPreparing("동주민센터 문의")}
                className="rounded-2xl bg-card border border-border text-foreground p-3.5 text-[14px] font-semibold text-left active:scale-[0.99] transition"
              >
                📞 동주민센터에 문의하기
              </button>
            </div>
          </section>
        </div>

        {/* Sticky bottom */}
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[420px] bg-background/95 backdrop-blur border-t border-border px-5 py-3 flex gap-2">
          <button
            type="button"
            onClick={() => navigate({ to: "/parent/policies/$id/check", params: { id } })}
            className="flex-1 h-12 rounded-2xl border border-border bg-card text-foreground text-[14px] font-semibold active:scale-[0.99] transition"
          >
            다시 확인하기
          </button>
          <Link
            to="/parent/policies/$id"
            params={{ id }}
            className="flex-1 h-12 rounded-2xl bg-primary text-primary-foreground text-[14px] font-semibold active:scale-[0.99] transition flex items-center justify-center"
          >
            확인 완료
          </Link>
        </div>
      </main>
    </div>
  );
}
