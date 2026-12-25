import taxi from "./assets/taxi.webp";
import avito from "./assets/avito.webp";

export type Project = {
  id: number; author: string; title: string; image: string; desc: string;
  tags: string[]; category: string; status: string; stack: string;
  price?: number; likes: number; comments: number; boost?: boolean; market: boolean; showcase: boolean;
};

export const initialProjects: Project[] = [
  { id: 1, author: "cuesoul", title: "Парсер объявлений авито", image: avito,
    desc: "Парсинг объявлений с Авито прямо в телеграм.\nСкорость парсинга до 1 секунды.\nПодходит перекупам и продавцам.",
    tags: ["Телеграм", "MINI APP", "B2B"], category: "MINI APP", status: "ГОТОВЫЙ", stack: "Python",
    price: 5000, likes: 31, comments: 2, boost: true, market: true, showcase: true },
  { id: 2, author: "vilian", title: "Сервис для заказа такси", image: taxi,
    desc: "Заказ такси в мини-приложении: трекер поездок и пожелания к заказу.",
    tags: ["Телеграм", "MINI APP", "B2B"], category: "MINI APP", status: "ГОТОВЫЙ", stack: "React",
    price: 5000, likes: 12, comments: 2, market: true, showcase: true },
  { id: 3, author: "vilian", title: "Сервис для заказа такси", image: taxi,
    desc: "Веб-версия сервиса заказа такси.",
    tags: ["Телеграм", "MINI APP", "B2B"], category: "САЙТ", status: "ГОТОВЫЙ", stack: "React",
    price: 3900, likes: 12, comments: 2, market: true, showcase: true },
];

export type Comment = { id: number; name: string; color: string; time: string; text: string; likes: number; liked?: boolean };

export const initialComments: Comment[] = [
  { id: 1, name: "MONOROOM", color: "#9fb5ff", time: "5 МИН НАЗАД", likes: 12, text: "Собрал у себя привычку пить воду — работает, уведомления не бесят. Жду виджет на экран блокировки." },
  { id: 2, name: "KALOMNA", color: "#ffe06a", time: "12 МИН НАЗАД", likes: 12, text: "Интерфейс чистый, но не хватает экспорта статистики в CSV. В остальном топ." },
  { id: 3, name: "VOIDKID", color: "#ff78a8", time: "32 МИН НАЗАД", likes: 12, text: "Забрал в сохранённые. Наконец-то трекер, который выглядит как трекер, а не как календарь 2014." },
];

export type Filters = { category: string; status: string; sort: string; stack: string; from: string; to: string };
export const defaultFilters: Filters = { category: "ВСЕ", status: "", sort: "НОВЫЕ", stack: "", from: "", to: "" };

export function applyFilters(list: Project[], f: Filters, q: string, market: boolean) {
  const res = list.filter((p) =>
    (market ? p.market : p.showcase) &&
    (f.category === "ВСЕ" || p.category === f.category) &&
    (!f.status || p.status === f.status) &&
    (market || !f.stack || (f.stack === "Другое" ? !["Python", "React", "Java"].includes(p.stack) : p.stack.toLowerCase() === f.stack.toLowerCase())) &&
    (!market || !f.from || (p.price ?? 0) >= Number(f.from)) &&
    (!market || !f.to || (p.price ?? 0) <= Number(f.to)) &&
    `${p.title} ${p.author} ${p.tags.join(" ")}`.toLowerCase().includes(q.trim().toLowerCase()),
  );
  if (f.sort === "ПОПУЛЯРНЫЕ") res.sort((a, b) => b.likes - a.likes);
  if (f.sort === "ДЕШЕВЛЕ") res.sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
  if (f.sort === "ДОРОЖЕ") res.sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
  return res;
}

export const rub = (n: number) => `${n} ₽`;
