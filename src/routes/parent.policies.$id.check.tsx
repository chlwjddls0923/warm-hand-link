import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, X } from "lucide-react";
import { useState } from "react";
import { getPolicy } from "@/lib/policy-data";
import {
  AGE_OPTIONS,
  DEFAULT_ANSWERS,
  INCOME_OPTIONS,
  OTHER_BENEFIT_OPTIONS,
  REGISTRATION_OPTIONS,
  setAnswers,
  type EligibilityAnswers,
} from "@/lib/eligibility-store";

export const Route = createFileRoute("/parent/policies/$id/check")({
  head: () => ({ meta: [{ title: "자격 확인하기 — 다온케어" }] }),
  component: EligibilityWizard,
});

function EligibilityWizard() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const policy = getPolicy(id);
  const [step, setStep] = useState(1);
  const [answers, setLocal] = useState<EligibilityAnswers>({ ...DEFAULT_ANSWERS });

  const totalSteps = 4;

  const canNext = (() => {
    if (step === 1) return !!answers.age;
    if (step === 2) return !!answers.registration;
    if (step === 3) return !!answers.income;
    if (step === 4) return answers.otherBenefits.length > 0;
    return false;
  })();

  const onNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      setAnswers(answers);
      navigate({ to: "/parent/policies/$id/check/result", params: { id } });
    }
  };

  const toggleBenefit = (b: string) => {
    setLocal((prev) => ({
      ...prev,
      otherBenefits: prev.otherBenefits.includes(b)
        ? prev.otherBenefits.filter((x) => x !== b)
        : [...prev.otherBenefits, b],
    }));
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-warm via-background to-primary-soft/30 flex justify-center font-sans">
      <main className="w-full max-w-[420px] min-h-screen bg-background/60 backdrop-blur-sm flex flex-col pb-32">
        {/* Header */}
        <header className="flex items-center gap-2 px-4 pt-5 pb-3">
          <button
            type="button"
            onClick={() => (step > 1 ? setStep(step - 1) : navigate({ to: "/parent/policies/$id", params: { id } }))}
            aria-label="뒤로"
            className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center shadow-[var(--shadow-soft)] shrink-0"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div className="flex-1 text-center">
            <div className="text-[11px] text-muted-foreground">자격 확인</div>
            <div className="text-[13px] font-semibold text-foreground truncate">
              {policy?.title ?? "정책"}
            </div>
          </div>
          <Link
            to="/parent/policies/$id"
            params={{ id }}
            aria-label="닫기"
            className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center shadow-[var(--shadow-soft)] shrink-0"
          >
            <X className="w-5 h-5 text-foreground" />
          </Link>
        </header>

        {/* Progress */}
        <div className="px-5 mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[12px] font-semibold text-primary">
              {step} / {totalSteps}
            </span>
            <span className="text-[12px] text-muted-foreground">
              {Math.round((step / totalSteps) * 100)}%
            </span>
          </div>
          <div className="h-2 rounded-full bg-primary-soft overflow-hidden">
            <div
              className="h-full bg-primary transition-all"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-4 px-5">
          {step === 1 && (
            <StepBlock
              question="지호의 만 나이는 어떻게 되시나요?"
              note="정책 대상 연령을 확인하기 위해 필요해요"
            >
              <RadioList
                options={AGE_OPTIONS}
                value={answers.age}
                onChange={(v) => setLocal({ ...answers, age: v })}
              />
            </StepBlock>
          )}

          {step === 2 && (
            <StepBlock
              question="지호의 장애 등록 상태는 어떻게 되시나요?"
              note="주민센터에 등록된 장애 정보를 기준으로 알려주세요"
            >
              <RadioList
                options={REGISTRATION_OPTIONS}
                value={answers.registration}
                onChange={(v) => setLocal({ ...answers, registration: v })}
              />
            </StepBlock>
          )}

          {step === 3 && (
            <StepBlock
              question="가구의 월평균 소득이 어느 정도이신가요?"
              note="건강보험료 납부액으로 자동 확인할 수도 있어요. 정확한 금액은 아니어도 괜찮아요."
            >
              <RadioList
                options={INCOME_OPTIONS}
                value={answers.income}
                onChange={(v) => setLocal({ ...answers, income: v })}
              />
            </StepBlock>
          )}

          {step === 4 && (
            <StepBlock
              question="지호는 이미 다른 수당을 받고 있나요?"
              note="장애인연금 등 다른 수당과 중복 수령이 어려운 경우가 있어요"
            >
              <div className="flex flex-col gap-2">
                {OTHER_BENEFIT_OPTIONS.map((opt) => {
                  const checked = answers.otherBenefits.includes(opt);
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => toggleBenefit(opt)}
                      className={`w-full text-left rounded-2xl border p-3.5 text-[14px] flex items-center gap-3 transition ${
                        checked
                          ? "border-primary bg-primary-soft text-foreground"
                          : "border-border bg-card text-foreground/90"
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-md border flex items-center justify-center text-[12px] shrink-0 ${
                          checked
                            ? "bg-primary border-primary text-primary-foreground"
                            : "border-border bg-card"
                        }`}
                      >
                        {checked ? "✓" : ""}
                      </span>
                      <span className="flex-1">{opt}</span>
                    </button>
                  );
                })}
              </div>
            </StepBlock>
          )}
        </div>

        {/* Sticky bottom */}
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[420px] bg-background/95 backdrop-blur border-t border-border px-5 py-3 flex gap-2">
          {step > 1 && (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="flex-1 h-12 rounded-2xl border border-border bg-card text-foreground text-[14px] font-semibold active:scale-[0.99] transition"
            >
              이전
            </button>
          )}
          <button
            type="button"
            disabled={!canNext}
            onClick={onNext}
            className={`flex-[2] h-12 rounded-2xl text-[14px] font-semibold transition active:scale-[0.99] ${
              canNext
                ? "bg-primary text-primary-foreground"
                : "bg-primary/40 text-primary-foreground/80 cursor-not-allowed"
            }`}
          >
            {step < 4 ? "다음" : "결과 보기"}
          </button>
        </div>
      </main>
    </div>
  );
}

function StepBlock({
  question,
  note,
  children,
}: {
  question: string;
  note: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3">
      <div>
        <h2 className="text-[20px] font-bold text-foreground leading-snug">
          {question}
        </h2>
        <p className="mt-1.5 text-[13px] text-muted-foreground leading-relaxed">
          {note}
        </p>
      </div>
      {children}
    </section>
  );
}

function RadioList({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      {options.map((opt) => {
        const selected = value === opt;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`w-full text-left rounded-2xl border p-3.5 text-[14px] flex items-center gap-3 transition ${
              selected
                ? "border-primary bg-primary-soft text-foreground"
                : "border-border bg-card text-foreground/90"
            }`}
          >
            <span
              className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                selected ? "border-primary" : "border-border"
              }`}
            >
              {selected && <span className="w-2.5 h-2.5 rounded-full bg-primary" />}
            </span>
            <span className="flex-1">{opt}</span>
          </button>
        );
      })}
    </div>
  );
}
