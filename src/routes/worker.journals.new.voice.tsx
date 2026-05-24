import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";

export const Route = createFileRoute("/worker/journals/new/voice")({
  component: VoiceJournal,
});

function VoiceJournal() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-warm via-background to-primary-soft/30 flex justify-center font-sans">
      <main className="w-full max-w-[420px] min-h-screen bg-background/60 backdrop-blur-sm flex flex-col px-6 pt-8">
        <Link
          to="/worker/journals/new"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground"
        >
          <ChevronLeft className="w-4 h-4" /> 새 일지 작성
        </Link>
        <h1 className="mt-6 text-[22px] font-bold text-foreground">
          음성으로 기록
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          이 화면은 곧 추가될 예정이에요.
        </p>
      </main>
    </div>
  );
}
