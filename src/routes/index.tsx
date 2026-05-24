import { createFileRoute, Link } from "@tanstack/react-router";
import { HeartHandshake, Users, Baby, ArrowRight, ShieldCheck } from "lucide-react";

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
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-warm via-background to-primary-soft/40 flex justify-center font-sans">
      <main className="w-full max-w-[420px] min-h-screen bg-background/60 backdrop-blur-sm shadow-[var(--shadow-card)] flex flex-col px-6 pt-14 pb-10">
        {/* Brand */}
        <header className="flex items-center gap-2 mb-12">
          <div className="w-10 h-10 rounded-2xl bg-primary flex items-center justify-center shadow-[var(--shadow-soft)]">
            <HeartHandshake className="w-5 h-5 text-primary-foreground" strokeWidth={2.4} />
          </div>
          <span className="text-lg font-semibold tracking-tight text-foreground">
            다온케어
          </span>
        </header>

        {/* Hero */}
        <section className="mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary-soft text-primary text-sm font-medium mb-5">
            <ShieldCheck className="w-3.5 h-3.5" />
            검증된 돌봄 파트너
          </div>
          <h1 className="text-[28px] leading-tight font-bold text-foreground tracking-tight">
            아이의 하루를
            <br />
            <span className="text-primary">함께 돌봅니다</span>
          </h1>
          <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">
            장애 아동을 돌보는 복지사와 보호자를
            <br />
            따뜻하게 연결해 드려요.
          </p>
        </section>

        {/* Role selection */}
        <section className="flex flex-col gap-4 mt-2">
          <p className="text-sm font-medium text-muted-foreground mb-1">
            어떻게 시작하시겠어요?
          </p>

          <RoleCard
            to="/welfare"
            icon={<Users className="w-6 h-6" />}
            title="복지사로 시작"
            description="돌봄이 필요한 아이와 만나보세요"
            tone="primary"
          />

          <RoleCard
            to="/parent"
            icon={<Baby className="w-6 h-6" />}
            title="보호자로 시작"
            description="우리 아이에게 맞는 복지사를 찾아요"
            tone="accent"
          />
        </section>

        {/* Footer note */}
        <footer className="mt-auto pt-10 text-center">
          <p className="text-sm text-muted-foreground">
            이미 계정이 있으신가요?{" "}
            <button className="text-primary font-semibold underline-offset-4 hover:underline">
              로그인
            </button>
          </p>
        </footer>
      </main>
    </div>
  );
}

function RoleCard({
  to,
  icon,
  title,
  description,
  tone,
}: {
  to: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  tone: "primary" | "accent";
}) {
  const isPrimary = tone === "primary";
  return (
    <Link
      to={to}
      className={`group flex items-center gap-4 p-5 rounded-2xl transition-all active:scale-[0.98] ${
        isPrimary
          ? "bg-primary text-primary-foreground shadow-[var(--shadow-soft)] hover:brightness-105"
          : "bg-card text-card-foreground border border-border shadow-[var(--shadow-card)] hover:border-primary/40"
      }`}
    >
      <div
        className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
          isPrimary ? "bg-primary-foreground/15" : "bg-primary-soft text-primary"
        }`}
      >
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[17px] font-semibold leading-tight">{title}</div>
        <div
          className={`text-sm mt-1 ${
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
    </Link>
  );
}
