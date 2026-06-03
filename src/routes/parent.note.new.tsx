import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { ArrowLeft, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  CATEGORY_META,
  NoteCategory,
  saveMyNote,
  useMyNote,
} from "@/lib/parent-note-store";

export const Route = createFileRoute("/parent/note/new")({
  head: () => ({
    meta: [{ title: "한 줄 남기기 — 다온케어" }],
  }),
  component: ParentNoteNew,
});

const CATEGORIES: NoteCategory[] = ["condition", "medication", "notice"];
const MAX_LEN = 200;

function ParentNoteNew() {
  const navigate = useNavigate();
  const existing = useMyNote();
  const [category, setCategory] = useState<NoteCategory>(
    existing?.category ?? "condition",
  );
  const [text, setText] = useState(existing?.content ?? "");
  const [sent, setSent] = useState(false);

  const canSend = text.trim().length > 0 && !sent;

  const handleSend = () => {
    if (!canSend) return;
    saveMyNote(category, text.trim());
    toast.success("선생님께 전달되었어요 🌿");
    setSent(true);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-warm via-background to-primary-soft/30 flex justify-center font-sans">
      <main className="w-full max-w-[420px] min-h-screen bg-background/60 backdrop-blur-sm flex flex-col pb-28">
        {/* Header */}
        <header className="flex items-center justify-between px-4 pt-5 pb-3">
          <Link
            to="/parent/home"
            aria-label="뒤로"
            className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </Link>
          <h1 className="text-[15px] font-semibold text-foreground">
            한 줄 남기기
          </h1>
          <Link
            to="/parent/home"
            aria-label="닫기"
            className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center"
          >
            <X className="w-5 h-5 text-foreground" />
          </Link>
        </header>

        <div className="flex-1 flex flex-col gap-4 px-5">
          {/* Greeting copy */}
          <div>
            <p className="text-[18px] font-semibold text-foreground leading-snug">
              오늘 지호의 모습을 한 줄로 전해주세요
            </p>
            <p className="text-[14px] text-muted-foreground mt-1">
              명은경 선생님께 자연스럽게 전달돼요
            </p>
          </div>

          {/* Category toggle */}
          <div className="flex items-center gap-2">
            {CATEGORIES.map((c) => {
              const active = c === category;
              const meta = CATEGORY_META[c];
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={`flex-1 min-h-11 px-3 rounded-full text-[14px] font-medium border transition-colors ${
                    active
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card text-foreground border-border"
                  }`}
                >
                  <span className="mr-1">{meta.icon}</span>
                  {meta.label}
                </button>
              );
            })}
          </div>

          {/* Textarea */}
          <div className="relative">
            <textarea
              value={text}
              onChange={(e) =>
                setText(e.target.value.slice(0, MAX_LEN))
              }
              rows={5}
              placeholder="예: 어제 늦게 자서 오늘 좀 피곤해 보여요. 점심 잘 챙겨 먹였으면 좋겠어요 🌿"
              className="w-full rounded-2xl bg-card border border-border px-4 py-3 text-[16px] leading-relaxed text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <div className="absolute bottom-2 right-3 text-[11px] text-muted-foreground">
              {text.length}/{MAX_LEN}
            </div>
          </div>

          {/* Info box */}
          <div className="rounded-2xl bg-warm border border-border/60 px-4 py-3">
            <p className="text-[13px] text-foreground/80 leading-relaxed">
              💡 한 줄 메모는 명은경 선생님이 오늘 일지를 작성할 때 참고할 수
              있도록 전달돼요. 답장이 필요한 긴 이야기는 직접 연락해 주세요.
            </p>
          </div>
        </div>

        {/* Sticky send button */}
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[420px] px-5 pb-5 pt-3 bg-gradient-to-t from-background via-background to-background/0">
          <button
            type="button"
            onClick={handleSend}
            disabled={!canSend}
            className="w-full h-14 rounded-2xl bg-primary text-primary-foreground text-[16px] font-semibold shadow-[var(--shadow-soft)] disabled:opacity-50 active:scale-[0.99] transition"
          >
            전송하기
          </button>
        </div>
      </main>
    </div>
  );
}
