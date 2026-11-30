// Page behaviour: city switch, booking window, mobile menu, header state, bottom bar, aligner systems, before/after.
// Everything works on top of server-rendered content: without scripts the Lviv contacts and all blocks stay visible.
import { clinics, type CityId, type Clinic } from "../data/clinic";

const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(sel)) as T[];

/* ---- city ---- */
let city: CityId = "lviv";
function setCity(id: CityId) {
  city = id;
  const c: Clinic = clinics[id];
  $$<HTMLAnchorElement>("[data-city-href]").forEach((a) => {
    const key = a.dataset.cityHref as keyof Clinic;
    if (c[key]) a.href = String(c[key]);
  });
  $$("[data-city-text]").forEach((el) => {
    const key = el.dataset.cityText as keyof Clinic;
    if (c[key]) el.textContent = String(c[key]);
  });
  $$("[data-city-aria]").forEach((el) => el.setAttribute("aria-label", `Подзвонити: ${c.city}`));
  $$("[data-city-set]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.citySet === id)));
}
document.addEventListener("click", (e) => {
  const btn = (e.target as Element).closest<HTMLElement>("[data-city-set]");
  if (btn) setCity(btn.dataset.citySet as CityId);
});

/* ---- FutureLink: a tap focuses it, so the note «Розділ у розробці» shows on touch screens too ---- */
document.addEventListener("click", (e) => {
  const fl = (e.target as Element).closest<HTMLElement>(".future-link");
  if (fl) fl.focus();
});

/* ---- booking window ---- */
const dialog = document.querySelector<HTMLDialogElement>("[data-booking]");
let opener: HTMLElement | null = null;
document.addEventListener("click", (e) => {
  const trigger = (e.target as Element).closest<HTMLElement>("[data-book]");
  if (!trigger || !dialog) return;
  opener = trigger;
  closeMenu();
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
  dialog.querySelector<HTMLElement>(".city-switch__btn[aria-pressed='true']")?.focus();
});
dialog?.querySelector("[data-booking-close]")?.addEventListener("click", () => dialog.close());
dialog?.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
dialog?.addEventListener("close", () => { opener?.focus(); opener = null; });

/* ---- mobile menu ---- */
const header = document.querySelector<HTMLElement>("[data-header]");
const menuBtn = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
const menuLabel = document.querySelector<HTMLElement>("[data-menu-label]");
function closeMenu() {
  if (!header?.classList.contains("is-open")) return;
  header.classList.remove("is-open");
  menuBtn?.setAttribute("aria-expanded", "false");
  if (menuLabel) menuLabel.textContent = "Відкрити меню";
}
menuBtn?.addEventListener("click", () => {
  const open = !header?.classList.contains("is-open");
  header?.classList.toggle("is-open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  if (menuLabel) menuLabel.textContent = open ? "Закрити меню" : "Відкрити меню";
});
$$("#site-nav a").forEach((a) => a.addEventListener("click", closeMenu));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeMenu(); menuBtn?.focus(); } }, { capture: false });
window.matchMedia("(min-width: 1200px)").addEventListener("change", closeMenu);

/* ---- header colour and bottom bar: after the first screen ---- */
const hero = document.getElementById("top");
const bar = document.querySelector<HTMLElement>("[data-mobile-bar]");
if (hero && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(([entry]) => {
    const past = !entry.isIntersecting;
    header?.classList.toggle("is-scrolled", past);
    bar?.classList.toggle("is-visible", past);
  }, { rootMargin: `-${header?.offsetHeight ?? 64}px 0px 0px 0px`, threshold: 0 });
  io.observe(hero);
} else {
  bar?.classList.add("is-visible");
}

/* ---- aligner systems on small screens ---- */
const packs = document.querySelector<HTMLElement>("[data-packages]");
$$<HTMLButtonElement>("[data-system-set]").forEach((b) => b.addEventListener("click", () => {
  if (!packs) return;
  packs.dataset.active = b.dataset.systemSet;
  $$("[data-system-set]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
}));

/* ---- before / after ---- */
$$("[data-case]").forEach((root) => {
  const frame = root.querySelector<HTMLElement>(".case__frame");
  $$<HTMLButtonElement>("[data-case-set]", root).forEach((b) => b.addEventListener("click", () => {
    if (frame) frame.dataset.state = b.dataset.caseSet;
    $$("[data-case-set]", root).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  }));
});

setCity(city);
