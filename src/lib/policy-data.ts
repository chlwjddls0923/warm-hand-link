export type PolicyCategory = "allowance" | "service" | "education" | "medical";

export const POLICY_CATEGORY_META: Record<
  PolicyCategory,
  { icon: string; label: string }
> = {
  allowance: { icon: "💰", label: "수당" },
  service: { icon: "🤝", label: "서비스" },
  education: { icon: "📚", label: "교육" },
  medical: { icon: "🏥", label: "의료" },
};

export type Policy = {
  id: string;
  category: PolicyCategory;
  title: string;
  summary: string;
  metaAmount: string;
  metaDeadline: string;
  isNew?: boolean;
  isDeadlineSoon?: boolean;
  eligibility: string[];
  benefits: string[];
  applySteps: string[];
  requiredDocs: string[];
  agency: { name: string; phone: string; website: string };
  daonNote: string;
};

export const POLICIES: Policy[] = [
  {
    id: "child-disability-allowance",
    category: "allowance",
    title: "장애아동수당",
    summary: "만 18세 미만 중증 장애 아동에게 월 최대 22만원 지원",
    metaAmount: "월 최대 22만원",
    metaDeadline: "연중 신청",
    isNew: true,
    eligibility: [
      "만 18세 미만 등록 장애 아동",
      "중증 장애 판정 (1~3급 기준)",
      "가구 소득인정액 기준 중위소득 70% 이하",
    ],
    benefits: [
      "중증 장애아동: 월 최대 22만원",
      "경증 장애아동: 월 최대 11만원",
      "매월 20일 계좌 입금",
    ],
    applySteps: [
      "주민등록상 주소지 동주민센터 방문",
      "신청서 및 구비서류 제출",
      "소득·재산 조사 (약 30일 소요)",
      "지급 결정 통보 및 입금 시작",
    ],
    requiredDocs: [
      "신청서 (주민센터 비치)",
      "장애인 등록증 사본",
      "가족관계증명서",
      "통장 사본",
    ],
    agency: {
      name: "보건복지상담센터",
      phone: "129",
      website: "bokjiro.go.kr",
    },
    daonNote:
      "지호 어머님께서 이미 발달재활서비스를 받고 계실 가능성이 높아요. 중복 수령 가능 여부는 동주민센터에 확인해 보세요.",
  },
  {
    id: "developmental-rehab-voucher",
    category: "service",
    title: "발달재활서비스",
    summary: "만 18세 미만 발달 지연 아동에게 월 25만원 바우처 지원",
    metaAmount: "월 25만원 바우처",
    metaDeadline: "5월 31일 마감",
    isDeadlineSoon: true,
    eligibility: [
      "만 18세 미만 장애 아동",
      "뇌병변·지적·자폐성·언어·청각·시각 장애",
      "기준 중위소득 180% 이하",
    ],
    benefits: [
      "월 25만원 바우처 (본인부담금 차등)",
      "언어·미술·음악·놀이·심리·운동 치료 선택",
      "지정 제공기관에서 자유롭게 이용",
    ],
    applySteps: [
      "동주민센터 방문 또는 복지로 온라인 신청",
      "서비스 대상자 결정 통지서 수령",
      "원하는 제공기관 선택·계약",
      "바우처 카드로 결제하며 이용",
    ],
    requiredDocs: [
      "신청서",
      "소득 증빙 서류",
      "진단서 또는 검사 자료",
      "장애인 등록증 (있는 경우)",
    ],
    agency: {
      name: "사회서비스 전자바우처",
      phone: "1566-0133",
      website: "socialservice.or.kr",
    },
    daonNote:
      "현재 받고 계신 미술 치료가 이 바우처로 결제 가능한지 제공기관에 확인해 보시면 좋아요.",
  },
  {
    id: "special-edu-support",
    category: "education",
    title: "장애학생 통합교육 지원",
    summary: "특수교육 보조원·맞춤 교재·통학 지원 제공",
    metaAmount: "학기 단위 신청",
    metaDeadline: "학교 통해 접수",
    eligibility: [
      "특수교육 대상자로 선정된 학생",
      "유치원·초·중·고 재학생",
      "통합교육 희망 가정",
    ],
    benefits: [
      "특수교육 보조원 배치",
      "맞춤형 학습 교재·보조공학 기기 제공",
      "통학 지원 (스쿨버스 또는 택시 바우처)",
    ],
    applySteps: [
      "재학 중인 학교에 지원 의사 전달",
      "특수교육운영위원회 심사",
      "지원 항목 결정 및 학기 시작 시점에 적용",
    ],
    requiredDocs: [
      "특수교육 대상자 선정 통지서",
      "보호자 동의서",
      "필요 시 의학적 소견서",
    ],
    agency: {
      name: "교육부 특수교육정책과",
      phone: "044-203-6566",
      website: "nise.go.kr",
    },
    daonNote:
      "지호가 곧 취학 연령에 가까워질 때 학교 측과 미리 상담하시면 학기 시작과 동시에 지원을 받으실 수 있어요.",
  },
  {
    id: "family-care-support",
    category: "service",
    title: "장애아 가족 돌봄지원",
    summary: "연 480시간 돌봄 인력 파견 (가족 휴식·병원 동행 등)",
    metaAmount: "연 480시간",
    metaDeadline: "분기별 신청",
    eligibility: [
      "만 18세 미만 등록 장애 아동 가구",
      "기준 중위소득 120% 이하 우선",
      "가족 돌봄 부담이 큰 가구",
    ],
    benefits: [
      "연간 최대 480시간 돌봄 인력 파견",
      "가족 휴식, 형제자매 돌봄, 병원 동행 등",
      "시간당 본인부담 약 1,500원",
    ],
    applySteps: [
      "관할 시·군·구청 또는 동주민센터 신청",
      "대상자 적격 심사",
      "돌봄 제공기관 매칭",
      "이용 일정 협의 후 서비스 시작",
    ],
    requiredDocs: [
      "신청서",
      "장애인 등록증 사본",
      "건강보험료 납부확인서",
    ],
    agency: {
      name: "한국장애인개발원",
      phone: "02-3433-0600",
      website: "koddi.or.kr",
    },
    daonNote:
      "어머님 본인의 휴식을 위해서도 활용할 수 있어요. 분기 시작 전에 신청해 두시면 일정 잡기가 수월합니다.",
  },
  {
    id: "rehab-medical-fee",
    category: "medical",
    title: "재활 의료비 본인부담 경감",
    summary: "재활 치료 본인부담률 인하 (10% → 5%)",
    metaAmount: "본인부담률 5%",
    metaDeadline: "진료 시 자동 적용",
    eligibility: [
      "등록 장애 아동 (등급 무관)",
      "재활 의료기관 진료 시",
      "건강보험 가입자",
    ],
    benefits: [
      "외래·입원 재활 치료 본인부담률 5%",
      "물리치료·작업치료·언어치료 포함",
      "별도 신청 없이 자동 적용",
    ],
    applySteps: [
      "재활 의료기관 방문 시 장애인 등록증 제시",
      "건강보험 정보 확인",
      "진료비 정산 시 자동 경감 적용",
    ],
    requiredDocs: [
      "장애인 등록증",
      "건강보험증",
    ],
    agency: {
      name: "국민건강보험공단",
      phone: "1577-1000",
      website: "nhis.or.kr",
    },
    daonNote:
      "병원에 처음 방문하실 때 접수 데스크에 장애인 등록증을 함께 제시해 주세요. 자동 적용이지만 확인이 필요한 경우가 있어요.",
  },
];

export const FEATURED_POLICY_ID = "developmental-rehab-voucher";

export function getPolicy(id: string): Policy | undefined {
  return POLICIES.find((p) => p.id === id);
}
