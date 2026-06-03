import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Mic, Video, ListChecks, ChevronLeft, ChevronRight } from "lucide-react";
import { showPreparing } from "@/lib/preparing-toast";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/worker/journals/new/")({
  head: () => ({
    meta: [
      { title: "새 일지 작성 — 다온케어" },
      { name: "description", content: "아동의 새 일지를 작성해보세요." },
    ],
  }),
  validateSearch: (search: Record<string, unknown>) => ({
    childId: typeof search.childId === "string" ? search.childId : undefined,
  }),
  component: NewJournal,
});

type ChildOption = {
  id: string;
  name: string;
  age: number;
};

const CHILDREN: ChildOption[] = [
  { id: "minjun", name: "이민준", age: 7 },
  { id: "seoa", name: "박서아", age: 5 },
  { id: "doyun", name: "김도윤", age: 9 },
  { id: "harin", name: "정하린", age: 6 },
];

function NewJournal() {
  const navigate = useNavigate();
  const { childId: childIdFromQuery } = Route.useSearch();
  const presetChild = childIdFromQuery
    ? CHILDREN.find((c) => c.id === childIdFromQuery)
    : undefined;
  const skipChildStep = Boolean(presetChild);
  const [selectedChild, setSelectedChild] = useState<string>(
    presetChild?.id ?? "minjun",
  );
  const [step, setStep] = useState<1 | 2>(skipChildStep ? 2 : 1);

  const selected = CHILDREN.find((c) => c.id === selectedChild)!;

  const handleCardClick = (type: "voice" | "video" | "checklist") => {
    if (type === "voice") {
      navigate({ to: "/worker/journals/new/voice" });
    } else if (type === "video") {
      showPreparing("영상으로 기록");
    } else {
      showPreparing("체크리스트로 기록");
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-warm via-background to-primary-soft/30 flex justify-center font-sans">
      <main className="relative w-full max-w-[420px] min-h-screen bg-background/60 backdrop-blur-sm shadow-[var(--shadow-card)] flex flex-col px-6 pt-6 pb-6">
        {/* Header */}
        <header className="flex items-center gap-2">
          {step === 1 || skipChildStep ? (
            <Link
              to={skipChildStep ? "/worker/children/$childId" : "/worker/journals"}
              params={skipChildStep ? { childId: selected.id } : undefined}
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl hover:bg-muted transition-colors"
              aria-label="뒤로가기"
            >
              <ChevronLeft className="w-5 h-5 text-muted-foreground" />
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl hover:bg-muted transition-colors"
              aria-label="이전 단계"
            >
              <ChevronLeft className="w-5 h-5 text-muted-foreground" />
            </button>
          )}
          <h1 className="text-[22px] font-bold text-foreground tracking-tight">
            새 일지 작성
          </h1>
          {!skipChildStep && (
            <span className="ml-auto text-xs text-muted-foreground">{step}/2</span>
          )}
        </header>

        {step === 1 && (
          <section className="mt-4">
            <h2 className="text-[17px] font-semibold text-foreground">
              어떤 아동의 일지인가요?
            </h2>
            <div className="mt-2">
              <Select
                value={selectedChild}
                onValueChange={(v) => setSelectedChild(v)}
              >
                <SelectTrigger className="w-full h-12 rounded-2xl bg-card border border-border shadow-[var(--shadow-soft)] px-4 text-[16px] focus:ring-1 focus:ring-primary">
                  <SelectValue placeholder="아동을 선택하세요">
                    {selected.name} 만 {selected.age}세
                  </SelectValue>
                </SelectTrigger>
                <SelectContent className="rounded-2xl">
                  {CHILDREN.map((c) => (
                    <SelectItem
                      key={c.id}
                      value={c.id}
                      className="text-[16px] py-2.5 px-3 rounded-xl"
                    >
                      {c.name} 만 {c.age}세
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <button
              type="button"
              onClick={() => setStep(2)}
              className="mt-6 w-full h-12 rounded-2xl bg-primary text-primary-foreground text-[16px] font-semibold shadow-[var(--shadow-soft)] active:scale-[0.99] transition"
            >
              다음
            </button>
          </section>
        )}

        {step === 2 && (
          <div className="mt-4 rounded-2xl bg-warm/60 border border-border/60 px-4 py-3 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">선택한 아동</span>
            <span className="text-sm font-semibold text-foreground">
              {selected.name} · 만 {selected.age}세
            </span>
          </div>
        )}

        {/* Section: 기록 방식 선택 */}
        {step === 2 && (
        <section className="mt-4">
          <h2 className="text-[17px] font-semibold text-foreground">
            어떻게 기록하시겠어요?
          </h2>
          <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
            편한 방식으로 남겨주세요. AI가 일지로 정리해드려요.
          </p>

          <div className="mt-3 flex flex-col gap-2">
            {/* 음성으로 기록 */}
            <button
              type="button"
              onClick={() => handleCardClick("voice")}
              className="group relative flex items-center gap-3 p-3 rounded-2xl bg-card border border-border shadow-[var(--shadow-card)] text-left transition-all active:scale-[0.99] hover:border-primary/40"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary-soft text-primary flex items-center justify-center shrink-1">
                <Mic className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-1">
                <div className="flex items-center gap-2">
                  <span className="text-[16px] font-semibold text-foreground">
                    음성으로 기록
                  </span>
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                    가장 빠른 방법
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  말하면 자동으로 일지가 돼요
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0 transition-transform group-hover:translate-x-0.5" />
            </button>

            {/* 짧은 영상 */}
            <button
              type="button"
              onClick={() => handleCardClick("video")}
              className="group flex items-center gap-3 p-3 rounded-2xl bg-card border border-border shadow-[var(--shadow-card)] text-left transition-all active:scale-[0.99] hover:border-primary/40"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
                <Video className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[16px] font-semibold text-foreground">
                  짧은 영상
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  30초 영상으로 오늘을 남겨요
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0 transition-transform group-hover:translate-x-0.5" />
            </button>

            {/* 체크리스트 */}
            <button
              type="button"
              onClick={() => handleCardClick("checklist")}
              className="group flex items-center gap-3 p-3 rounded-2xl bg-card border border-border shadow-[var(--shadow-card)] text-left transition-all active:scale-[0.99] hover:border-primary/40"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
                <ListChecks className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[16px] font-semibold text-foreground">
                  체크리스트
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  항목 선택만으로 빠르게
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </section>
        )}
      </main>
    </div>
  );
}
