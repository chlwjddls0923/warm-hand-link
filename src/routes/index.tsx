import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { HeartHandshake, Users, Baby, ArrowRight, ShieldCheck, LogIn } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "다온케어 — 장애 아동 돌봄 연결 서비스" },
      {
        name: "description",
        content:
          "장애 아동을 돌보는 복지사와 보호자를 따뜻하게 연결하는 케어 매칭 서비스.",
      },
      { property: "og:title", content: "다온케어 — 장애 아동 돌봄 연결 서비스" },
      {
        property: "og:description",
        content: "신뢰할 수 있는 복지사와 보호자를 이어주는 돌봄 플랫폼.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-warm via-background to-primary-soft/40 flex justify-center font-sans">
      <main className="w-full max-w-[420px] min-h-screen bg-background/60 backdrop-blur-sm shadow-[var(--shadow-card)] flex flex-col px-6 pt-6 pb-6">
        {/* Brand */}
        <header className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-primary flex items-center justify-center shadow-[var(--shadow-soft)]">
              <HeartHandshake className="w-5 h-5 text-primary-foreground" strokeWidth={2.4} />
            </div>
            <span className="text-lg font-semibold tracking-tight text-foreground">
              다온케어
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigate({ to: "/login" })}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium text-primary hover:bg-primary-soft/60 transition-colors"
          >
            <LogIn className="w-3.5 h-3.5" />
            로그인
          </button>
        </header>

        {/* Hero */}
        <section className="mb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-soft text-primary text-sm font-medium mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            검증된 돌봄 파트너
          </div>
          <h1 className="text-[26px] leading-tight font-bold text-foreground tracking-tight">
            아이의 하루를
            <br />
            <span className="text-primary">함께 돌봅니다</span>
          </h1>
          <p className="mt-1.5 text-[16px] leading-relaxed text-muted-foreground">
            장애 아동을 돌보는 복지사와 보호자를
            <br />
            따뜻하게 연결해 드려요.
          </p>
        </section>

        {/* Role selection */}
        <section className="flex flex-col gap-2">
          <p className="text-sm font-medium text-muted-foreground mb-1">
            어떻게 시작하시겠어요?
          </p>

          <RoleCard
            icon={<Users className="w-5 h-5" />}
            title="복지사로 시작"
            description="오늘의 일지를 함께 기록해요"
            tone="primary"
            onClick={() => navigate({ to: "/worker/journals" })}
          />

          <RoleCard
            icon={<Baby className="w-5 h-5" />}
            title="보호자로 시작"
            description="자녀의 하루와 성장을 한눈에"
            tone="accent"
            onClick={() => navigate({ to: "/parent/home" })}
          />
        </section>


        {/* Footer note */}
        <footer className="mt-auto pt-6 text-center">
          <p className="text-sm text-muted-foreground">
            이미 계정이 있으신가요?{" "}
            <button
              onClick={() => navigate({ to: "/login" })}
              className="text-primary font-semibold underline-offset-4 hover:underline"
            >
              로그인
            </button>
          </p>
        </footer>
      </main>
    </div>
  );
}

function RoleCard({
  icon,
  title,
  description,
  tone,
  onClick,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  tone: "primary" | "accent";
  onClick?: () => void;
}) {
  const isPrimary = tone === "primary";
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex items-center gap-3 p-3 rounded-2xl transition-all active:scale-[0.98] text-left ${
        isPrimary
          ? "bg-primary text-primary-foreground shadow-[var(--shadow-soft)] hover:brightness-105"
          : "bg-card text-card-foreground border border-border shadow-[var(--shadow-card)] hover:border-primary/40"
      }`}
    >
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
          isPrimary ? "bg-primary-foreground/15" : "bg-primary-soft text-primary"
        }`}
      >
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[16px] font-semibold leading-tight">{title}</div>
        <div
          className={`text-sm mt-0.5 ${
            isPrimary ? "text-primary-foreground/85" : "text-muted-foreground"
          }`}
        >
          {description}
        </div>
      </div>
      <ArrowRight
        className={`w-5 h-5 shrink-0 transition-transform group-hover:translate-x-0.5 ${
          isPrimary ? "text-primary-foreground/90" : "text-muted-foreground"
        }`}
      />
    </button>
  );
}
