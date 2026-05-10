// Kurdistan provinces & cities. Names provided in en/ar/ckb (Sorani)/kmr (Kurmanji).
// Coordinates approximate (lat, lng) for shipping ETA & map UI.

export interface KurdCity {
  slug: string;
  province: "ERBIL" | "SULAYMANIYAH" | "DUHOK" | "HALABJA" | "KIRKUK";
  name: { en: string; ar: string; ckb: string; kmr: string };
  lat: number;
  lng: number;
}

export const PROVINCES = [
  { slug: "erbil",         name: { en: "Erbil",         ar: "أربيل",      ckb: "هەولێر",      kmr: "Hewlêr" } },
  { slug: "sulaymaniyah",  name: { en: "Sulaymaniyah",  ar: "السليمانية", ckb: "سلێمانی",      kmr: "Silêmanî" } },
  { slug: "duhok",         name: { en: "Duhok",         ar: "دهوك",       ckb: "دهۆک",         kmr: "Dihok" } },
  { slug: "halabja",       name: { en: "Halabja",       ar: "حلبجة",      ckb: "هەڵەبجە",      kmr: "Helebce" } },
  { slug: "kirkuk",        name: { en: "Kirkuk",        ar: "كركوك",      ckb: "کەرکووک",      kmr: "Kerkûk" } },
] as const;

export const KURDISTAN_CITIES: KurdCity[] = [
  { slug: "erbil",        province: "ERBIL",        name: { en: "Erbil (Hawler)", ar: "أربيل",   ckb: "هەولێر",   kmr: "Hewlêr" },   lat: 36.1911, lng: 44.0094 },
  { slug: "shaqlawa",     province: "ERBIL",        name: { en: "Shaqlawa",       ar: "شقلاوة",  ckb: "شەقڵاوە",  kmr: "Şeqlawe" },  lat: 36.4036, lng: 44.3236 },
  { slug: "soran",        province: "ERBIL",        name: { en: "Soran",          ar: "سوران",   ckb: "سۆران",    kmr: "Soran" },    lat: 36.6533, lng: 44.5444 },
  { slug: "koya",         province: "ERBIL",        name: { en: "Koya",           ar: "كويسنجق", ckb: "کۆیە",     kmr: "Koye" },     lat: 36.0828, lng: 44.6286 },
  { slug: "akre",         province: "DUHOK",        name: { en: "Akre",           ar: "عقرة",    ckb: "ئاکرێ",    kmr: "Akrê" },     lat: 36.7400, lng: 43.8919 },
  { slug: "harir",        province: "ERBIL",        name: { en: "Harir",          ar: "هرير",    ckb: "هەریر",    kmr: "Herîr" },    lat: 36.5722, lng: 44.3611 },
  { slug: "sulaymaniyah", province: "SULAYMANIYAH", name: { en: "Sulaymaniyah",   ar: "السليمانية", ckb: "سلێمانی", kmr: "Silêmanî" }, lat: 35.5556, lng: 45.4351 },
  { slug: "ranya",        province: "SULAYMANIYAH", name: { en: "Ranya",          ar: "رانية",   ckb: "ڕانیە",    kmr: "Ranya" },    lat: 36.2519, lng: 44.8806 },
  { slug: "chamchamal",   province: "SULAYMANIYAH", name: { en: "Chamchamal",     ar: "جمجمال",  ckb: "چەمچەماڵ", kmr: "Çemçemal" }, lat: 35.5306, lng: 44.8364 },
  { slug: "kalar",        province: "SULAYMANIYAH", name: { en: "Kalar",          ar: "كلار",    ckb: "کەلار",    kmr: "Kelar" },    lat: 34.6306, lng: 45.3197 },
  { slug: "penjwen",      province: "SULAYMANIYAH", name: { en: "Penjwen",        ar: "بنجوين",  ckb: "پێنجوێن",  kmr: "Pêncwîn" },  lat: 35.6231, lng: 45.9514 },
  { slug: "darbandikhan", province: "SULAYMANIYAH", name: { en: "Darbandikhan",   ar: "دربنديخان", ckb: "دەربەندیخان", kmr: "Derbendîxan" }, lat: 35.1133, lng: 45.7028 },
  { slug: "dukan",        province: "SULAYMANIYAH", name: { en: "Dukan",          ar: "دوكان",   ckb: "دوکان",    kmr: "Dûkan" },    lat: 35.9522, lng: 44.9558 },
  { slug: "duhok",        province: "DUHOK",        name: { en: "Duhok",          ar: "دهوك",    ckb: "دهۆک",     kmr: "Dihok" },    lat: 36.8669, lng: 42.9883 },
  { slug: "zakho",        province: "DUHOK",        name: { en: "Zakho",          ar: "زاخو",    ckb: "زاخۆ",     kmr: "Zaxo" },     lat: 37.1431, lng: 42.6817 },
  { slug: "amedi",        province: "DUHOK",        name: { en: "Amedi",          ar: "العمادية", ckb: "ئامێدی",  kmr: "Amêdî" },    lat: 37.0922, lng: 43.4869 },
  { slug: "semel",        province: "DUHOK",        name: { en: "Semel",          ar: "سميل",    ckb: "سێمێل",    kmr: "Sêmêl" },    lat: 36.8500, lng: 42.8500 },
  { slug: "halabja",      province: "HALABJA",      name: { en: "Halabja",        ar: "حلبجة",   ckb: "هەڵەبجە",  kmr: "Helebce" },  lat: 35.1828, lng: 45.9858 },
  { slug: "kirkuk",       province: "KIRKUK",       name: { en: "Kirkuk",         ar: "كركوك",   ckb: "کەرکووک",  kmr: "Kerkûk" },   lat: 35.4681, lng: 44.3922 },
];
