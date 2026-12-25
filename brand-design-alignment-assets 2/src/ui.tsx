import type { ReactNode } from "react";
import logo from "./assets/logo.webp";
import plus from "./assets/plus.webp";
import coin from "./assets/coin.webp";
import heart from "./assets/i-heart.webp";
import chat from "./assets/i-chat.webp";
import iHome from "./assets/i-home.webp";
import iMark from "./assets/i-mark.webp";
import iBag from "./assets/i-bag.webp";
import iUser from "./assets/i-user.webp";
import { rub, type Project } from "./data";

export type Tab = "home" | "showcase" | "market" | "profile";

export function Circle({ children, onClick, label }: { children: ReactNode; onClick: () => void; label: string }) {
  return (
    <button aria-label={label} onClick={onClick} className="grid size-[50px] shrink-0 place-items-center overflow-hidden rounded-full bg-white shadow-card">
      {children}
    </button>
  );
}

export const LogoButton = ({ onClick }: { onClick: () => void }) => (
  <Circle label="На главную" onClick={onClick}><img src={logo} alt="" className="size-full" /></Circle>
);

export const PlusButton = ({ onClick }: { onClick: () => void }) => (
  <button aria-label="Разместить проект" onClick={onClick} className="size-[50px] shrink-0 rounded-full">
    <img src={plus} alt="" className="size-full" />
  </button>
);

export function Header({ title, left, right }: { title: ReactNode; left: ReactNode; right?: ReactNode }) {
  return (
    <header className="flex h-[104px] shrink-0 items-start justify-between px-[17px] pt-[27px]">
      {left}
      <h1 className="m-0 flex h-[50px] items-center text-2xl font-black uppercase">{title}</h1>
      {right ?? <span className="size-[50px]" />}
    </header>
  );
}

export const Back = ({ onClick }: { onClick: () => void }) => (
  <Circle label="Назад" onClick={onClick}>
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#060606" strokeWidth="2.4"><path d="M15 5l-7 7 7 7" /></svg>
  </Circle>
);

export const Chevron = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M9 4l8 8-8 8" /></svg>
);

export const Coin = ({ className = "" }) => <img src={coin} alt="Буст" className={`h-[30px] w-[31px] ${className}`} />;

export function Bookmark({ saved, onClick }: { saved: boolean; onClick: () => void }) {
  return (
    <button aria-label="В избранное" aria-pressed={saved} onClick={(e) => { e.stopPropagation(); onClick(); }} className="grid size-[30px] place-items-center">
      <svg width="18" height="21" viewBox="0 0 16 19" fill={saved ? "#ffe06a" : "#ececef"}><path d="M1 2a2 2 0 012-2h10a2 2 0 012 2v16.2L8 14l-7 4.200z" /></svg>
    </button>
  );
}

type CardProps = { p: Project; market: boolean; saved: boolean; liked: boolean; onOpen: () => void; onSave: () => void; onLike: () => void; onComments: () => void };

export function Card({ p, market, saved, liked, onOpen, onSave, onLike, onComments }: CardProps) {
  return (
    <article onClick={onOpen} className={`relative h-[273px] w-[360px] shrink-0 cursor-pointer rounded-[20px] ${p.boost ? "grad-border shadow-[0_15px_25px_rgba(255,120,168,0.1)]" : "border-2 border-transparent bg-white shadow-card"}`}>
      {/* координаты из макета, с поправкой на рамку 2px */}
      <span className="absolute left-[11px] top-[11px] grid size-[30px] place-items-center rounded-full bg-soft text-sm font-bold uppercase">{p.author[0]}</span>
      <b className="absolute left-[49px] top-[17px] text-sm uppercase leading-[18px]">@{p.author}</b>
      <span className="absolute right-[7px] top-[11px]">
        {p.boost ? <Coin /> : <Bookmark saved={saved} onClick={onSave} />}
      </span>
      <img src={p.image} alt={p.title} className="absolute left-[10px] top-[52px] h-[130px] w-[335px] rounded-[14px] object-cover" />
      <h3 className="absolute left-[16px] right-3 top-[191px] m-0 truncate text-base font-bold uppercase leading-5">{p.title}</h3>
      <div className="absolute left-[16px] top-[216px] flex gap-[5px]">
        {p.tags.map((t) => <span key={t} className="min-w-[45px] rounded-full bg-soft px-[7px] text-center text-[10px] leading-[15px] text-muted">{t}</span>)}
      </div>
      <div className="absolute left-[15px] top-[236px] flex h-[22px] items-center">
        {market ? (
          <b className={`text-base ${p.boost ? "grad-text" : ""}`}>{rub(p.price ?? 0)}</b>
        ) : (
          <div className="flex gap-3 text-[10px] font-bold">
            <button aria-label="Нравится" aria-pressed={liked} onClick={(e) => { e.stopPropagation(); onLike(); }} className="flex items-center gap-[3px]">
              <img src={heart} alt="" className={`size-[15px] ${liked ? "scale-125" : ""}`} />{p.likes + (liked ? 1 : 0)}
            </button>
            <button aria-label="Комментарии" onClick={(e) => { e.stopPropagation(); onComments(); }} className="flex items-center gap-[3px]">
              <img src={chat} alt="" className="size-[15px]" />{p.comments}
            </button>
          </div>
        )}
      </div>
      <button onClick={(e) => { e.stopPropagation(); onOpen(); }} className={`absolute left-[261px] top-[233px] h-[25px] w-[80px] rounded-full text-[10px] font-bold uppercase ${p.boost ? "bg-ink" : "bg-soft"}`}>
        <span className={p.boost ? "grad-text" : ""}>Открыть</span>
      </button>
    </article>
  );
}

export function Nav({ tab, onTab }: { tab: Tab; onTab: (t: Tab) => void }) {
  const items: [Tab, string, string, boolean][] = [
    // id, иконка, подпись, исходная иконка тёмная
    ["home", iHome, "Главная", false], ["showcase", iMark, "Витрина", false], ["market", iBag, "Маркетплейс", true], ["profile", iUser, "Профиль", false],
  ];
  return (
    <>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-page via-page/80 to-transparent" />
      <nav className="absolute inset-x-6 bottom-[18px] flex h-[60px] items-center justify-between rounded-full bg-ink px-[6px]">
        {items.map(([id, icon, label, dark]) => {
          const active = tab === id;
          const filter = active ? (dark ? "none" : "brightness(0)") : dark ? "brightness(0) invert(1)" : "none";
          return (
            <button key={id} aria-label={label} aria-current={active} onClick={() => onTab(id)} className={`grid h-12 w-[79px] place-items-center rounded-full ${active ? "bg-white" : ""}`}>
              <img src={icon} alt="" className="size-[21px]" style={{ filter }} />
            </button>
          );
        })}
      </nav>
    </>
  );
}

export function Chips({ items, value, onChange }: { items: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-[6px]">
      {items.map((i) => (
        <button type="button" key={i} aria-pressed={value === i} onClick={() => onChange(i)} className={`h-7 rounded-full px-3 text-[10px] font-bold ${value === i ? "bg-ink text-white" : "bg-white"}`}>
          {i}
        </button>
      ))}
    </div>
  );
}

export const Primary = ({ children, onClick, type = "button", className = "" }: { children: ReactNode; onClick?: () => void; type?: "button" | "submit"; className?: string }) => (
  <button type={type} onClick={onClick} className={`h-12 w-full shrink-0 rounded-full bg-ink text-sm font-bold uppercase text-white ${className}`}>{children}</button>
);
