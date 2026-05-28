import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { showPreparing } from "@/lib/preparing-toast";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "회원가입 — 다온케어" },
      { name: "description", content: "다온케어 회원가입." },
    ],
  }),
  component: SignupPage,
});

type UserType = "worker" | "parent" | "both";

const USER_TYPES: { id: UserType; emoji: string; title: string; subtitle: string }[] = [
  {
    id: "worker",
    emoji: "👩‍🏫",
    title: "복지사",
    subtitle: "장애 아동을 담당하는 복지사 선생님이에요",
  },
  {
    id: "parent",
    emoji: "👨‍👩‍👧",
    title: "보호자",
    subtitle: "장애 아동을 양육하는 보호자입니다",
  },
  {
    id: "both",
    emoji: "🤝",
    title: "모두 해당",
    subtitle: "복지사이면서 자녀를 둔 보호자예요",
  },
];

function SignupPage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [pwConfirm, setPwConfirm] = useState("");
  const [userType, setUserType] = useState<UserType | null>(null);
  const [agreed, setAgreed] = useState(false);

  const isValid =
    name.trim() &&
    email.trim() &&
    pw.length >= 8 &&
    pw === pwConfirm &&
    userType &&
    agreed;

  const handleSubmit = () => {
    if (!isValid) return;
    toast.success("회원가입이 완료되었어요 🌿");
    navigate({ to: "/" });
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-warm via-background to-primary-soft/40 flex justify-center font-sans">
      <main className="w-full max-w-[420px] min-h-screen bg-background/60 backdrop-blur-sm shadow-[var(--shadow-card)] flex flex-col px-6 pt-4 pb-28">
        {/* Back */}
        <button
          type="button"
          onClick={() => navigate({ to: "/login" })}
          className="self-start p-2 -ml-2 rounded-xl hover:bg-warm/50 transition-colors"
          aria-label="뒤로가기"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>

        {/* Title */}
        <div className="mt-2 mb-6">
          <h1 className="text-2xl font-bold text-foreground tracking-tight">
            다온케어 회원가입
          </h1>
          <p className="mt-1.5 text-base text-muted-foreground">
            다온케어와 함께 시작해요
          </p>
        </div>

        {/* Inputs */}
        <div className="flex flex-col gap-3">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="이름을 입력하세요"
            className="w-full px-4 py-3 rounded-2xl border border-gray-300 bg-background text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="이메일을 입력하세요"
            className="w-full px-4 py-3 rounded-2xl border border-gray-300 bg-background text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
          />
          <input
            type="password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            placeholder="8자 이상 입력"
            className="w-full px-4 py-3 rounded-2xl border border-gray-300 bg-background text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
          />
          <input
            type="password"
            value={pwConfirm}
            onChange={(e) => setPwConfirm(e.target.value)}
            placeholder="비밀번호 확인"
            className="w-full px-4 py-3 rounded-2xl border border-gray-300 bg-background text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
          />
        </div>

        {/* User type */}
        <div className="mt-6">
          <p className="text-sm font-semibold text-foreground mb-2">
            🎯 어떤 사용자세요?
          </p>
          <div className="flex flex-col gap-2">
            {USER_TYPES.map((t) => {
              const selected = userType === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setUserType(t.id)}
                  className={`flex items-start gap-3 p-3 rounded-2xl border text-left transition-all ${
                    selected
                      ? "border-primary bg-primary-soft/40"
                      : "border-border bg-card hover:border-primary/40"
                  }`}
                >
                  <span className="text-2xl shrink-0 leading-none">{t.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-base font-semibold text-foreground">
                      {t.title}
                    </div>
                    <div className="text-sm text-muted-foreground mt-0.5">
                      {t.subtitle}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Terms */}
        <div className="mt-6">
          <label className="flex items-start gap-2.5 cursor-pointer">
            <span
              onClick={(e) => {
                e.preventDefault();
                setAgreed((v) => !v);
              }}
              className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                agreed ? "bg-primary border-primary" : "bg-background border-gray-300"
              }`}
            >
              {agreed && <Check className="w-3.5 h-3.5 text-primary-foreground" strokeWidth={3} />}
            </span>
            <span className="text-sm text-foreground leading-relaxed">
              <button
                type="button"
                onClick={() => showPreparing("이용약관")}
                className="text-primary underline-offset-4 hover:underline"
              >
                이용약관
              </button>
              {" 및 "}
              <button
                type="button"
                onClick={() => showPreparing("개인정보처리방침")}
                className="text-primary underline-offset-4 hover:underline"
              >
                개인정보처리방침
              </button>
              에 동의합니다
            </span>
          </label>
        </div>

        {/* Sticky submit */}
        <div className="fixed bottom-0 left-0 right-0 flex justify-center pointer-events-none">
          <div className="w-full max-w-[420px] px-6 pb-5 pt-3 bg-gradient-to-t from-background via-background to-transparent pointer-events-auto">
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!isValid}
              className="w-full px-4 py-3.5 rounded-2xl bg-primary text-primary-foreground text-base font-semibold shadow-sm active:scale-[0.99] transition-transform disabled:opacity-50 disabled:active:scale-100"
            >
              회원가입 완료
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
