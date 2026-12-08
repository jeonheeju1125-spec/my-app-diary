"use client";

// 하루 화면의 움직이는 부분: 그날의 요약, 군것질 적기 칸, 그날 먹은 목록입니다.

import { useRef } from "react";
import { type Snack, snackCategories } from "@/data/sample-activities";
import { formatCalories } from "@/lib/dates";
import { useSnacks } from "@/lib/snack-store";

// 기록 카드 색: 딸기 · 민트 · 레몬 크림을 차례로 돌려 가며 씁니다.
const cardStyles = [
  {
    card: "border-pink-200 shadow-[0_5px_0_rgb(249_168_212)]",
    badge: "bg-pink-100 text-pink-800",
  },
  {
    card: "border-emerald-200 shadow-[0_5px_0_rgb(110_231_183)]",
    badge: "bg-emerald-100 text-emerald-800",
  },
  {
    card: "border-amber-200 shadow-[0_5px_0_rgb(252_211_77)]",
    badge: "bg-amber-100 text-amber-900",
  },
];

const inputClass =
  "mt-1 w-full rounded-xl border-2 border-amber-200 bg-white px-3 py-2 text-amber-950 outline-none focus:border-pink-300";
const labelClass = "block text-sm font-semibold text-amber-900";

export default function DayLog({ date }: { date: string }) {
  const { snacks, showingSamples, addSnack, removeSnack } = useSnacks();
  const nameRef = useRef<HTMLInputElement>(null);

  // 이날 먹은 것만 골라, 늦게 먹은 것이 위에 오게 줄 세웁니다. (시각이 빈 것은 맨 아래)
  const daySnacks = snacks
    .filter((snack) => snack.date === date)
    .sort((a, b) => b.time.localeCompare(a.time));
  const total = daySnacks.reduce((sum, snack) => sum + snack.calories, 0);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") ?? "").trim();
    const calories = Number(data.get("calories"));
    if (!name || !Number.isFinite(calories) || calories < 0) return;

    const snack: Snack = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      date,
      time: String(data.get("time") ?? ""),
      name,
      amount: String(data.get("amount") ?? "").trim(),
      category: String(data.get("category") ?? "기타"),
      calories: Math.round(calories),
    };
    addSnack(snack);

    // 칸을 비우고, 다음 것을 바로 적을 수 있게 "먹은 것" 칸으로 갑니다.
    form.reset();
    nameRef.current?.focus();
  }

  function handleDelete(snack: Snack) {
    if (!window.confirm(`'${snack.name}' 기록을 지울까요?`)) return;
    removeSnack(snack.id);
  }

  return (
    <>
      {/* 이날의 요약 */}
      <section className="mt-6 grid grid-cols-2 gap-3" aria-label="이날 요약">
        <div className="rounded-3xl border-2 border-emerald-200 bg-white p-4 shadow-[0_5px_0_rgb(110_231_183)]">
          <p className="text-sm text-amber-800">먹은 횟수</p>
          <p className="mt-1 text-3xl font-extrabold text-amber-950">
            {daySnacks.length}
            <span className="ml-1 text-base font-bold">번</span>
          </p>
        </div>
        <div className="rounded-3xl border-2 border-pink-200 bg-white p-4 shadow-[0_5px_0_rgb(249_168_212)]">
          <p className="text-sm text-amber-800">칼로리 합계</p>
          <p className="mt-1 text-3xl font-extrabold text-amber-950">
            {formatCalories(total)}
            <span className="ml-1 text-base font-bold">kcal</span>
          </p>
        </div>
      </section>

      {/* 군것질 적기 */}
      <section
        className="mt-6 rounded-3xl border-2 border-amber-200 bg-white/90 p-5 shadow-[0_5px_0_rgb(252_211_77)]"
        aria-labelledby="add-title"
      >
        <h2 id="add-title" className="text-lg font-bold text-amber-950">
          이날 먹은 군것질 적기
        </h2>
        <form onSubmit={handleSubmit} className="mt-3 grid grid-cols-2 gap-3">
          <label className={`${labelClass} col-span-2`}>
            먹은 것
            <input
              ref={nameRef}
              type="text"
              name="name"
              required
              placeholder="예: 초코칩 쿠키"
              className={inputClass}
            />
          </label>
          <label className={labelClass}>
            먹은 양 <span className="font-normal text-amber-700">(선택)</span>
            <input
              type="text"
              name="amount"
              placeholder="예: 2개"
              className={inputClass}
            />
          </label>
          <label className={labelClass}>
            시각 <span className="font-normal text-amber-700">(선택)</span>
            <input type="time" name="time" className={inputClass} />
          </label>
          <label className={labelClass}>
            분류
            <select name="category" defaultValue="과자" className={inputClass}>
              {snackCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
          <label className={labelClass}>
            칼로리 (kcal)
            <input
              type="number"
              name="calories"
              required
              min={0}
              step={1}
              inputMode="numeric"
              placeholder="예: 160"
              className={inputClass}
            />
          </label>
          <button
            type="submit"
            className="col-span-2 mt-1 rounded-full bg-pink-400 px-4 py-2.5 font-bold text-white shadow-[0_4px_0_rgb(219_39_119)] hover:bg-pink-500 active:translate-y-0.5 active:shadow-[0_2px_0_rgb(219_39_119)]"
          >
            기록하기
          </button>
        </form>
        {showingSamples && (
          <p className="mt-3 rounded-2xl bg-pink-50 px-4 py-2 text-sm text-pink-900">
            지금 있는 기록은 예시예요. 처음 기록하면 예시는 사라지고 내 기록만
            남아요.
          </p>
        )}
      </section>

      {/* 이날 먹은 목록 */}
      <section className="mt-8" aria-labelledby="list-title">
        <div className="flex items-center justify-between gap-3 rounded-full bg-white/85 py-1.5 pr-1.5 pl-4">
          <h2 id="list-title" className="text-lg font-bold text-amber-950">
            먹은 군것질
          </h2>
          {showingSamples && (
            <span className="shrink-0 rounded-full bg-pink-100 px-3 py-1 text-sm font-semibold text-pink-800">
              예시 데이터
            </span>
          )}
        </div>

        {daySnacks.length === 0 ? (
          <p className="mt-4 rounded-2xl bg-white/85 px-4 py-6 text-center text-amber-900">
            이날은 아직 기록이 없어요. 위에서 적어 보세요.
          </p>
        ) : (
          <ul className="mt-4 space-y-4">
            {daySnacks.map((snack, index) => {
              const style = cardStyles[index % cardStyles.length];
              return (
                <li
                  key={snack.id}
                  className={`flex items-center justify-between gap-3 rounded-3xl border-2 bg-white p-4 ${style.card}`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-sm text-amber-800">
                      <span
                        className={`rounded-full px-3 py-0.5 font-semibold ${style.badge}`}
                      >
                        {snack.category}
                      </span>
                      {snack.time && (
                        <time dateTime={`${snack.date}T${snack.time}`}>
                          {snack.time}
                        </time>
                      )}
                    </div>
                    <h3 className="mt-2 font-bold text-amber-950">
                      {snack.name}
                    </h3>
                    {snack.amount && (
                      <p className="mt-1 text-stone-700">{snack.amount}</p>
                    )}
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-2">
                    <p className="text-xl font-extrabold text-amber-950">
                      {formatCalories(snack.calories)}
                      <span className="ml-0.5 text-sm font-bold">kcal</span>
                    </p>
                    {!showingSamples && (
                      <button
                        type="button"
                        onClick={() => handleDelete(snack)}
                        className="rounded-full px-2 py-0.5 text-sm text-stone-500 hover:bg-stone-100 hover:text-stone-800"
                      >
                        지우기
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </>
  );
}
