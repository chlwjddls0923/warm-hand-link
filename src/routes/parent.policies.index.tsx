import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Bell, ChevronRight, Search } from "lucide-react";
import { useState } from "react";
import { POLICIES, POLICY_CATEGORY_META, PolicyCategory } from "@/lib/policy-data";
import { showPreparing } from "@/lib/preparing-toast";

export const Route = createFileRoute("/parent/policies/")({
  head: () => ({
    meta: [{ title: "지호에게 맞는 정책 — 다온케어" }],
  }),
  component: PoliciesIndex;
});

const FILTERS: { key: PolicyCategory | "all"; label: string }[] = [
  { key: "all", label: "전체" },
  { key: "allowance", label: "💰 수당" },
  { key: "service", label: "🤝 서비스" },
  { key: "education", label: "📚 교육" },
  { key: "medical", label: "🏥 의료" },
];

function PoliciesIndex() {
  const navigate = useNavigate();
  const [active, setActive] = useState<PolicyCategory | "all">("all");

  const list =
    active === "all" ? POLICIES : POLICIES.filter((p) => p.category === active);

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-warm via-background to-primary-soft/30 flex justify-center font-sans">
      <main className="w-full max-w-[420px] min-h-screen bg-background/60 backdrop-blur-sm flex flex-col pb-10">
        {/* Header */}
        <header className="flex items-center gap-2 px-4 pt-5 pb-3">
          <Link
            to="/parent/home"
            aria-label="뒤로"
            className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center shadow-[var(--shadow-soft)] shrink-0"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </Link>
          <h1 className="flex-1 text-center text-[15px] font-semibold text-foreground">
            지호에게 맞는 정책
          </h1>
          <button
            type="button"
            onClick={() => showPreparing("알림")}
            className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center shadow-[var(--shadow-soft)] shrink-0"
            aria-label="알림"
          >
            <Bell className="w-5 h-5 text-foreground" />
          </button>
        </header>

        <div className="flex-1 flex flex-col gap-4 px-5">
          {/* Greeting */}
          <section className="rounded-2xl bg-warm border border-border/60 p-3">
            <p className="text-[17px] font-semibold text-foreground leading-snug">
              지호 어머님께 추천하는 {POLICIES.length}건이에요
            </p>
            <p className="text-[13px] text-muted-foreground mt-1">
              자녀 정보를 바탕으로 자동으로 정리했어요
            </p>
          </section>

          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="정책명·키워드로 검색"
              onChange={() => showPreparing("정책 검색")}
              className="w-full h-11 pl-9 pr-3 rounded-xl bg-card border border-border text-[14px] placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>

          {/* Filters */}
          <div className="-mx-5 px-5 overflow-x-auto">
            <div className="flex gap-2 pb-1">
              {FILTERS.map((f) => {
                const on = active === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setActive(f.key)}
                    className={`shrink-0 px-3 h-9 rounded-full border text-[13px] font-medium transition ${
                      on
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card text-foreground border-border"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Policy list */}
          <div className="flex flex-col gap-3">
            {list.map((p) => {
              const meta = POLICY_CATEGORY_META[p.category];
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() =>
                    navigate({
                      to: "/parent/policies/$id",
                      params: { id: p.id },
                    })
                  }
                  className="rounded-2xl bg-card border border-border p-3 text-left shadow-[var(--shadow-soft)] active:scale-[0.99] hover:border-primary/40 transition"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary-soft flex items-center justify-center text-[20px] shrink-0">
                      {meta.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap mb-0.5">
                        <h3 className="text-[16px] font-bold text-foreground">
                          {p.title}
                        </h3>
                        {p.isNew && (
                          <span className="px-1.5 py-0.5 rounded-md bg-primary text-primary-foreground text-[10px] font-bold tracking-wide">
                            NEW
                          </span>
                        )}
                        {p.isDeadlineSoon && (
                          <span className="px-1.5 py-0.5 rounded-md bg-destructive text-destructive-foreground text-[10px] font-bold tracking-wide">
                            마감 임박
                          </span>
                        )}
                      </div>
                      <p className="text-[13px] text-muted-foreground leading-snug line-clamp-2">
                        {p.summary}
                      </p>
                      <div className="mt-2 text-[12px] text-foreground/80">
                        <span className="font-medium text-primary">
                          {p.metaAmount}
                        </span>
                        <span className="mx-1.5 text-muted-foreground">·</span>
                        <span
                          className={
                            p.isDeadlineSoon
                              ? "text-destructive font-medium"
                              : "text-muted-foreground"
                          }
                        >
                          {p.metaDeadline}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground mt-1 shrink-0" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Bottom info */}
          <div className="rounded-2xl bg-warm border border-border/60 p-3 mt-2">
            <p className="text-[13px] text-foreground/80 leading-relaxed">
              💡 이 정책 외에 다른 정책이 궁금하시다면{" "}
              <button
                type="button"
                onClick={() => showPreparing("복지로 이동")}
                className="text-primary font-semibold underline"
              >
                복지로 사이트(bokjiro.go.kr)
              </button>
              에서 더 자세히 확인하실 수 있어요
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
