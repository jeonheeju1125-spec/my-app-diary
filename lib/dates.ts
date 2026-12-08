// 날짜와 숫자를 다루는 작은 도우미들입니다.
// 서버에서도, 브라우저에서도 쓸 수 있습니다.

function pad(value: number) {
  return String(value).padStart(2, "0");
}

// 연, 월(1~12), 일 → "2026-12-08"
export function toDateString(year: number, month: number, day: number) {
  return `${year}-${pad(month)}-${pad(day)}`;
}

// 오늘 날짜를 "연-월-일" 글자로 만듭니다.
export function todayString() {
  const now = new Date();
  return toDateString(now.getFullYear(), now.getMonth() + 1, now.getDate());
}

// "2026-12-08"처럼 올바른 날짜 글자인지 확인합니다.
export function isValidDate(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const parsed = new Date(`${date}T00:00:00Z`);
  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === date
  );
}

// 날짜를 하루 앞뒤로 옮깁니다. ("2026-12-08", -1) → "2026-12-07"
export function shiftDate(date: string, days: number) {
  const parsed = new Date(`${date}T00:00:00Z`);
  parsed.setUTCDate(parsed.getUTCDate() + days);
  return parsed.toISOString().slice(0, 10);
}

// "2026-12-08" → "2026년 12월 8일 (화)"
const dateFormatter = new Intl.DateTimeFormat("ko-KR", {
  year: "numeric",
  month: "long",
  day: "numeric",
  weekday: "short",
  timeZone: "UTC",
});
export function formatDate(date: string) {
  const parsed = new Date(`${date}T00:00:00Z`);
  return Number.isNaN(parsed.getTime()) ? date : dateFormatter.format(parsed);
}

// 1234 → "1,234"
export function formatCalories(calories: number) {
  return calories.toLocaleString("ko-KR");
}
