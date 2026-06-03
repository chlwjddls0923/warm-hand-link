import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ChevronLeft, Mic, Pencil } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { showPreparing } from "@/lib/preparing-toast";
import { Switch } from "@/components/ui/switch";
import { CATEGORY_META, useInbox } from "@/lib/parent-note-store";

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
const TODAY = "2026.05.24";
const AUDIO_DURATION = "00:32";

const DEFAULT_JOURNAL = `오늘 이민준이는 오전 미술 활동에서 색칠하기를 20분간 집중해서 완성했습니다. 평소보다 손의 떨림이 적었고, 끝까지 자리를 떠나지 않았어요.

점심 식사는 평소보다 잘 먹었고, 새로운 반찬도 한 입 시도해 보았습니다.

오후 산책 시간에는 또래 친구와 짧게 손을 잡으려는 시도가 있었어요.`;

const DEFAULT_MEDICATION = "점심 식후 1회 — 14:00 복용 확인";
const DEFAULT_NOTES = "없음";
const DEFAULT_EMERGENCY = "발작 시 측위 자세 유지, 보호자에게 즉시 연락";

const PARENT_PREVIEW = `[다온케어] 오늘 이민준이는 미술 활동에서 20분 집중! 또래와 손도 잡았어요 🌱`;

function VoiceResult() {
  const navigate = useNavigate();
  const [journal, setJournal] = useState(DEFAULT_JOURNAL);
  const [medication, setMedication] = useState(DEFAULT_MEDICATION);
  const [notes, setNotes] = useState(DEFAULT_NOTES);
  const [emergency, setEmergency] = useState(DEFAULT_EMERGENCY);
  const [isPublic, setIsPublic] = useState(false);
  const [saved, setSaved] = useState(false);
  const inbox = useInbox();
  const parentNote = inbox.find((n) => n.childId === "minjun");

  const handleBack = () => {
    if (saved) {
      navigate({ to: "/worker/journals" });
    } else {
      navigate({ to: "/worker/journals/new/voice" });
    }
  };

  const handleSave = () => {
    toast.success(
      isPublic ? "저장 완료! 보호자에게 전달되었어요" : "저장 완료!"
    );
    setSaved(true);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-warm via-background to-primary-soft/30 flex justify-center font-sans">
      <main className="w-full max-w-[420px] min-h-screen bg-background/60 backdrop-blur-sm flex flex-col px-5 pt-5 pb-28">
        {/* Header */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center justify-center w-8 h-8 -ml-1 text-muted-foreground"
            aria-label="뒤로가기"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="text-[15px] font-semibold text-foreground">
            AI가 정리한 일지
          </h1>
          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
            {CHILD_NAME}
          </span>
        </div>

        {/* Meta card */}
        <div className="mt-3 rounded-2xl bg-warm/50 border border-border/60 px-4 py-3 text-[12px] text-muted-foreground space-y-1">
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
        <div className="mt-4">

          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-semibold text-foreground">
              📝 일지 내용
            </label>
            <button
              type="button"
              onClick={() => showPreparing("일지 본문 편집")}
              aria-label="일지 본문 편집"
              className="p-1 -m-1 text-muted-foreground"
            >
              <Pencil className="w-4 h-4" />
            </button>
          </div>
          <textarea
            value={journal}
            onChange={(e) => setJournal(e.target.value)}
            rows={8}
            className="w-full rounded-2xl bg-background border border-warm px-4 py-3 text-sm leading-relaxed text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>

        {/* Safety Info — preserve original */}
        <div className="mt-3 rounded-2xl bg-medical border border-medical-border px-4 py-3">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-sm font-semibold text-medical-foreground">
              🛡️ 안전 정보 — 원문 보존
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-medical-border/35 text-medical-foreground font-medium">
              AI 변환 안 함
            </span>
          </div>
          <p className="text-[12px] font-semibold text-medical-foreground mb-1">
            안전을 위해 원문 그대로 보존됩니다
          </p>
          <p className="text-[11px] text-medical-foreground/80 leading-relaxed mb-3">
            의료 정보는 AI 요약 과정에서 오해가 생기면 위험할 수 있어,
            {" "}{WORKER_NAME}이 입력한 원문을 그대로 보호자에게 전달합니다.
          </p>

          {/* Sub-field 1: Medication (low) */}
          <div className="rounded-xl bg-card border-l-4 border-l-primary border border-border/60 px-3 py-2 mb-1.5">
            <label className="block text-[12px] font-semibold text-foreground mb-1.5">
              💊 복약 (시간·횟수)
            </label>
            <textarea
              value={medication}
              onChange={(e) => setMedication(e.target.value)}
              rows={1}
              className="w-full bg-transparent text-sm text-foreground resize-none focus:outline-none"
            />
          </div>

          {/* Sub-field 2: Notes (medium) */}
          <div className="rounded-xl bg-medical/60 border-l-4 border-l-medical-border border border-medical-border/40 px-3 py-2 mb-1.5">
            <label className="block text-[12px] font-semibold text-medical-foreground mb-1.5">
              ⚠️ 특이사항
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={1}
              className="w-full bg-transparent text-sm text-foreground resize-none focus:outline-none"
            />
          </div>

          {/* Sub-field 3: Emergency (high) */}
          <div className="rounded-xl bg-destructive/5 border-l-4 border-l-destructive/70 border border-destructive/20 px-3 py-2">
            <label className="block text-[12px] font-semibold text-destructive mb-1.5">
              🆘 응급 대응 가이드
            </label>
            <textarea
              value={emergency}
              onChange={(e) => setEmergency(e.target.value)}
              rows={2}
              className="w-full bg-transparent text-sm text-foreground resize-none focus:outline-none"
            />
          </div>
        </div>


        {/* Parent note mini card — 저장 전 보호자 메모 인지 흐름 */}
        {parentNote && (
          <div className="mt-4 rounded-xl bg-primary-soft/40 border border-primary/20 p-3">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-base">📬</span>
              <span className="text-[12px] font-semibold text-foreground flex-1">
                오늘 어머님이 전한 한 줄
              </span>
              <span className="text-[10px] text-muted-foreground">
                {parentNote.time}
              </span>
            </div>
            <p className="text-[13px] text-foreground leading-relaxed">
              {parentNote.content}
            </p>
            <div className="mt-1.5">
              <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-card border border-border text-foreground">
                {CATEGORY_META[parentNote.category].icon}{" "}
                {CATEGORY_META[parentNote.category].label}
              </span>
            </div>
          </div>
        )}

        {/* Parent share toggle */}
        <div className="mt-4 rounded-2xl bg-primary-soft/30 border border-primary/20 px-4 py-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-foreground">
              보호자에게 공개
            </span>
            <Switch checked={isPublic} onCheckedChange={setIsPublic} />
          </div>
          {!isPublic ? (
            <p className="mt-2 text-[12px] text-muted-foreground leading-relaxed">
              토글을 켜면 한 줄 요약과 일지 본문이 보호자에게 전달돼요.
              의료·복약 정보는 원문 그대로 함께 전송됩니다.
            </p>
          ) : (
            <div className="mt-3 animate-fade-in space-y-2">
              <p className="text-[11px] text-muted-foreground">
                📱 보호자에게 전달될 미리보기
              </p>
              <div className="bg-preview-bubble text-foreground text-[13px] leading-relaxed rounded-2xl rounded-tl-sm px-3.5 py-2.5 max-w-[90%]">
                {PARENT_PREVIEW}
              </div>
              <p className="text-[11px] text-muted-foreground pt-1 leading-relaxed">
                📱 카카오톡 <span className="text-muted-foreground/70">(실패 시 SMS 자동 대체)</span>
                <br />
                🛡️ 의료·복약 정보는 별도 안전 채널로 원문 그대로 전송됩니다
              </p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => showPreparing("임시저장")}
            disabled={saved}
            className="px-4 py-3 rounded-2xl border border-border text-sm font-medium text-foreground hover:bg-warm/50 transition-colors disabled:opacity-50"
          >
            임시저장
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saved}
            className={`flex-1 px-4 py-3 rounded-2xl text-sm font-semibold shadow-sm active:scale-[0.99] transition-transform ${
              saved
                ? "bg-primary/30 text-primary-foreground"
                : "bg-primary text-primary-foreground"
            }`}
          >
            {saved ? "✓ 저장 완료" : "저장"}
          </button>
        </div>
        {/* Save guide */}
        {!saved && (
          <p className="mt-2 text-center text-sm text-muted-foreground leading-relaxed">
            💡 임시저장은 나중에 이어서 작성할 수 있어요.
            <br />
            저장 시 보호자에게 전달돼요.
          </p>
        )}

        {/* Post-save navigation */}
        {saved && (
          <button
            type="button"
            onClick={() => navigate({ to: "/worker/journals" })}
            className="mt-3 w-full px-4 py-3 rounded-2xl bg-card border border-border text-sm font-semibold text-foreground hover:bg-warm/50 transition-colors active:scale-[0.99]"
          >
            일지 목록으로 돌아가기
          </button>
        )}


      </main>
    </div>
  );
}
