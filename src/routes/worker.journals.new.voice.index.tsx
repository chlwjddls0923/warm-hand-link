import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ChevronLeft, Mic, Square } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/worker/journals/new/voice/")({
  head: () => ({
    meta: [
      { title: "음성으로 기록 — 다온케어" },
      { name: "description", content: "오늘의 일지를 음성으로 기록해보세요." },
    ],
  }),
  component: VoiceJournal,
});

const SELECTED_CHILD = "이민준";

function formatTime(sec: number) {
  const m = Math.floor(sec / 60).toString().padStart(2, "0");
  const s = (sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function VoiceJournal() {
  const navigate = useNavigate();
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [processing, setProcessing] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (recording) {
      intervalRef.current = window.setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
    }
    return () => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [recording]);

  const handleTap = () => {
    if (processing) return;
    if (!recording) {
      setSeconds(0);
      setRecording(true);
      return;
    }
    setRecording(false);
    setProcessing(true);
    window.setTimeout(() => {
      navigate({ to: "/worker/journals/new/voice/result" });
    }, 2000);
  };

  if (processing) {
    return (
      <div className="min-h-screen w-full bg-gradient-to-b from-warm via-background to-primary-soft/30 flex justify-center font-sans">
        <main className="w-full max-w-[420px] min-h-screen flex flex-col items-center justify-center px-6 text-center">
          <div className="w-16 h-16 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
          <p className="mt-6 text-lg font-semibold text-foreground">
            AI가 일지로 정리하고 있어요...
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            잠시만 기다려 주세요
          </p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-warm via-background to-primary-soft/30 flex justify-center font-sans">
      <main className="w-full max-w-[420px] min-h-screen bg-background/60 backdrop-blur-sm flex flex-col px-6 pt-6 pb-6">
        <div className="flex items-center justify-between">
          <Link
            to="/worker/journals/new"
            className="inline-flex items-center justify-center w-8 h-8 -ml-1 text-muted-foreground"
            aria-label="뒤로가기"
          >
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-[15px] font-semibold text-foreground">
            음성으로 기록
          </h1>
          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
            {SELECTED_CHILD}
          </span>
        </div>

        <div className="mt-6">
          <h2 className="text-[20px] font-bold text-foreground leading-snug">
            오늘 {SELECTED_CHILD}이는 어땠나요?
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            편하게 말씀해 주세요. AI가 일지로 정리해드려요.
          </p>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center gap-5">
          <div
            className={`text-4xl font-bold tabular-nums tracking-wider ${
              recording ? "text-destructive" : "text-foreground"
            }`}
          >
            {formatTime(seconds)}
          </div>

          <button
            type="button"
            onClick={handleTap}
            className="relative w-[140px] h-[140px] rounded-full flex items-center justify-center transition-transform active:scale-95 focus:outline-none"
            aria-label={recording ? "녹음 정지" : "녹음 시작"}
          >
            {recording && (
              <>
                <span className="absolute inset-0 rounded-full bg-destructive/40 animate-ping" />
                <span className="absolute -inset-3 rounded-full border-2 border-destructive/30 animate-pulse" />
              </>
            )}
            <span
              className={`relative w-full h-full rounded-full flex items-center justify-center shadow-lg ${
                recording ? "bg-destructive" : "bg-primary"
              }`}
            >
              {recording ? (
                <Square className="w-12 h-12 text-primary-foreground fill-primary-foreground" />
              ) : (
                <Mic className="w-14 h-14 text-primary-foreground" strokeWidth={2.2} />
              )}
            </span>
          </button>

          <p className="text-sm text-muted-foreground">
            {recording ? "녹음 중... 다시 탭하면 멈춰요" : "탭해서 녹음 시작"}
          </p>
        </div>

        <div className="space-y-2.5">
          {/* General journal example */}
          <div className="rounded-2xl bg-warm/60 border border-border/60 px-4 py-3">
            <p className="text-xs font-semibold text-foreground/80">
              💡 이런 식으로 말씀해 주세요
            </p>
            <p className="mt-1.5 text-[12px] leading-relaxed text-muted-foreground">
              "오전에 미술 활동을 했고, 색칠하기를 20분 집중해서 끝까지
              마쳤어요. 점심은 평소보다 잘 먹었고, 산책 시간에 또래 친구와
              손을 잡으려 했어요."
            </p>
          </<div>

          {/* Medical / medication guidance */}
          <div className="rounded-2xl bg-[#f9f6f0] border border-[#e8e0d4] px-4 py-3">
            <p className="text-[12px] font-semibold text-foreground/90 flex items-center gap-1.5">
              <span>💊</span>
              의료·복약 메모는 따로 말씀해 주세요
            </p>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted-foreground">
              예) '복약 점심 식후 1회', '특이사항 없음'처럼 명확하게
              말씀하시면, AI가 자동으로 분리해서 원문 그대로 보호자에게
              전달합니다.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}