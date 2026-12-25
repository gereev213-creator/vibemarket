import { useState, type ReactNode } from "react";
import logo from "./assets/logo.webp";
import hero from "./assets/hero.webp";
import bust from "./assets/bust.webp";
import busth from "./assets/busth.webp";
import piggy from "./assets/piggy.webp";
import qr from "./assets/card.webp";
import act1 from "./assets/act1.webp";
import act2 from "./assets/act2.webp";
import act3 from "./assets/act3.webp";
import box from "./assets/boxtext.webp";
import boost from "./assets/boost.webp";
import files from "./assets/files.webp";
import iShow from "./assets/i-show.webp";
import iMarket from "./assets/i-market.webp";
import iDraft from "./assets/i-draft.webp";
import big from "./assets/project.webp";
import heart from "./assets/i-heart.webp";
import { rub, type Comment, type Project } from "./data";
import { Back, Chevron, Chips, Coin, Header, LogoButton, PlusButton, Primary } from "./ui";

const Scroll = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`noscroll min-h-0 flex-1 overflow-y-auto ${className}`}>{children}</div>
);

const Section = ({ title, action, onClick }: { title: ReactNode; action: string; onClick: () => void }) => (
  <div className="flex items-center justify-between px-[15px]">
    <h2 className="m-0 flex items-center gap-1 text-base font-bold">{title}</h2>
    <button onClick={onClick} className="flex items-center gap-1 text-sm font-bold text-muted">{action}<Chevron /></button>
  </div>
);

/* ---------- Главная ---------- */
export function Home(props: { onAdd: () => void; onHome: () => void; onTop: () => void; onBoost: () => void; onNew: () => void; boosted: ReactNode; fresh: ReactNode }) {
  return (
    <Scroll className="pb-28">
      <div className="flex h-[104px] items-start justify-between px-[17px] pt-[27px]">
        <button onClick={props.onHome} className="flex h-[50px] items-center gap-1">
          <span className="size-[50px] overflow-hidden"><LogoMark /></span>
          <span className="bg-gradient-to-r from-[#ffc738] via-[#ff78a8] to-[#9fb5ff] bg-clip-text text-2xl font-black text-transparent">ВАЙБМАРКЕТ</span>
        </button>
        <PlusButton onClick={props.onAdd} />
      </div>
      <button onClick={props.onTop} aria-label="Топ-5 проектов недели. Смотреть" className="mx-4 block h-[200px] w-[358px] overflow-hidden rounded-[23px] shadow-[0_5px_50px_rgba(255,184,204,0.2)]">
        <img src={hero} alt="" className="size-full" />
      </button>
      <div className="flex justify-center gap-[6px] py-3">
        <i className="size-[7px] rounded-full bg-[#ff78a8]" /><i className="size-[7px] rounded-full bg-muted" /><i className="size-[7px] rounded-full bg-muted" />
      </div>
      <Section title={<img src={bust} alt="Вай Буст" className="-ml-1 h-[31px]" />} action="Хочу тоже" onClick={props.onBoost} />
      <div className="mt-3 flex flex-col items-center gap-[10px]">{props.boosted}</div>
      <div className="mt-4"><Section title="Новое сегодня" action="Все" onClick={props.onNew} /></div>
      <div className="mt-3 flex flex-col items-center gap-[10px]">{props.fresh}</div>
    </Scroll>
  );
}

const LogoMark = () => <img src={logo} alt="" className="size-full rounded-full" />;

/* ---------- Профиль ---------- */
export function Profile({ projects, activity, onHome, onAdd, onOpen, onAll, onShare }: {
  projects: Project[]; activity: string[]; onHome: () => void; onAdd: () => void; onOpen: (id: number) => void; onAll: () => void; onShare: () => void;
}) {
  const [face, setFace] = useState(0);
  const [all, setAll] = useState(false);
  const feed = [
    ...activity.map((t) => [act2, t, "Только что"]),
    [act1, "Комментарий от @kolomna", "Сегодня, 14:20"],
    [act2, "Ваш проект «Сервис для заказа такси» купили", "Вчера, 19:05"],
    [act3, "@dongengry оставил реакцию вашему проекту", "12 октября, 11:40"],
    [act3, "@tufhorry оставил реакцию вашему проекту", "10 октября, 09:15"],
  ];
  return (
    <>
      <Header title="Профиль" left={<LogoButton onClick={onHome} />} right={
        <button aria-label="Поделиться" onClick={onShare} className="grid size-[50px] place-items-center rounded-full bg-white shadow-card">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#060606" strokeWidth="2.4"><path d="M6 18L18 6M8 6h10v10" /></svg>
        </button>} />
      <Scroll className="pb-28">
        <button onClick={() => setFace(1 - face)} aria-label="Перевернуть карту" className="mx-4 block h-[200px] w-[358px] overflow-hidden rounded-[23px]">
          <img key={face} src={face ? qr : piggy} alt={face ? "Gereev, @cuesoul, 3 проекта" : "Мой баланс: 56 000 ₽"} className="anim-fade size-full" />
        </button>
        <div className="mt-4"><Section title="Мои проекты" action="Все" onClick={onAll} /></div>
        <div className="noscroll mt-3 flex gap-[13px] overflow-x-auto px-4 pb-2">
          <button aria-label="Добавить проект" onClick={onAdd} className="grad-border h-[112px] w-[76px] shrink-0 rounded-[20px] text-3xl font-normal text-[#ff78a8]">+</button>
          {projects.map((p) => (
            <button key={p.id} onClick={() => onOpen(p.id)} className="flex h-[112px] w-[131px] shrink-0 flex-col justify-end rounded-[20px] bg-white p-3 text-left shadow-card">
              <b className="line-clamp-2 text-xs leading-[15px]">{p.title}</b>
              <span className="mt-1 text-[10px] font-bold text-muted">{p.price ? rub(p.price) : "Витрина"}</span>
            </button>
          ))}
        </div>
        <div className="mt-3"><Section title="Последняя активность" action={all ? "Свернуть" : "Все"} onClick={() => setAll(!all)} /></div>
        <ul className="mx-4 mt-3 list-none rounded-3xl bg-white p-4 shadow-card">
          {(all ? feed : feed.slice(0, 4)).map(([icon, text, time], i) => (
            <li key={i} className="flex gap-3 py-[5px]">
              <img src={icon} alt="" className="size-9 rounded-full" />
              <div><b className="block text-sm leading-[18px]">{text}</b><span className="text-[10px] font-bold text-muted">{time}</span></div>
            </li>
          ))}
        </ul>
      </Scroll>
    </>
  );
}

/* ---------- Проект ---------- */
const ProjectHead = ({ p }: { p: Project }) => (
  <div className="px-4">
    <div className="flex h-6 items-center gap-[10px]">
      <i className="size-6 rounded-full bg-muted" />
      <b className="flex-1 text-sm uppercase">@{p.author}</b>
      <span className="rounded-full bg-white px-[10px] py-[5px] text-[10px] font-bold shadow-card">{p.category}</span>
    </div>
    <h2 className="m-0 mt-5 text-base font-bold uppercase leading-5">{p.title}</h2>
    <div className="mt-5 flex gap-2">
      {[p.tags[0], p.stack].map((t) => <span key={t} className="rounded-full bg-white px-2 py-[5px] text-[10px] font-bold uppercase">{t}</span>)}
    </div>
  </div>
);

export function ProjectScreen({ p, market, bought, onBack, onBuy, onGo, onComments }: {
  p: Project; market: boolean; bought: boolean; onBack: () => void; onBuy: () => void; onGo: () => void; onComments: () => void;
}) {
  return (
    <>
      <Header title="Проект" left={<Back onClick={onBack} />} />
      <Scroll className="-mt-[5px]">
        <div className="flex min-h-full flex-col">
          <ProjectHead p={p} />
          {p.id === 1 ? (
            <img src={big} alt={p.title} className="mx-4 mt-5 h-[270px] w-[359px] shrink-0 rounded-[26px]" />
          ) : (
  <div className={`relative mx-4 mt-5 h-[270px] shrink-0 overflow-hidden rounded-[26px] ${p.boost ? "grad-border shadow-[0_5px_20px_rgba(255,120,168,0.2)]" : "bg-white shadow-card"}`}>
              <img src={p.image} alt={p.title} className="size-full object-contain" />
              {p.boost && <Coin className="absolute right-2 top-2" />}
            </div>
          )}
          <div className="mx-4 mt-5 rounded-3xl bg-white px-4 py-3 shadow-card">
            <b className="text-sm">О проекте</b>
            <p className="m-0 mt-1 whitespace-pre-line text-[10px] font-bold leading-[13px] text-muted">{p.desc}</p>
          </div>
          {!market && <button onClick={onComments} className="mx-4 mt-3 flex shrink-0 items-center justify-between rounded-3xl bg-white px-4 py-3 text-sm font-bold shadow-card">Комментарии<Chevron /></button>}
          <div className="mt-auto p-4 pb-[26px]">
            {market && !bought ? (
              <div className="relative">
                <p className="m-0 mb-3 text-center text-[10px] text-muted">Файлы проекта будут доступны после оплаты</p>
                <img src={files} alt="" className="pointer-events-none absolute -left-10 -top-12 w-[120px]" />
                <div className="rounded-3xl bg-[#b69cff] p-4 text-white shadow-card">
                  <b className="block text-[10px]">ИТОГО</b>
                  <div className="mb-3 text-right text-3xl font-bold">{rub(p.price ?? 0)}</div>
                  <Primary onClick={onBuy}>Купить за {rub(p.price ?? 0)}</Primary>
                </div>
              </div>
            ) : (
              <Primary onClick={onGo}>Перейти</Primary>
            )}
          </div>
        </div>
      </Scroll>
    </>
  );
}

/* ---------- Комментарии ---------- */
export function Comments({ p, list, onBack, onAdd, onLike }: { p: Project; list: Comment[]; onBack: () => void; onAdd: (t: string) => void; onLike: (id: number) => void }) {
  const [text, setText] = useState("");
  return (
    <>
      <Header title="Комментарии" left={<Back onClick={onBack} />} />
      <Scroll className="-mt-[5px]">
        <ProjectHead p={p} />
        <h3 className="mx-[15px] mb-5 mt-5 text-base font-bold">Комментарии: {list.length}</h3>
        <div className="flex flex-col gap-[9px] px-[15px] pb-4">
          {list.map((c) => (
            <article key={c.id} className="flex gap-3 rounded-3xl bg-white px-4 py-3 shadow-card">
              <span className="grid size-8 shrink-0 place-items-center rounded-full text-xs font-bold" style={{ background: c.color }}>{c.name[0]}</span>
              <div className="min-w-0 flex-1">
                <div className="flex justify-between"><b className="text-sm">{c.name}</b><span className="text-[10px] font-bold text-muted">{c.time}</span></div>
                <p className="m-0 mt-1 break-words text-sm leading-[18px]">{c.text}</p>
                <div className="mt-1 flex gap-3 text-[10px] font-bold">
                  <button aria-pressed={!!c.liked} onClick={() => onLike(c.id)} className="flex items-center gap-1">
                    <img src={heart} alt="Нравится" className="size-[13px]" />{c.likes + (c.liked ? 1 : 0)}
                  </button>
                  <button onClick={() => { setText(`@${c.name.toLowerCase()}, `); document.getElementById("review")?.focus(); }} className="flex items-center gap-1 text-muted">ОТВЕТИТЬ ›</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Scroll>
      <form className="shrink-0 px-4 pb-3 pt-2" onSubmit={(e) => { e.preventDefault(); if (text.trim()) { onAdd(text.trim()); setText(""); } }}>
        <div className="flex h-[52px] items-center rounded-full bg-white pl-5 pr-2 shadow-card">
          <input id="review" value={text} onChange={(e) => setText(e.target.value)} placeholder="Написать отзыв..." className="min-w-0 flex-1 rounded bg-transparent text-sm" />
          <button aria-label="Отправить" className="grid size-9 place-items-center rounded-full bg-ink text-white"><Chevron /></button>
        </div>
        <p className="m-0 mx-auto mt-3 w-[240px] text-center text-[10px] leading-[13px] text-muted">Уважайте друг друга. Запрещенные комментарии будут баниться!</p>
      </form>
    </>
  );
}

/* ---------- Размещение ---------- */
export function Add({ onBack, onPick, onDraft }: { onBack: () => void; onPick: (market: boolean) => void; onDraft: () => void }) {
  const Row = ({ icon, title, sub, onClick }: { icon: string; title: string; sub: string; onClick: () => void }) => (
    <button onClick={onClick} className="flex h-[60px] w-full items-center gap-3 px-4 text-left">
      <img src={icon} alt="" className="size-9 rounded-full" />
      <span className="flex-1"><b className="block text-sm">{title}</b><span className="text-[10px] font-bold text-muted">{sub}</span></span>
      <Chevron />
    </button>
  );
  return (
    <>
      <Header title="Размещение" left={<Back onClick={onBack} />} />
      <Scroll>
        <img src={box} alt="Размести проект" className="mx-4 block h-[198px] w-[358px] rounded-[23px] bg-ink object-cover shadow-[0_5px_50px_rgba(255,184,204,0.2)]" />
        <h2 className="mx-[15px] mb-[26px] mt-[26px] text-base font-bold">Куда разместить</h2>
        <div className="mx-[15px] rounded-3xl bg-white py-1 shadow-card">
          <Row icon={iShow} title="На витрину" sub="Покажи проект сообществу" onClick={() => onPick(false)} />
          <Row icon={iMarket} title="В маркетплейс" sub="Продай свой проект" onClick={() => onPick(true)} />
        </div>
        <h2 className="mx-[15px] mb-[22px] mt-[26px] text-base font-bold">Черновики</h2>
        <div className="mx-[15px] rounded-3xl bg-white shadow-card">
          <Row icon={iDraft} title="Орбита — трекер привычек" sub="Продолжить редактирование" onClick={onDraft} />
        </div>
      </Scroll>
    </>
  );
}

/* ---------- Формы ---------- */
export type Draft = { title: string; desc: string; category: string; status: string; stack: string; price: string; cover: string };

const Label = ({ children }: { children: ReactNode }) => <span className="mb-[5px] ml-[2px] mt-4 block text-[10px] font-bold uppercase text-muted">{children}</span>;
const field = "w-full box-border rounded-2xl border-0 bg-white px-[14px] text-[11px]";

export function Form({ market, initialTitle, onBack, onSubmit }: { market: boolean; initialTitle: string; onBack: () => void; onSubmit: (d: Draft) => void }) {
  const [d, setD] = useState<Draft>({ title: initialTitle, desc: "", category: "ВСЕ", status: "ГОТОВЫЙ", stack: "React", price: "", cover: "" });
  const [inc, setInc] = useState<string[]>(["Исходный код"]);
  const set = (k: keyof Draft) => (v: string) => setD((s) => ({ ...s, [k]: v }));
  return (
    <>
      <Header title={market ? "В маркетплейс" : "На витрину"} left={<Back onClick={onBack} />} />
      <Scroll className="-mt-[9px]">
        <form className="px-[15px] pb-6" onSubmit={(e) => { e.preventDefault(); onSubmit(d); }}>
          <h2 className="m-0 text-base font-bold">Расскажите о проекте</h2>
          <label><Label>Название *</Label><input required pattern=".*\S.*" value={d.title} onChange={(e) => set("title")(e.target.value)} placeholder="Название проекта" className={`${field} h-[45px]`} /></label>
          <label><Label>Описание *</Label><textarea required value={d.desc} onChange={(e) => set("desc")(e.target.value)} placeholder="Что делает проект и кому он полезен" className={`${field} h-20 resize-none pt-4`} /></label>
          <Label>Категория *</Label><Chips items={["ВСЕ", "MINI APP", "САЙТ", "БОТ"]} value={d.category} onChange={set("category")} />
          <Label>Статус *</Label><Chips items={["ГОТОВЫЙ", "ТРЕБУЕТ ДОРАБОТКА", "В РАЗРАБОТКЕ"]} value={d.status} onChange={set("status")} />
          {market && (
            <>
              <label><Label>Стоимость *</Label><input required inputMode="numeric" value={d.price} onChange={(e) => set("price")(e.target.value.replace(/\D/g, "").replace(/^0+/, ""))} placeholder="Цена в рублях" className={`${field} h-[45px]`} /></label>
              <Label>Что входит в покупку</Label>
              {["Исходный код", "Дизайн в Figma", "Документация", "Помощь с запуском"].map((o) => (
                <label key={o} className="flex h-[34px] items-center gap-2 text-[10px] font-bold text-muted">
                  <input type="checkbox" className="size-4 accent-[#060606]" checked={inc.includes(o)} onChange={() => setInc(inc.includes(o) ? inc.filter((x) => x !== o) : [...inc, o])} />{o}
                </label>
              ))}
              <label><Label>Права и условия передачи</Label><textarea placeholder="Какие права получит покупатель" className={`${field} h-[65px] resize-none pt-4`} /></label>
            </>
          )}
          <Label>Стэк</Label><Chips items={["React", "Python", "Java"]} value={d.stack} onChange={set("stack")} />
          <label><Label>Ссылка на проект</Label><input type="url" placeholder="https://" className={`${field} h-[45px]`} /></label>
          <Label>Обложка</Label>
          <label className="relative grid h-[100px] cursor-pointer place-items-center overflow-hidden rounded-3xl border border-solid border-muted bg-white text-[10px] font-bold shadow-card">
            {d.cover ? <img src={d.cover} alt="Обложка" className="size-full object-cover" /> : <span className="text-center"><span className="block text-3xl font-normal">+</span>ЗАГРУЗИТЬ</span>}
            <input type="file" accept="image/*" className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) set("cover")(URL.createObjectURL(f)); }} />
          </label>
          <Primary type="submit" className={market ? "mt-5" : "mt-12"}>Дальше</Primary>
        </form>
      </Scroll>
    </>
  );
}

/* ---------- Оплата, спасибо, буст ---------- */
export function Pay({ price, onBack, onPay }: { price: number; onBack: () => void; onPay: () => void }) {
  return (
    <>
      <Header title="Оплата" left={<Back onClick={onBack} />} />
      <div className="mx-4 mb-[26px] mt-auto rounded-3xl bg-white p-4 shadow-card">
        <div className="mb-4 flex items-center justify-between"><b className="text-[10px]">ИТОГО</b><b className="text-3xl">{rub(price)}</b></div>
        <Primary onClick={onPay}>Оплатить</Primary>
      </div>
    </>
  );
}

export function Thanks({ onBack, onHome }: { onBack: () => void; onHome: () => void }) {
  return (
    <>
      <Header title="" left={<Back onClick={onBack} />} />
      <div className="flex flex-1 flex-col items-center px-16 pt-[100px]">
        <div className="grid size-[150px] place-items-center rounded-full bg-gradient-to-bl from-[#ffc738] via-[#ff78a8] to-[#9fb5ff] shadow-card">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3"><path d="M5 13l5 5L19 6" /></svg>
        </div>
        <h2 className="mb-3 mt-5 whitespace-nowrap text-2xl font-black">СПАСИБО ЗА ОПЛАТУ</h2>
        <Primary onClick={onHome}>На главную</Primary>
      </div>
    </>
  );
}

export function Boost({ onBack, onBuy }: { onBack: () => void; onBuy: () => void }) {
  const tile = "rounded-3xl p-5 text-base font-bold leading-5 shadow-card h-[99px] box-border flex items-end";
  return (
    <>
      <Header title={<span className="flex items-center gap-2">Вай<img src={busth} alt="Буст" className="h-[30px]" /></span>} left={<Back onClick={onBack} />} />
      <Scroll>
        <div className="flex min-h-full flex-col px-4">
          <img src={boost} alt="Выведи свой проект в топ" className="h-[200px] w-[358px] shrink-0 rounded-[23px]" />
          <div className={`${tile} mt-[19px] shrink-0 !items-center bg-ink pr-20 text-white`}>Уникальное оформление проекта</div>
          <div className="mt-[10px] grid shrink-0 grid-cols-2 gap-[10px]">
            <div className={`${tile} bg-white`}>Дополнительный трафик</div>
            <div className={`${tile} bg-white`}>Закреп проекта в лентах</div>
          </div>
          <div className="mb-[30px] mt-auto pt-4">
            <div className="rounded-3xl bg-[#ff78a8] p-4 text-white shadow-card">
              <div className="mb-4 flex items-center justify-between"><b className="text-[10px]">ИТОГО</b><b className="text-3xl">990 ₽</b></div>
              <Primary onClick={onBuy}>Вывести в топ</Primary>
            </div>
          </div>
        </div>
      </Scroll>
    </>
  );
}
