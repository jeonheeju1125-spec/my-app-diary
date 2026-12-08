import { sampleDate, sampleSnacks } from "@/data/sample-activities";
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
  // 하루 동안 먹은 횟수와 칼로리 합계
  const snackCount = sampleSnacks.length;
  const totalCalories = sampleSnacks.reduce(
    (sum, snack) => sum + snack.calories,
    0,
  );

  return (
    <main className="mx-auto w-full max-w-xl px-4 py-10">
      {/* 글씨가 과자 그림 위에서도 잘 읽히게, 머리글 뒤에 크림색 판을 깝니다. */}
      <header className="rounded-3xl border-2 border-pink-200 bg-white/85 p-5 shadow-[0_5px_0_rgb(249_168_212)]">
        <h1 className="text-3xl font-extrabold tracking-tight text-amber-950">
          {siteTitle}
        </h1>
        <p className="mt-2 text-amber-900">{siteDescription}</p>
      </header>

      {/* 하루 요약: 몇 번 먹었는지, 모두 몇 칼로리인지 */}
      <section className="mt-6" aria-label="하루 요약">
        <p className="text-sm font-semibold text-amber-950">
          <time dateTime={sampleDate}>{sampleDate}</time> 하루 동안
        </p>
        <div className="mt-2 grid grid-cols-2 gap-3">
          <div className="rounded-3xl border-2 border-emerald-200 bg-white p-4 shadow-[0_5px_0_rgb(110_231_183)]">
            <p className="text-sm text-amber-800">먹은 횟수</p>
            <p className="mt-1 text-3xl font-extrabold text-amber-950">
              {snackCount}
              <span className="ml-1 text-base font-bold">번</span>
            </p>
          </div>
          <div className="rounded-3xl border-2 border-pink-200 bg-white p-4 shadow-[0_5px_0_rgb(249_168_212)]">
            <p className="text-sm text-amber-800">칼로리 합계</p>
            <p className="mt-1 text-3xl font-extrabold text-amber-950">
              {totalCalories.toLocaleString("ko-KR")}
              <span className="ml-1 text-base font-bold">kcal</span>
            </p>
          </div>
        </div>
      </section>

      <section className="mt-8">
        <div className="flex items-center justify-between gap-3 rounded-full bg-white/85 py-1.5 pr-1.5 pl-4">
          <h2 className="text-lg font-bold text-amber-950">먹은 군것질</h2>
          <span className="shrink-0 rounded-full bg-pink-100 px-3 py-1 text-sm font-semibold text-pink-800">
            예시 데이터
          </span>
        </div>

        <ul className="mt-4 space-y-4">
          {sampleSnacks.map((snack, index) => {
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
                    <time dateTime={`${sampleDate}T${snack.time}`}>
                      {snack.time}
                    </time>
                  </div>
                  <h3 className="mt-2 font-bold text-amber-950">{snack.name}</h3>
                  <p className="mt-1 text-stone-700">{snack.amount}</p>
                </div>
                <p className="shrink-0 text-right text-xl font-extrabold text-amber-950">
                  {snack.calories.toLocaleString("ko-KR")}
                  <span className="ml-0.5 text-sm font-bold">kcal</span>
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      <p className="mt-8 rounded-2xl bg-white/85 px-4 py-3 text-sm text-amber-900">
        아직 군것질을 추가하거나 저장할 수 없습니다. 위 네 건은 화면을 보여 주기
        위한 예시이고, 칼로리도 대략적인 숫자입니다.
      </p>
    </main>
  );
}
