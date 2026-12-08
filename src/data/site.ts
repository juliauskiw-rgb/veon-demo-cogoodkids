// All facts come from veon/client.json (ids in comments). Nothing here is invented: no prices, reviews or counts.
export const brand = "Co.Good.Kids";

export const phone = {
  display: "+38 098 4 355 355", // company.contacts.phones[0]
  href: "tel:+380984355355",
};

export const email = {
  display: "co.good.agency@gmail.com", // company.contacts.emails[0]
  href: "mailto:co.good.agency@gmail.com",
};

export const hours = "Пн–Пт 08:30–18:30"; // company.products_services[0]
export const hoursLong = "з понеділка по п’ятницю, 08:30–18:30";

export const FUTURE = "Розділ у розробці";

export interface Location {
  id: string;
  name: string;
  character: string;
  address: string;
  map: string;
}

// company.contacts.addresses, company.geography (W-F009)
export const locations: Location[] = [
  {
    id: "holosko",
    name: "Голоско",
    character: "Міська локація у Львові",
    address: "м. Львів, вул. Малоголосківська, 16",
    map: "https://maps.app.goo.gl/PJGUQdXLjzrDDexE9",
  },
  {
    id: "briukhovychi",
    name: "Брюховичі",
    character: "Паркова зона Брюховичів",
    address: "смт Брюховичі, вул. Курортний проїзд, 1",
    map: "https://maps.app.goo.gl/GRVWXka1ATWjckbX9",
  },
];

export interface Program {
  age: string[];
  title: string;
  text: string;
}

// company.products_services[0..5]
export const programs: Program[] = [
  {
    age: ["1,5+"],
    title: "Ранній розвиток",
    text: "Заняття разом із батьками в міні-групах по 3–5 дітей, 2–3 рази на тиждень.",
  },
  {
    age: ["2+"],
    title: "Дитячий садок",
    text: "Повний або неповний день, малі групи, харчування 4 рази на день і щоденні прогулянки.",
  },
  {
    age: ["4+", "5+"],
    title: "Підготовка до школи",
    text: "Два роки або рік до школи. До 12 дітей у групі: читання, лічба, логіка, підготовка руки до письма.",
  },
  {
    age: [],
    title: "Гуртки",
    text: "Англійська, LEGO-конструювання, арт-студія, гімнастика, міні-футбол, дослідницька лабораторія.",
  },
];

// company.products_services[0], W-F003, W-F004, W-F009
export const dayFacts: string[] = [
  "Збалансоване харчування 4 рази на день",
  "Щоденні прогулянки",
  "Малі групи",
  "Свята з фотозвітами",
  "Щоденний зворотний зв’язок батькам",
  "Повний і неповний день",
];

export interface Faq { q: string; a: string; }

// Answers only from client.json: W-F005, products_services[0], products_services[2], W-F003, W-F004, W-I006
export const faq: Faq[] = [
  {
    q: "З якого віку ви приймаєте дітей?",
    a: "У садок приймаємо дітей від 2 років після короткої адаптаційної зустрічі з педагогом. Заняття раннього розвитку разом із батьками є від 1,5 року.",
  },
  {
    q: "Які години роботи?",
    a: "Садок працює з понеділка по п’ятницю з 08:30 до 18:30. Можна обрати повний або неповний день.",
  },
  {
    q: "Чи є в садку укриття?",
    a: "Так. У садку є надійне укриття, а гуляють діти на закритих сучасних майданчиках.",
  },
  {
    q: "Як харчуються діти?",
    a: "Діти отримують збалансоване харчування 4 рази на день.",
  },
  {
    q: "Скільки коштує садок?",
    a: "Вартість і розклад ми повідомляємо телефоном. Зателефонуйте, і ми відповімо на всі запитання.",
  },
];

// socials[] (all confirmed)
export const socials = [
  { name: "Instagram", url: "https://www.instagram.com/co.good.kids" },
  { name: "Facebook", url: "https://facebook.com/co.good.kids" },
  { name: "TikTok", url: "https://www.tiktok.com/@co.good.kids" },
  { name: "YouTube", url: "https://www.youtube.com/channel/UCyPqrI3DMwfNTyccr-a7gsA" },
];

export const nav = [
  { href: "#locations", label: "Локації" },
  { href: "#programs", label: "Програми" },
  { href: "#day", label: "День у садку" },
  { href: "#gallery", label: "Фото" },
  { href: "#faq", label: "Питання" },
  { href: "#contacts", label: "Контакти" },
];
