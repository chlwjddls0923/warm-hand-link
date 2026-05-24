import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ChevronLeft, Mic, Pencil, ImagePlus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Switch } from "@/components/ui/switch";

export const Route = createFileRoute("/worker/journals/new/voice/result")({
  head: () => ({
    meta: [
      { title: "AI가 정리한 일지 — 다온케어" },
      { name: "description", content: "AI가 정리한 일지를 확인하고 보호자에게 공개해보세요." },
    ],
  }),
  component: VoiceResult,
});

const CHILD_NAME = "이민준";
const WORKER_NAME = "명은경 선생님";
const TODAY = "2026년 5월 24일";
const AUDIO_DURATION = "00:32";

const DEFAULT_JOURNAL = `오늘 이민준이는 오전 미술 활동에서 색칠하기를 20분간 집중해서 완성했습니다. 평소보다 손의 떨림이 적었고, 끝까지 자리를 떠나지 않았어요.

점심 식사는 평소보다 잘 먹었고, 새로운 반찬도 한 입 시도해 보았습니다.

오후 산책 시간에는 또래 친구와 짧게 손을 잡으려는 시도가 있었어요. 처음 보는 행동이라 의미 있는 순간이었습니다.`;

const DEFAULT_MEDICAL = `복약: 점심 식후 1회 (이상 없음)
특이사항: 없음`;

const PARENT_PREVIEW = `[다온케어] 오늘 이민준이는 미술 활동에서 20분 집중! 또래와 손도 잡았어요 🌱`;

function VoiceResult() {
  const navigate = useNavigate();
  const [journal, setJournal] = useState(DEFAULT_JOURNAL);
  const [medical, setMedical] = useState(DEFAULT_MEDICAL);
  const [isPublic, setIsPublic] = useState(false);

  const handleSave = () => {
    toast.success(
      isPublic ? "저장 완료! 보호자에게 전달되었어요" : "저장 완료!"
    );
    navigate({ to: "/worker/journals" });
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-warm via-background to-primary-soft/30 flex justify-center font-sans">
      <main className="w-full max-w-[420px] min-h-screen bg-background/60 backdrop-blur-sm flex flex-col px-5 pt-5 pb-28">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Link
            to="/worker/journals/new/voice"
            className="inline-flex items-center justify-center w-8 h-8 -ml-1 text-muted-foreground"
            aria-label="뒤로가기"
          >
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-[15px] font-semibold text-foreground">
            AI가 정리한 일지
          </h1>
          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
            {CHILD_NAME}
          </span>
        </div>

        {/* Meta card */}
        <div className="mt-4 rounded-2xl bg-warm/50 border border-border/60 px-4 py-3 text-[12px] text-muted-foreground space-y-1">
          <div className="flex justify-between">
            <span>작성일</span>
            <span className="text-foreground">{TODAY}</span>
          </div>
          <div className="flex justify-between">
            <span>작성자</span>
            <span className="text-foreground">{WORKER_NAME}</span>
          </div>
          <div className="flex justify-between items-center">
            <span>원본</span>
            <button
              type="button"
              onClick={() => toast("원본 음성 재생 - 시뮬레이션")}
              className="inline-flex items-center gap-1 text-primary font-medium"
            >
              <Mic className="w-3.5 h-3.5" /> 음성 ({AUDIO_DURATION})
            </button>
          </div>
        </div>

        {/* Journal content */}
        <div className="mt-5">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-semibold text-foreground">
              📝 일지 내용
            </label>
            <Pencil className="w-4 h-4 text-muted-foreground" />
          </div>
          <textarea
            value={journal}
            onChange={(e) => setJournal(e.target.value)}
            rows={8}
            className="w-full rounded-2xl bg-background border border-warm px-4 py-3 text-sm leading-relaxed text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>

        {/* Medical / Medication */}
        <div className="mt-4 rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm font-semibold text-amber-900">
              🏥 의료·복약 정보
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-200/70 text-amber-900 font-medium">
              원문 그대로
            </span>
          </div>
          <p className="text-[11px] text-amber-800/80 mb-2">
            이 영역은 AI 변환 없이 입력 그대로 전송됩니다.
          </p>
          <textarea
            value={medical}
            onChange={(e) => setMedical(e.target.value)}
            rows={3}
            className="w-full rounded-xl bg-white border border-amber-200 px-3 py-2 text-sm text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-amber-300"
          />
        </div>

        {/* Photo */}
        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={() => toast("사진 첨부 - 시뮬레이션")}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-dashed border-border text-xs text-muted-foreground hover:border-primary/50 hover:text-primary transition-colors"
          >
            <ImagePlus className="w-4 h-4" />
            사진 추가
          </button>
          <p className="text-[11px] text-muted-foreground leading-snug">
            오늘의 순간을 함께 전달할 수 있어요
          </p>
        </div>

        {/* Parent share toggle */}
        <div className="mt-5 rounded-2xl bg-primary-soft/30 border border-primary/20 px-4 py-3.5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-foreground">
              보호자에게 공개
            </span>
            <Switch checked={isPublic} onCheckedChange={setIsPublic} />
          </div>
          {!isPublic ? (
            <p className="mt-2 text-[12px] text-muted-foreground leading-relaxed">
              지금은 비공개 상태예요. 토글을 켜면 보호자에게 한 줄 요약이
              전달돼요.
            </p>
          ) : (
            <div className="mt-3 animate-fade-in space-y-2">
              <p className="text-[11px] text-muted-foreground">
                📱 보호자에게 전달될 미리보기
              </p>
              <div className="bg-yellow-300/80 text-foreground text-[13px] leading-relaxed rounded-2xl rounded-tl-sm px-3.5 py-2.5 max-w-[90%]">
                {PARENT_PREVIEW}
              </div>
              <p className="text-[11px] text-muted-foreground pt-1">
                📱 카카오톡 <span className="text-muted-foreground/70">(실패 시 SMS로 자동 대체)</span>
              </p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="mt-6 flex items-center gap-2">
          <button
            type="button"
            onClick={() => toast("임시저장 되었어요")}
            className="px-4 py-3 rounded-2xl border border-border text-sm font-medium text-foreground hover:bg-warm/50 transition-colors"
          >
            임시저장
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="flex-1 px-4 py-3 rounded-2xl bg-primary text-primary-foreground text-sm font-semibold shadow-sm active:scale-[0.99] transition-transform"
          >
            저장
          </button>
        </div>
      </main>
    </div>
  );
}
