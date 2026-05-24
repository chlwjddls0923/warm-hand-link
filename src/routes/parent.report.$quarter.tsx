import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, BarChart3 } from "lucide-react";

export const Route = createFileRoute("/parent/report/$quarter")({
  head: () => ({
    meta: [{ title: "분기 성장 리포트 — 다온케어" }],
  }),
  component: QuarterReport,
});

function QuarterReport() {
  const { quarter } = Route.useParams();

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-warm via-background to-primary-soft/30 flex justify-center font-sans">
      <main className="w-full max-w-[420px] min-h-screen bg-background/60 flex flex-col px-5 pt-6 pb-8">
        <header className="flex items-center gap-2 mb-6">
          <Link
            to="/parent/home"
            className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center"
            aria-label="뒤로가기"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </Link>
          <h1 className="text-[17px] font-semibold text-foreground">
            분기 성장 리포트
          </h1>
        </header>

        <div className="flex-1 flex flex-col items-center justify-center text-center gap-3">
          <div className="w-16 h-16 rounded-2xl bg-primary-soft text-primary flex items-center justify-center">
            <BarChart3 className="w-7 h-7" />
          </div>
          <p className="text-[16px] font-semibold text-foreground">
            {quarter.toUpperCase()} 리포트 (준비 중)
          </p>
          <p className="text-[14px] text-muted-foreground max-w-xs">
            다음 단계에서 본격 구현됩니다.
          </p>
        </div>
      </main>
    </div>
  );
}
