import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";

export const Route = createFileRoute("/worker/journals/new/voice/result")({
  head: () => ({
    meta: [
      { title: "AI 변환 결과 — 다온케어" },
    ],
  }),
  component: VoiceResult,
});

function VoiceResult() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-warm via-background to-primary-soft/30 flex justify-center font-sans">
      <main className="w-full max-w-[420px] min-h-screen bg-background/60 backdrop-blur-sm flex flex-col px-6 pt-6">
        <Link
          to="/worker/journals/new/voice"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground"
        >
          <ChevronLeft className="w-4 h-4" /> 음성으로 기록
        </Link>
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <p className="text-base font-semibold text-foreground">
            AI 변환 결과 화면
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            다음 단계에서 구현
          </p>
        </div>
      </main>
    </div>
  );
}
