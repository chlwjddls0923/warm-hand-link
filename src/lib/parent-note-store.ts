import { useSyncExternalStore } from "react";

export type NoteCategory = "condition" | "medication" | "notice";

export const CATEGORY_META: Record<
  NoteCategory,
  { icon: string; label: string }
> = {
  condition: { icon: "😊", label: "컨디션" },
  medication: { icon: "💊", label: "복약·건강" },
  notice: { icon: "💬", label: "특이사항" },
};

export type ParentNote = {
  id: string;
  parentLabel: string; // e.g. "지호 어머님"
  childId: string;
  category: NoteCategory;
  content: string;
  time: string; // "오전 8:42"
  unread: boolean;
};

// Note from the current parent (지호 어머님). null = not sent today.
let myNote: ParentNote | null = null;

// Worker-side inbox (seeded)
let inbox: ParentNote[] = [
  {
    id: "n1",
    parentLabel: "이민준 어머님",
    childId: "minjun",
    category: "condition",
    content: "오늘 컨디션 좋아 보여요. 어제 푹 잤어요 🌿",
    time: "오전 8:42",
    unread: true,
  },
  {
    id: "n2",
    parentLabel: "박서아 어머님",
    childId: "seoa",
    category: "medication",
    content: "약 시간을 14:30으로 변경했어요",
    time: "오전 7:55",
    unread: true,
  },
  {
    id: "n3",
    parentLabel: "김도윤 어머님",
    childId: "doyun",
    category: "notice",
    content: "어제 늦게 잠들어서 오늘 좀 피곤할 수 있어요",
    time: "오전 7:20",
    unread: false,
  },
];

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useMyNote() {
  return useSyncExternalStore(
    subscribe,
    () => myNote,
    () => myNote,
  );
}

export function useInbox() {
  return useSyncExternalStore(
    subscribe,
    () => inbox,
    () => inbox,
  );
}

export function saveMyNote(category: NoteCategory, content: string) {
  const now = new Date();
  const h = now.getHours();
  const m = now.getMinutes();
  const ampm = h < 12 ? "오전" : "오후";
  const hh = h % 12 === 0 ? 12 : h % 12;
  const time = `${ampm} ${hh}:${m.toString().padStart(2, "0")}`;

  myNote = {
    id: "me",
    parentLabel: "지호 어머님",
    childId: "minjun",
    category,
    content,
    time,
    unread: true,
  };
  emit();
}
