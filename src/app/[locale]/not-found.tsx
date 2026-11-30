import type { Metadata } from "next";
import { useLocale } from "next-intl";
import { getLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// 404 в стиле сайта (с 30.11.2026): степь в технике бумажной перекладки,
// жеребёнок отбился от табуна, тропа ведёт обратно. Код ответа остаётся 404.
// Тексты здесь, а не в messages: страница одна, три языка, правок почти не будет.
const COPY = {
  ru: {
    kicker: "Ошибка 404",
    title: "Такой страницы нет",
    lead: "Ссылка могла устареть, или в адресе опечатка. Курсы и даты — в расписании, всё остальное — на главной.",
    home: "На главную",
    schedule: "Расписание курсов",
    contact: "Оставить заявку",
  },
  kk: {
    kicker: "404 қатесі",
    title: "Мұндай парақша жоқ",
    lead: "Сілтеме ескірген болуы мүмкін немесе мекенжайда қате бар. Курстар мен күндері кестеде, қалғаны басты бетте.",
    home: "Басты бетке",
    schedule: "Курстар кестесі",
    contact: "Өтінім қалдыру",
  },
  en: {
    kicker: "Error 404",
    title: "This page doesn’t exist",
    lead: "The link may be outdated, or the address has a typo. Courses and dates are in the schedule; everything else is on the home page.",
    home: "Go to home page",
    schedule: "Course schedule",
    contact: "Send a request",
  },
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = COPY[locale as keyof typeof COPY] ?? COPY.ru;
  return { title: t.kicker, robots: { index: false, follow: true } };
}

export default function NotFound() {
  const locale = useLocale();
  const t = COPY[locale as keyof typeof COPY] ?? COPY.ru;

  return (
    <>
      <Header />
      <main className="paper-section">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[5fr_7fr] lg:gap-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#006D77]">{t.kicker}</p>
            <h1 className="mt-3 text-[length:var(--type-display)] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#14282A] [text-wrap:balance]">
              {t.title}
            </h1>
            <p className="mt-3 max-w-xl text-[length:var(--type-body)] leading-[1.5] text-[#3E4F52]">{t.lead}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="/"
                className="rounded-full bg-[#F0BB1E] px-6 py-3 font-bold text-[#14282A] transition-colors hover:bg-[#F5CA3B]"
              >
                {t.home}
              </Link>
              <Link href="/schedule" className="font-bold text-[#00767D] underline underline-offset-4 hover:text-[#14282A]">
                {t.schedule}
              </Link>
              <Link href="/#contact" className="font-bold text-[#00767D] underline underline-offset-4 hover:text-[#14282A]">
                {t.contact}
              </Link>
            </div>
          </div>
          <picture>
            <source media="(max-width: 720px)" srcSet="/images/404/abadan-kz-404-m.webp" />
            <img
              src="/images/404/abadan-kz-404.webp"
              alt=""
              width={1536}
              height={1024}
              decoding="async"
              className="block h-auto w-full rounded-2xl"
            />
          </picture>
        </div>
      </main>
      <Footer />
    </>
  );
}
