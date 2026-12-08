"use client";

// 첫 화면의 달력입니다. 날짜를 누르면 그날의 군것질 화면(/day/연-월-일)으로 넘어갑니다.
// 기록이 있는 날에는 그날 먹은 칼로리 합계가 작게 보입니다.

import Link from "next/link";
import { useState } from "react";
import { formatCalories, toDateString } from "@/lib/dates";
import { useSnacks, useToday } from "@/lib/snack-store";

const weekdays = ["일", "월", "화", "수", "목", "금", "토"];

export default function Calendar() {
  const today = useToday();
  const { snacks, showingSamples } = useSnacks();
  // 0이면 이번 달, -1이면 지난달, 1이면 다음 달
  const [monthOffset, setMonthOffset] = useState(0);

  // 서버에서 미리 만들 때는 오늘 날짜를 모르므로 빈 판만 보여 줍니다.
  if (!today) {
    return (
      <section className="mt-6 h-96 rounded-3xl border-2 border-amber-200 bg-white/90 shadow-[0_5px_0_rgb(252_211_77)]" />
    );
  }

  // 보여 줄 달 구하기
  const [todayYear, todayMonth] = today.split("-").map(Number);
  const shown = new Date(Date.UTC(todayYear, todayMonth - 1 + monthOffset, 1));
  const year = shown.getUTCFullYear();
  const month = shown.getUTCMonth() + 1; // 1~12
  const firstWeekday = shown.getUTCDay(); // 1일이 무슨 요일인지 (0 = 일요일)
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();

  // 날짜별로 먹은 횟수와 칼로리 합계를 모읍니다.
  const byDate = new Map<string, { count: number; total: number }>();
  for (const snack of snacks) {
    const day = byDate.get(snack.date) ?? { count: 0, total: 0 };
    day.count += 1;
    day.total += snack.calories;
    byDate.set(snack.date, day);
  }

  // 이번에 보여 주는 달의 요약
  const monthPrefix = `${year}-${String(month).padStart(2, "0")}-`;
  let monthDays = 0;
  let monthTotal = 0;
  for (const [date, day] of byDate) {
    if (date.startsWith(monthPrefix)) {
      monthDays += 1;
      monthTotal += day.total;
    }
  }

  // 달력 칸: 1일 앞의 빈칸 + 1일부터 마지막 날까지
  const cells: (number | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];

  return (
    <section
      className="mt-6 rounded-3xl border-2 border-amber-200 bg-white/90 p-4 shadow-[0_5px_0_rgb(252_211_77)] sm:p-5"
      aria-labelledby="calendar-title"
    >
      {/* 달 바꾸기 */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setMonthOffset(monthOffset - 1)}
          className="rounded-full px-3 py-1.5 font-bold text-amber-900 hover:bg-amber-100"
          aria-label="지난달"
        >
          ◀
        </button>
        <h2 id="calendar-title" className="text-xl font-extrabold text-amber-950">
          {year}년 {month}월
        </h2>
        <button
          type="button"
          onClick={() => setMonthOffset(monthOffset + 1)}
          className="rounded-full px-3 py-1.5 font-bold text-amber-900 hover:bg-amber-100"
          aria-label="다음 달"
        >
          ▶
        </button>
      </div>

      <p className="mt-1 text-center text-sm text-amber-800">
        {monthDays > 0
          ? `이번 달 ${monthDays}일 기록 · 모두 ${formatCalories(monthTotal)}kcal`
          : "이번 달은 아직 기록이 없어요"}
      </p>

      {/* 요일 줄 */}
      <div className="mt-4 grid grid-cols-7 text-center text-sm font-bold">
        {weekdays.map((weekday, index) => (
          <div
            key={weekday}
            className={
              index === 0
                ? "text-red-600"
                : index === 6
                  ? "text-blue-600"
                  : "text-amber-900"
            }
          >
            {weekday}
          </div>
        ))}
      </div>

      {/* 날짜 칸 */}
      <div className="mt-2 grid grid-cols-7 gap-1">
        {cells.map((day, index) => {
          if (day === null) return <div key={`blank-${index}`} />;

          const date = toDateString(year, month, day);
          const record = byDate.get(date);
          const weekday = index % 7;
          const isToday = date === today;

          return (
            <Link
              key={date}
              href={`/day/${date}`}
              aria-label={`${month}월 ${day}일${record ? `, ${record.count}번, ${formatCalories(record.total)}kcal` : ""}`}
              className={`flex aspect-square flex-col items-center justify-start rounded-xl pt-1 hover:bg-pink-50 ${
                record ? "bg-pink-100/70" : ""
              } ${isToday ? "ring-2 ring-pink-400" : ""}`}
            >
              <span
                className={`text-sm font-bold ${
                  weekday === 0
                    ? "text-red-600"
                    : weekday === 6
                      ? "text-blue-600"
                      : "text-amber-950"
                }`}
              >
                {day}
              </span>
              {record && (
                <span className="mt-auto mb-1 text-[11px] leading-none font-bold text-pink-700">
                  {formatCalories(record.total)}
                </span>
              )}
            </Link>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-amber-800">
          분홍 칸의 숫자는 그날 먹은 칼로리(kcal)예요.
        </p>
        <Link
          href={`/day/${today}`}
          className="rounded-full bg-pink-400 px-4 py-2 text-sm font-bold text-white shadow-[0_4px_0_rgb(219_39_119)] hover:bg-pink-500"
        >
          오늘 기록하기
        </Link>
      </div>

      {showingSamples && (
        <p className="mt-3 rounded-2xl bg-pink-50 px-4 py-2 text-sm text-pink-900">
          지금 보이는 기록은 예시예요. 날짜를 눌러 처음 기록하면 예시는 사라지고
          내 기록만 남아요.
        </p>
      )}
    </section>
  );
}
