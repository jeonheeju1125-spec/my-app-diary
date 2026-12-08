// 예시 데이터입니다. 실제 사람의 기록이 아닙니다.
// 칼로리는 화면을 보여 주기 위한 대략적인 숫자입니다.
// 화면(app/page.tsx)이 이 목록을 읽어서 보여 줍니다.

// 군것질 기록 한 건의 모양
export type Snack = {
  id: string; // 기록마다 다른 번호
  name: string; // 먹은 것
  amount: string; // 먹은 양
  time: string; // 먹은 시각 (시:분)
  category: string; // 분류 (과자, 음료, 사탕 등)
  calories: number; // 칼로리 (kcal)
};

// 예시 기록을 남긴 날짜 (연-월-일)
export const sampleDate = "2026-12-08";

// 하루 동안의 예시 군것질 4건 (늦게 먹은 것이 위에 오게 적었습니다)
export const sampleSnacks: Snack[] = [
  {
    id: "4",
    name: "감자칩",
    amount: "반 봉지",
    time: "21:10",
    category: "과자",
    calories: 170,
  },
  {
    id: "3",
    name: "젤리",
    amount: "작은 봉지 1개",
    time: "16:40",
    category: "사탕",
    calories: 120,
  },
  {
    id: "2",
    name: "딸기 우유",
    amount: "1팩 (200ml)",
    time: "13:20",
    category: "음료",
    calories: 130,
  },
  {
    id: "1",
    name: "초코칩 쿠키",
    amount: "2개",
    time: "10:30",
    category: "과자",
    calories: 160,
  },
];
