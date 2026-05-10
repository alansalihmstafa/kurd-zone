export interface CategorySeed {
  slug: string;
  name: { en: string; ar: string; ckb: string; kmr: string };
  icon: string; // lucide icon name
  children?: CategorySeed[];
}

export const CATEGORIES: CategorySeed[] = [
  { slug: "electronics", icon: "Laptop",     name: { en: "Electronics", ar: "الإلكترونيات", ckb: "ئەلیکترۆنی", kmr: "Elektronîk" } },
  { slug: "phones",      icon: "Smartphone", name: { en: "Phones",      ar: "الهواتف",     ckb: "مۆبایل",     kmr: "Telefon" } },
  { slug: "gaming",      icon: "Gamepad2",   name: { en: "Gaming",      ar: "الألعاب",     ckb: "گەیمینگ",    kmr: "Lîstik" } },
  { slug: "fashion",     icon: "Shirt",      name: { en: "Fashion",     ar: "الموضة",      ckb: "جلوبەرگ",    kmr: "Cil û Berg" } },
  { slug: "shoes",       icon: "Footprints", name: { en: "Shoes",       ar: "أحذية",       ckb: "پێڵاو",      kmr: "Sol" } },
  { slug: "cars",        icon: "Car",        name: { en: "Cars",        ar: "سيارات",      ckb: "ئۆتۆمبێل",   kmr: "Otomobîl" } },
  { slug: "car-parts",   icon: "Wrench",     name: { en: "Car Parts",   ar: "قطع غيار",    ckb: "پارچەی ئۆتۆمبێل", kmr: "Parçeyên Otomobîl" } },
  { slug: "home",        icon: "Home",       name: { en: "Home",        ar: "المنزل",      ckb: "ماڵ",        kmr: "Mal" } },
  { slug: "furniture",   icon: "Sofa",       name: { en: "Furniture",   ar: "أثاث",        ckb: "کەلوپەلی ماڵ", kmr: "Mobîlya" } },
  { slug: "food",        icon: "UtensilsCrossed", name: { en: "Food",   ar: "طعام",        ckb: "خواردن",     kmr: "Xwarin" } },
  { slug: "beauty",      icon: "Sparkles",   name: { en: "Beauty",      ar: "تجميل",       ckb: "جوانی",      kmr: "Bedewî" } },
  { slug: "health",      icon: "HeartPulse", name: { en: "Health",      ar: "الصحة",       ckb: "تەندروستی",  kmr: "Tendurustî" } },
  { slug: "watches",     icon: "Watch",      name: { en: "Watches",     ar: "ساعات",       ckb: "کاتژمێر",    kmr: "Saet" } },
  { slug: "sports",      icon: "Dumbbell",   name: { en: "Sports",      ar: "رياضة",       ckb: "وەرزش",      kmr: "Werziş" } },
  { slug: "tools",       icon: "Hammer",     name: { en: "Tools",       ar: "أدوات",       ckb: "ئامێر",      kmr: "Amûr" } },
  { slug: "kids",        icon: "Baby",       name: { en: "Kids",        ar: "أطفال",       ckb: "منداڵان",    kmr: "Zarok" } },
  { slug: "books",       icon: "BookOpen",   name: { en: "Books",       ar: "كتب",         ckb: "کتێب",       kmr: "Pirtûk" } },
  { slug: "services",    icon: "Briefcase",  name: { en: "Services",    ar: "خدمات",       ckb: "خزمەتگوزاری", kmr: "Karûbar" } },
  { slug: "real-estate", icon: "Building2",  name: { en: "Real Estate", ar: "عقارات",      ckb: "خانووبەرە",  kmr: "Xanî" } },
  { slug: "jobs",        icon: "BriefcaseBusiness", name: { en: "Jobs", ar: "وظائف",       ckb: "کار",        kmr: "Kar" } },
  { slug: "used-items",  icon: "PackageOpen", name: { en: "Used Items", ar: "مستعمل",      ckb: "بەکارهاتوو", kmr: "Bikarhatî" } },
];
