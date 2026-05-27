export type EligibilityAnswers = {
  age: string;
  registration: string;
  income: string;
  otherBenefits: string[];
};

export const DEFAULT_ANSWERS: EligibilityAnswers = {
  age: "만 6~12세",
  registration: "✅ 등록 완료 — 중증 (1~3급 또는 심한 장애)",
  income: "기준 중위소득 50~100% (예: 4인 가구 월 286~573만원)",
  otherBenefits: ["발달재활서비스 바우처"],
};

let latest: EligibilityAnswers = { ...DEFAULT_ANSWERS };

export function setAnswers(a: EligibilityAnswers) {
  latest = a;
}
export function getAnswers(): EligibilityAnswers {
  return latest;
}

export const AGE_OPTIONS = [
  "만 6세 미만",
  "만 6~12세",
  "만 13~17세",
  "만 18세 이상",
];

export const REGISTRATION_OPTIONS = [
  "✅ 등록 완료 — 중증 (1~3급 또는 심한 장애)",
  "✅ 등록 완료 — 경증 (4~6급 또는 심하지 않은 장애)",
  "⏳ 등록 진행 중",
  "❌ 등록하지 않음",
];

export const INCOME_OPTIONS = [
  "기준 중위소득 50% 이하 (예: 4인 가구 월 286만원 이하)",
  "기준 중위소득 50~100% (예: 4인 가구 월 286~573만원)",
  "기준 중위소득 100% 초과",
  "잘 모르겠어요",
];

export const OTHER_BENEFIT_OPTIONS = [
  "장애인연금 수령 중",
  "기초생활보장 수급 중",
  "발달재활서비스 바우처",
  "해당 없음",
];

export const RESULT_SUMMARY = [
  { label: "정책 대상 연령 범위", key: "age" as const },
  { label: "신청 자격 충족", key: "registration" as const },
  { label: "소득 기준 부합", key: "income" as const },
  { label: "중복 수령 가능", key: "otherBenefits" as const },
];
