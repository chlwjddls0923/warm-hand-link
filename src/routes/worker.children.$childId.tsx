import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/worker/children/$childId")({
  component: ChildDetail,
});

function ChildDetail() {
  const { childId } = Route.useParams();
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-warm via-background to-primary-soft/30 flex justify-center font-sans">
      <main className="w-full max-w-[420px] min-h-screen bg-background/60 backdrop-blur-sm flex flex-col px-6 pt-8">
        <Link
          to="/worker/journals"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground"
        >
          <ArrowLeft className="w-4 h-4" /> 일지 목록
        </Link>
        <h1 className="mt-6 text-[22px] font-bold text-foreground">
          아동 상세
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          ID: {childId} — 이 화면은 곧 추가될 예정이에요.
        </p>
      </main>
    </div>
  );
}
