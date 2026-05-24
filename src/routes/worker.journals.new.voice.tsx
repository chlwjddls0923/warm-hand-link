import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/worker/journals/new/voice")({
  component: () => <Outlet />,
});
