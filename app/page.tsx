import { siteDescription, siteTitle } from "@/data/site";
import Calendar from "./calendar";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-10">
      {/* 글씨가 과자 그림 위에서도 잘 읽히게, 머리글 뒤에 크림색 판을 깝니다. */}
      <header className="rounded-3xl border-2 border-pink-200 bg-white/85 p-5 shadow-[0_5px_0_rgb(249_168_212)]">
        <h1 className="text-3xl font-extrabold tracking-tight text-amber-950">
          {siteTitle}
        </h1>
        <p className="mt-2 text-amber-900">{siteDescription}</p>
      </header>

      {/* 달력: 날짜를 누르면 그날 화면으로 넘어갑니다. */}
      <Calendar />

      <p className="mt-8 rounded-2xl bg-white/85 px-4 py-3 text-sm text-amber-900">
        기록은 이 브라우저에만 저장돼요. 다른 컴퓨터나 다른 브라우저에서는 보이지
        않고, 브라우저의 사이트 데이터를 지우면 함께 사라질 수 있어요.
      </p>
    </main>
  );
}
