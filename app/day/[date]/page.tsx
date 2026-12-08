// 하루 화면입니다. 주소가 /day/2026-12-08 이면 2026년 12월 8일의 군것질을 보여 줍니다.
// 폴더 이름 [date]의 대괄호는 "이 자리에 오는 글자를 date라는 이름으로 받는다"는 뜻입니다.

import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, isValidDate, shiftDate } from "@/lib/dates";
import DayLog from "./day-log";

export default async function DayPage({ params }: PageProps<"/day/[date]">) {
  const { date } = await params;

  // 주소에 날짜가 아닌 글자가 들어오면 "없는 페이지" 화면을 보여 줍니다.
  if (!isValidDate(date)) notFound();

  const previous = shiftDate(date, -1);
  const next = shiftDate(date, 1);

  return (
    <main className="mx-auto w-full max-w-xl px-4 py-10">
      <Link
        href="/"
        className="inline-block rounded-full bg-white/85 px-4 py-1.5 text-sm font-bold text-amber-900 hover:bg-white"
      >
        ← 달력으로
      </Link>

      {/* 날짜와 앞뒤 날로 가는 화살표 */}
      <header className="mt-4 flex items-center justify-between gap-2 rounded-3xl border-2 border-pink-200 bg-white/85 p-4 shadow-[0_5px_0_rgb(249_168_212)]">
        <Link
          href={`/day/${previous}`}
          className="rounded-full px-3 py-1.5 font-bold text-amber-900 hover:bg-amber-100"
          aria-label="전날"
        >
          ◀
        </Link>
        <h1 className="text-center text-xl font-extrabold text-amber-950 sm:text-2xl">
          <time dateTime={date}>{formatDate(date)}</time>
        </h1>
        <Link
          href={`/day/${next}`}
          className="rounded-full px-3 py-1.5 font-bold text-amber-900 hover:bg-amber-100"
          aria-label="다음 날"
        >
          ▶
        </Link>
      </header>

      <DayLog date={date} />
    </main>
  );
}
