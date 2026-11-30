import { notFound } from "next/navigation";

// Любой адрес внутри /ru, /kk, /en, для которого нет страницы, уводим в
// [locale]/not-found.tsx: там шапка, подвал и язык сайта. Без этого Next
// отдаёт свою английскую заглушку «This page could not be found».
export default function CatchAllNotFound() {
  notFound();
}
