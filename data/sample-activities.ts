// 예시 데이터입니다. 실제 사람의 기록이 아닙니다.
// 칼로리는 화면을 보여 주기 위한 대략적인 숫자입니다.
// 처음 앱을 열었을 때, 아직 직접 적은 기록이 없으면 이 목록을 보여 줍니다.

// 군것질 기록 한 건의 모양
export type Snack = {
  id: string; // 기록마다 다른 번호
  date: string; // 먹은 날짜 (연-월-일)
  time: string; // 먹은 시각 (시:분). 비워 둘 수 있습니다.
  name: string; // 먹은 것
  amount: string; // 먹은 양. 비워 둘 수 있습니다.
  category: string; // 분류 (과자, 음료, 사탕 등)
  calories: number; // 칼로리 (kcal)
};

// 고를 수 있는 분류
export const snackCategories = [
  "과자",
  "사탕",
  "초콜릿",
  "빵",
  "아이스크림",
  "음료",
  "기타",
];

// 이틀 동안의 예시 군것질 6건
export const sampleSnacks: Snack[] = [
  {
    id: "sample-6",
    date: "2026-12-08",
    time: "21:10",
    name: "감자칩",
    amount: "반 봉지",
    category: "과자",
    calories: 170,
  },
  {
    id: "sample-5",
    date: "2026-12-08",
    time: "16:40",
    name: "젤리",
    amount: "작은 봉지 1개",
    category: "사탕",
    calories: 120,
  },
  {
    id: "sample-4",
    date: "2026-12-08",
    time: "13:20",
    name: "딸기 우유",
    amount: "1팩 (200ml)",
    category: "음료",
    calories: 130,
  },
  {
    id: "sample-3",
    date: "2026-12-08",
    time: "10:30",
    name: "초코칩 쿠키",
    amount: "2개",
    category: "과자",
    calories: 160,
  },
  {
    id: "sample-2",
    date: "2026-12-07",
    time: "19:00",
    name: "아이스크림 콘",
    amount: "1개",
    category: "아이스크림",
    calories: 250,
  },
  {
    id: "sample-1",
    date: "2026-12-07",
    time: "15:30",
    name: "초콜릿",
    amount: "3조각",
    category: "초콜릿",
    calories: 160,
  },
];
