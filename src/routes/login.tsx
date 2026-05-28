import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ChevronLeft, HeartHandshake } from "lucide-react";
import { useState } from "react";
import { showPreparing } from "@/lib/preparing-toast";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "로그인 — 다온케어" },
      { name: "description", content: "다온케어에 로그인하세요." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-warm via-background to-primary-soft/40 flex justify-center font-sans">
      <main className="w-full max-w-[420px] min-h-screen bg-background/60 backdrop-blur-sm shadow-[var(--shadow-card)] flex flex-col px-6 pt-12 pb-6">
        {/* 뒤로가기 */}
        <div className="flex items-start mb-2">
          <button
            type="button"
            onClick={() => navigate({ to: "/" })}
            className="flex items-center gap-0.5 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="text-sm">뒤로가기</span>
          </button>
        </div>

        {/* Brand */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center shadow-[var(--shadow-soft)] mb-3">
            <HeartHandshake className="w-8 h-8 text-primary-foreground" strokeWidth={2.4} />
          </div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">다온케어</h1>
          <p className="mt-1.5 text-base text-muted-foreground">
            아이의 하루를 함께 돌봅니다 🌿
          </p>
        </div>

        {/* Inputs */}
        <form
          className="flex flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            navigate({ to: "/" });
          }}
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="이메일을 입력하세요"
            className="w-full px-4 py-3 rounded-2xl border border-gray-300 bg-background text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="비밀번호를 입력하세요"
            className="w-full px-4 py-3 rounded-2xl border border-gray-300 bg-background text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
          />

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => showPreparing("비밀번호 찾기")}
              className="text-sm text-muted-foreground hover:text-primary"
            >
              비밀번호 찾기
            </button>
          </div>

          <button
            type="submit"
            className="mt-2 w-full px-4 py-3.5 rounded-2xl bg-primary text-primary-foreground text-base font-semibold shadow-sm active:scale-[0.99] transition-transform"
          >
            로그인
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-border" />
          <span className="text-sm text-muted-foreground">또는</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* Signup link */}
        <div className="text-center text-base text-muted-foreground">
          다온케어가 처음이신가요?{" "}
          <button
            type="button"
            onClick={() => navigate({ to: "/signup" })}
            className="text-primary font-semibold hover:underline underline-offset-4"
          >
            회원가입하기 →
          </button>
        </div>
      </main>
    </div>
  );
}
