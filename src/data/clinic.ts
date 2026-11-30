// All facts below come from veon/client.json (company.contacts, products_services, facts C-006, C-008, C-009)
// and the client's own pages it cites (/prices/, /reviews/, home). Nothing is invented.

export type CityId = "lviv" | "kyiv";

export interface Clinic {
  id: CityId;
  city: string;
  cityLoc: string; // «у Львові»
  address: string;
  phone: string;
  tel: string;
  telegram: string;
  viber: string;
  whatsapp: string;
  map: string;
}

export const clinics: Record<CityId, Clinic> = {
  lviv: {
    id: "lviv",
    city: "Львів",
    cityLoc: "у Львові",
    address: "вул. Пекарська, 55",
    phone: "+38 (068) 551 54 22",
    tel: "tel:+380685515422",
    telegram: "https://t.me/villalouisaLviv",
    viber: "viber://chat?number=%2B380685515422",
    whatsapp: "https://wa.me/380685515422",
    map: "https://www.google.com/maps/search/?api=1&query=%D0%9B%D1%8C%D0%B2%D1%96%D0%B2%2C%20%D0%B2%D1%83%D0%BB.%20%D0%9F%D0%B5%D0%BA%D0%B0%D1%80%D1%81%D1%8C%D0%BA%D0%B0%2C%2055",
  },
  kyiv: {
    id: "kyiv",
    city: "Київ",
    cityLoc: "у Києві",
    address: "вул. Володимирська, 10",
    phone: "+38 (093) 365 25 45",
    tel: "tel:+380933652545",
    telegram: "https://t.me/Villa_Louisa",
    viber: "viber://chat?number=%2B380933652545",
    whatsapp: "https://wa.me/380933652545",
    map: "https://www.google.com/maps/search/?api=1&query=%D0%9A%D0%B8%D1%97%D0%B2%2C%20%D0%B2%D1%83%D0%BB.%20%D0%92%D0%BE%D0%BB%D0%BE%D0%B4%D0%B8%D0%BC%D0%B8%D1%80%D1%81%D1%8C%D0%BA%D0%B0%2C%2010",
  },
};

export const cityOrder: CityId[] = ["lviv", "kyiv"];

export const hours = [
  { days: "Пн–Пт", time: "9:00–20:00" },
  { days: "Сб", time: "10:00–16:00" },
  { days: "Нд", time: "вихідний" },
];

export const email = "info.villalouisa@gmail.com";
export const legalName = "ТОВ «Стоматологічна клініка «Вілла Луїза»», ЄДРПОУ 37879751";

// Five steps — wording from the client's home page («5 кроків до результату»), shortened to the first sentence.
export const steps = [
  {
    n: "01",
    short: "Консультація",
    title: "Знайомство та первинна консультація",
    text: "Починаємо з розмови про ваш запит, побажання та те, що вас турбує. Лікар проводить первинний огляд і допомагає зрозуміти, з чого варто почати.",
    price: "1 500 грн, у головного ортодонта — 2 500 грн",
  },
  {
    n: "02",
    short: "Діагностика",
    title: "Комплексна діагностика",
    text: "Цифрова діагностика: фотоаналіз, 3D-сканування, КТ та функціональне обстеження.",
    price: "ортодонтична діагностика — 9 481–14 471 грн",
  },
  {
    n: "03",
    short: "План",
    title: "Персональний план лікування",
    text: "Етапи лікування, варіанти рішень, орієнтовні терміни та бюджет — щоб ви чітко розуміли весь шлях.",
    price: "сума в плані після діагностики остаточна",
  },
  {
    n: "04",
    short: "Лікування",
    title: "Лікування та постійний супровід",
    text: "Погоджений план реалізовується поетапно, з контролем результату на кожному етапі.",
    price: "пакети елайнерів — від 97 305 грн",
  },
  {
    n: "05",
    short: "Результат",
    title: "Фіналізація результату та подальша турбота",
    text: "Фіксуємо результат, даємо рекомендації щодо догляду та формуємо план профілактики.",
    price: "",
  },
];

// Aligner packages — /prices/ (грн, тривалість і склад дослівно).
export type SystemId = "aesthetic" | "ordoline" | "invisalign";
export const packages: {
  system: SystemId;
  name: string;
  years: number;
  term: string;
  price: string;
  includes: string[];
}[] = [
  {
    system: "aesthetic",
    name: "Aesthetic",
    years: 1,
    term: "до 1 року",
    price: "97 305",
    includes: [
      "до 20 пар елайнерів",
      "2 безкоштовні корекції лікування",
      "набір елайнерів на верхню та нижню щелепи на весь період лікування",
      "усі контрольні огляди",
    ],
  },
  {
    system: "ordoline",
    name: "Standard Ordoline",
    years: 2,
    term: "до 2 років",
    price: "144 710",
    includes: [
      "необмежена кількість етапів (пар елайнерів)",
      "необмежена кількість безкоштовних корекцій лікування",
      "набір елайнерів на верхню та нижню щелепи на весь період лікування",
      "усі контрольні огляди",
    ],
  },
  {
    system: "ordoline",
    name: "Maximum Ordoline",
    years: 4,
    term: "до 4 років",
    price: "194 610",
    includes: [
      "необмежена кількість етапів (пар елайнерів)",
      "необмежена кількість безкоштовних корекцій лікування",
      "набір елайнерів на верхню та нижню щелепи на весь період лікування",
      "усі контрольні огляди",
    ],
  },
  {
    system: "invisalign",
    name: "Standard Invisalign",
    years: 2,
    term: "до 2 років",
    price: "229 540",
    includes: [
      "необмежена кількість етапів (пар елайнерів)",
      "необмежена кількість безкоштовних корекцій лікування",
      "набір елайнерів на верхню та нижню щелепи на весь період лікування",
      "усі контрольні огляди",
    ],
  },
  {
    system: "invisalign",
    name: "Maximum Invisalign",
    years: 5,
    term: "до 5 років",
    price: "274 450",
    includes: [
      "необмежена кількість етапів (пар елайнерів)",
      "необмежена кількість безкоштовних корекцій лікування",
      "набір елайнерів на верхню та нижню щелепи на весь період лікування",
      "усі контрольні огляди",
    ],
  },
];

export const systems: { id: SystemId; label: string }[] = [
  { id: "aesthetic", label: "Aesthetic" },
  { id: "ordoline", label: "Ordoline" },
  { id: "invisalign", label: "Invisalign" },
];

// Price factors — /prices/ «Від чого залежить вартість лікування?»
export const factors = [
  {
    title: "Складність клінічного випадку",
    text: "Ступінь скупченості зубів, тип прикусу, стан ясен та супутні проблеми.",
  },
  {
    title: "Тривалість лікування",
    text: "Орієнтовні терміни лікар визначає після 3D-діагностики та фіксує їх у плані лікування.",
  },
  {
    title: "Обрана система (бренд)",
    text: "Системи різних виробників відрізняються технологіями, матеріалами та можливостями.",
  },
];

// Doctors — C-008 (/doctors/). Photos from the client's site.
export const doctors = [
  {
    name: "Колесняк Анастасія",
    role: "ортодонтка",
    city: "Львів",
    exp: "5+ років досвіду",
    img: "dr-kolesniak",
    w: 744,
    h: 994,
    note: "",
  },
  {
    name: "Гергель Ірина",
    role: "керівниця ортодонтичного напрямку",
    city: "Київ",
    exp: "13 років досвіду",
    img: "dr-gergel",
    w: 611,
    h: 916,
    note: "консультація головного ортодонта — 2 500 грн",
  },
  {
    name: "Тетяна Вікович-Вдовенко",
    role: "пародонтолог",
    city: "Львів і Київ",
    exp: "13 років досвіду",
    img: "dr-vikovych",
    w: 732,
    h: 990,
    note: "",
  },
  {
    name: "Ватрич Наталія",
    role: "ортодонт, дитячий ортодонт",
    city: "Львів",
    exp: "11 років досвіду",
    img: "dr-vatrych",
    w: 744,
    h: 998,
    note: "",
  },
  {
    name: "Король Тарас",
    role: "гнатолог, ортопед",
    city: "Київ",
    exp: "11 років досвіду",
    img: "dr-korol",
    w: 754,
    h: 752,
    note: "",
  },
];

// Other directions grouped by reason to come — prices from products_services.
export const directions = [
  {
    reason: "Дитині або підлітку",
    service: "Брекет-системи та дитяча ортодонтія",
    price: "брекет-система на 1 щелепу — від 25 000 грн",
  },
  {
    reason: "Біль у щелепі, бруксизм",
    service: "Гнатологія",
    price: "консультація гнатолога — 1 900 грн, діагностика Modjaw — 12 000 грн",
  },
  {
    reason: "Замість втраченого зуба",
    service: "Імплантація Straumann, Neodent і хірургія",
    price: "імплантація Neodent — 24 451 грн",
  },
  {
    reason: "Форма і колір зубів",
    service: "Вініри та коронки",
    price: "вініри 18 000–23 500 грн, цирконієва коронка 17 465 грн",
  },
  {
    reason: "Здоров'я ясен",
    service: "Пародонтологія",
    price: "лікар Тетяна Вікович-Вдовенко, Львів і Київ",
  },
  {
    reason: "Чистка і відбілювання",
    service: "Гігієна та відбілювання Fläsh",
    price: "професійна гігієна від 3 200 грн, відбілювання Fläsh — 10 900 грн",
  },
];

// Reviews — verbatim from the client's /reviews/ page.
export const reviews = [
  {
    name: "Соломія Карпин",
    city: "Львів",
    text: "Дуже класний звʼязок з дівчатами адміністраторами, з моїм лікуючим лікарем. 24/7 вони підтримували мене. Моя мета була вирівняти мої фронтальні зуби, і ми протягом 6 місяців досягли такого шикарного результату.",
  },
  {
    name: "Ліза Мосненко",
    city: "Львів",
    text: "Прекрасна клініка, дуже задоволена результатом вирівнювання зубів елайнерами. Завжди привітливі адміністратори, компетентні та професійні лікарі, дуже гарний інтер’єр клініки. Результату досягнули у заявлений термін, було можливо проводити лікування не знаходячись в Україні постійно. Дуже дякую!",
  },
  {
    name: "Максим Крук",
    city: "Київ",
    text: "Чудові фахівці, сучасне обладнання, гарна якість роботи, прекрасна комунікація, зручна локація. Рекомендую!",
  },
];
