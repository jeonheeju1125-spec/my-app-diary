import { sampleActivities } from "@/data/sample-activities";
import { siteDescription, siteTitle } from "@/data/site";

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

      <section className="mt-8">
        <div className="flex items-center justify-between gap-3 rounded-full bg-white/85 py-1.5 pr-1.5 pl-4">
          <h2 className="text-lg font-bold text-amber-950">최근 기록</h2>
          <span className="shrink-0 rounded-full bg-pink-100 px-3 py-1 text-sm font-semibold text-pink-800">
            예시 데이터
          </span>
        </div>

        <ul className="mt-4 space-y-4">
          {sampleActivities.map((activity, index) => {
            const style = cardStyles[index % cardStyles.length];
            return (
              <li
                key={activity.id}
                className={`rounded-3xl border-2 bg-white p-4 ${style.card}`}
              >
                <div className="flex flex-wrap items-center gap-2 text-sm text-amber-800">
                  <span
                    className={`rounded-full px-3 py-0.5 font-semibold ${style.badge}`}
                  >
                    {activity.category}
                  </span>
                  <time dateTime={activity.date}>{activity.date}</time>
                </div>
                <h3 className="mt-2 font-bold text-amber-950">
                  {activity.title}
                </h3>
                <p className="mt-1 text-stone-700">{activity.memo}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <p className="mt-8 rounded-2xl bg-white/85 px-4 py-3 text-sm text-amber-900">
        아직 기록을 추가하거나 저장할 수 없습니다. 위 세 건은 화면을 보여 주기
        위한 예시입니다.
      </p>
    </main>
  );
}
