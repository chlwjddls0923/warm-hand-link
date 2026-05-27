import { toast } from "sonner";

/**
 * Global helper for unimplemented buttons/links in the prototype.
 * Uses a fixed `id` so consecutive calls only reset the timer
 * (no duplicate toasts stack).
 */
export function showPreparing(feature?: string) {
  toast(
    feature ? `🔧 '${feature}' 기능은 준비 중이에요` : "🔧 준비 중인 기능이에요",
    {
      id: "preparing",
      description: "곧 만나보실 수 있어요",
      duration: 2000,
      position: "bottom-center",
      style: {
        background: "rgb(17 24 39)", // gray-900
        color: "white",
        border: "none",
        borderRadius: "1rem",
        padding: "12px 16px",
        boxShadow: "0 10px 30px -10px rgba(0,0,0,0.35)",
      },
      classNames: {
        description: "!text-gray-300",
      },
    }
  );
}
