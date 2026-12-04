"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type Lang = "ar" | "en" | "fr";
type Category = "pdf" | "images" | "other";
type Filter = "all" | Category;

/* ---------------------------------------------------------------
   TOOLS: one single list. To add a new tool:
   1) add it here (id, icon, href, category)
   2) add its name + description in each language below (tools: {...})
---------------------------------------------------------------- */
const TOOLS: { id: string; icon: string; href: string; cat: Category }[] = [
  // PDF
  { id: "merge", icon: "merge", href: "/merge-pdf", cat: "pdf" },
  { id: "split", icon: "split", href: "/split-pdf", cat: "pdf" },
  { id: "rotate", icon: "rotate", href: "/rotate-pdf", cat: "pdf" },
  { id: "pdf-compress", icon: "compress", href: "/pdf-compress", cat: "pdf" },
  { id: "images-pdf", icon: "image", href: "/images-to-pdf", cat: "pdf" },
  { id: "word", icon: "word", href: "/word-to-pdf", cat: "pdf" },
  // Images
  { id: "compress-images", icon: "compress", href: "/compress-images", cat: "images" },
  { id: "convert", icon: "convert", href: "/convert-images", cat: "images" },
  { id: "resize", icon: "resize", href: "/resize-images", cat: "images" },
  { id: "background", icon: "background", href: "/remove-background", cat: "images" },
  { id: "ocr", icon: "ocr", href: "/ocr", cat: "images" },
  // Other
  { id: "qr", icon: "qr", href: "/qr-generator", cat: "other" },
];

const CATEGORIES: Category[] = ["pdf", "images", "other"];
const CATEGORY_ICON: Record<Category, string> = { pdf: "pdf", images: "image", other: "qr" };
const CATEGORY_STYLE: Record<Category, { box: string; tag: string }> = {
  pdf: { box: "bg-rose-50 text-rose-600", tag: "text-rose-600" },
  images: { box: "bg-indigo-50 text-indigo-600", tag: "text-indigo-600" },
  other: { box: "bg-emerald-50 text-emerald-600", tag: "text-emerald-600" },
};

const translations = {
  ar: {
    dir: "rtl",
    navTools: "الأدوات",
    navAbout: "لماذا Sahla؟",
    navContact: "تواصل معنا",
    badge: "أدواتك الرقمية في مكان واحد",
    hero1: "أنجز أعمالك.",
    hero2: "بكل سهولة.",
    description:
      "كل الأدوات التي تحتاجها للتعامل مع ملفات PDF والصور. سريعة، بسيطة، ومجانية. بدون تعقيد أو برامج إضافية.",
    search: "ابحث عن الأداة التي تحتاجها...",
    explore: "اكتشف الأدوات",
    privacy: "خصوصيتك أولويتنا",
    local: "معالجة مباشرة في متصفحك",
    free: "مجاني للاستخدام",
    toolsTitle: "كل ما تحتاجه،",
    toolsAccent: "في مكان واحد.",
    toolsDescription: "اختر الأداة المناسبة لك وأنجز مهمتك في ثوانٍ.",
    all: "كل الأدوات",
    catName: { pdf: "أدوات PDF", images: "أدوات الصور", other: "أدوات أخرى" },
    catSub: {
      pdf: "دمج، تقسيم، ضغط وتحويل ملفات PDF",
      images: "ضغط، تحويل، تغيير حجم وإزالة الخلفية",
      other: "أدوات مفيدة إضافية",
    },
    toolWord: "أدوات",
    noResults: "لم نجد أي أداة بهذا الاسم.",
    noResultsSub: "جرب البحث بكلمات أخرى.",
    whyTitle: "لماذا تختار",
    whyAccent: "Sahla؟",
    whyDescription: "نؤمن أن الأدوات الجيدة يجب أن تكون بسيطة ومتاحة للجميع.",
    reason1: "سهل الاستخدام",
    reason1Sub: "واجهة بسيطة وواضحة، بدون خطوات معقدة.",
    reason2: "خصوصية أفضل",
    reason2Sub: "نعمل على معالجة ملفاتك مباشرة في المتصفح.",
    reason3: "مجاني",
    reason3Sub: "كل الأدوات متاحة دون اشتراك.",
    reason4: "في كل مكان",
    reason4Sub: "استخدم أدواتنا من الهاتف أو الكمبيوتر.",
    ctaTitle: "جاهز لتسهيل أعمالك؟",
    ctaDescription: "اكتشف الأدوات وابدأ بإنجاز مهامك بسهولة.",
    ctaButton: "استكشف الأدوات",
    footerText: "كل الحقوق محفوظة.",
    footerTag: "البساطة تبدأ من هنا.",
    tools: {
      merge: { name: "دمج PDF", desc: "اجمع عدة ملفات PDF في ملف واحد بسهولة." },
      split: { name: "تقسيم PDF", desc: "استخرج الصفحات التي تحتاجها من ملف PDF." },
      rotate: { name: "تدوير صفحات PDF", desc: "دوّر الصفحات ورتّب ملفك بالشكل المناسب." },
      "pdf-compress": { name: "ضغط PDF", desc: "قلّل حجم ملفات PDF لتسهيل مشاركتها." },
      "images-pdf": { name: "صور إلى PDF", desc: "حوّل صورك إلى ملف PDF مرتب." },
      word: { name: "Word إلى PDF", desc: "حوّل مستندات Word إلى ملفات PDF." },
      "compress-images": { name: "ضغط الصور", desc: "قلّل حجم الصور مع الحفاظ على جودتها." },
      convert: { name: "تحويل صيغ الصور", desc: "حوّل بين JPG وPNG وWebP بسهولة." },
      resize: { name: "تغيير حجم الصور", desc: "تحكّم في أبعاد صورك بدقة." },
      background: { name: "إزالة الخلفية", desc: "أزل خلفية الصورة واحصل على نتيجة شفافة." },
      ocr: { name: "استخراج النصوص OCR", desc: "استخرج النصوص من الصور والمستندات." },
      qr: { name: "مولّد QR", desc: "أنشئ رمز QR لرابط أو نص بسهولة." },
    } as Record<string, { name: string; desc: string }>,
  },
  en: {
    dir: "ltr",
    navTools: "Tools",
    navAbout: "Why Sahla?",
    navContact: "Contact",
    badge: "Your digital tools, all in one place",
    hero1: "Get things done.",
    hero2: "The easy way.",
    description:
      "Everything you need to work with PDF files and images. Fast, simple and free. No complicated software required.",
    search: "Search for a tool...",
    explore: "Explore tools",
    privacy: "Your privacy matters",
    local: "Processed in your browser",
    free: "Free to use",
    toolsTitle: "Everything you need,",
    toolsAccent: "in one place.",
    toolsDescription: "Choose your tool and get things done in seconds.",
    all: "All tools",
    catName: { pdf: "PDF tools", images: "Image tools", other: "Other tools" },
    catSub: {
      pdf: "Merge, split, compress and convert PDF files",
      images: "Compress, convert, resize and remove backgrounds",
      other: "More handy tools",
    },
    toolWord: "tools",
    noResults: "No tools found.",
    noResultsSub: "Try searching for something else.",
    whyTitle: "Why choose",
    whyAccent: "Sahla?",
    whyDescription: "Great tools should be simple and accessible to everyone.",
    reason1: "Easy to use",
    reason1Sub: "A clean interface without complicated steps.",
    reason2: "Privacy first",
    reason2Sub: "We aim to process your files directly in your browser.",
    reason3: "Free",
    reason3Sub: "Every tool is available without a subscription.",
    reason4: "Everywhere",
    reason4Sub: "Use our tools on your phone or computer.",
    ctaTitle: "Ready to make things easier?",
    ctaDescription: "Discover our tools and get things done with ease.",
    ctaButton: "Explore tools",
    footerText: "All rights reserved.",
    footerTag: "Simplicity starts here.",
    tools: {
      merge: { name: "Merge PDF", desc: "Combine multiple PDF files into one." },
      split: { name: "Split PDF", desc: "Extract the pages you need." },
      rotate: { name: "Rotate PDF", desc: "Rotate and organize PDF pages." },
      "pdf-compress": { name: "Compress PDF", desc: "Reduce PDF size for easier sharing." },
      "images-pdf": { name: "Images to PDF", desc: "Turn your images into a PDF file." },
      word: { name: "Word to PDF", desc: "Convert Word documents into PDF files." },
      "compress-images": { name: "Compress Images", desc: "Reduce image size while preserving quality." },
      convert: { name: "Convert Images", desc: "Convert between JPG, PNG and WebP." },
      resize: { name: "Resize Images", desc: "Adjust your image dimensions." },
      background: { name: "Remove Background", desc: "Remove image backgrounds." },
      ocr: { name: "OCR Text Extraction", desc: "Extract text from images and documents." },
      qr: { name: "QR Generator", desc: "Create a QR code for a link or text." },
    } as Record<string, { name: string; desc: string }>,
  },
  fr: {
    dir: "ltr",
    navTools: "Outils",
    navAbout: "Pourquoi Sahla ?",
    navContact: "Contact",
    badge: "Vos outils numériques au même endroit",
    hero1: "Travaillez mieux.",
    hero2: "En toute simplicité.",
    description:
      "Tous les outils nécessaires pour vos fichiers PDF et images. Rapides, simples et gratuits.",
    search: "Rechercher un outil...",
    explore: "Découvrir les outils",
    privacy: "Votre vie privée compte",
    local: "Traitement dans le navigateur",
    free: "Gratuit",
    toolsTitle: "Tout ce dont vous avez besoin,",
    toolsAccent: "au même endroit.",
    toolsDescription: "Choisissez votre outil et gagnez du temps.",
    all: "Tous les outils",
    catName: { pdf: "Outils PDF", images: "Outils images", other: "Autres outils" },
    catSub: {
      pdf: "Fusionner, diviser, compresser et convertir vos PDF",
      images: "Compresser, convertir, redimensionner et supprimer le fond",
      other: "D'autres outils pratiques",
    },
    toolWord: "outils",
    noResults: "Aucun outil trouvé.",
    noResultsSub: "Essayez une autre recherche.",
    whyTitle: "Pourquoi choisir",
    whyAccent: "Sahla ?",
    whyDescription: "Les bons outils doivent être simples et accessibles à tous.",
    reason1: "Simple à utiliser",
    reason1Sub: "Une interface claire et sans complexité.",
    reason2: "Confidentialité",
    reason2Sub: "Nous privilégions le traitement dans votre navigateur.",
    reason3: "Gratuit",
    reason3Sub: "Tous les outils sont accessibles sans abonnement.",
    reason4: "Partout",
    reason4Sub: "Sur téléphone ou ordinateur.",
    ctaTitle: "Prêt à simplifier vos tâches ?",
    ctaDescription: "Découvrez nos outils et travaillez plus facilement.",
    ctaButton: "Découvrir les outils",
    footerText: "Tous droits réservés.",
    footerTag: "La simplicité commence ici.",
    tools: {
      merge: { name: "Fusionner PDF", desc: "Réunissez plusieurs fichiers PDF." },
      split: { name: "Diviser PDF", desc: "Extrayez les pages souhaitées." },
      rotate: { name: "Pivoter PDF", desc: "Pivotez et organisez vos pages PDF." },
      "pdf-compress": { name: "Compresser PDF", desc: "Réduisez la taille de vos fichiers PDF." },
      "images-pdf": { name: "Images en PDF", desc: "Transformez vos images en PDF." },
      word: { name: "Word vers PDF", desc: "Convertissez vos documents Word en fichiers PDF." },
      "compress-images": { name: "Compresser images", desc: "Réduisez la taille de vos images." },
      convert: { name: "Convertir images", desc: "Convertissez JPG, PNG et WebP." },
      resize: { name: "Redimensionner", desc: "Modifiez les dimensions des images." },
      background: { name: "Supprimer le fond", desc: "Supprimez l'arrière-plan des images." },
      ocr: { name: "Extraction OCR", desc: "Extrayez le texte des images." },
      qr: { name: "Générateur QR", desc: "Créez un code QR pour un lien ou texte." },
    } as Record<string, { name: string; desc: string }>,
  },
};

const iconPaths: Record<string, string[]> = {
  merge: ["M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3", "M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3", "M12 8v8", "M8 12h8"],
  split: ["M12 3v18", "M12 12 5 5", "M12 12l7-7", "M5 5h4", "M5 5v4", "M19 5h-4", "M19 5v4"],
  image: ["M4 4h16v16H4z", "M8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z", "m20 15-5-5L5 20"],
  compress: ["M8 3H5a2 2 0 0 0-2 2v3", "M16 3h3a2 2 0 0 1 2 2v3", "M3 16v3a2 2 0 0 0 2 2h3", "M21 16v3a2 2 0 0 1-2 2h-3", "M8 8l-5-5", "m8 8-5 0", "M8 8V3", "m16 16 5 5", "m16 16 0 5", "m16 16 5 0"],
  convert: ["M20 7h-7", "m17 4 3 3-3 3", "M4 17h7", "m7 14-3 3 3 3", "M4 7h2", "M18 17h2"],
  background: ["M3 3h18v18H3z", "M8 3v18", "M3 8h5", "M3 14h5", "M15 8h.01", "M18 12h.01", "M15 16h.01"],
  rotate: ["M20 7v5h-5", "M20 12a8 8 0 1 1-2.3-5.7L20 12", "M12 8v4l3 2"],
  qr: ["M3 3h7v7H3z", "M14 3h7v7h-7z", "M3 14h7v7H3z", "M14 14h3v3h-3z", "M20 14v2", "M17 20h4", "M20 18v3"],
  resize: ["M15 3h6v6", "M21 3l-7 7", "M9 21H3v-6", "M3 21l7-7", "M8 8h8v8H8z"],
  word: ["M4 3h12l4 4v14H4z", "M16 3v5h5", "M8 12l2 6 2-4 2 4 2-6"],
  ocr: ["M4 7V4h3", "M20 7V4h-3", "M4 17v3h3", "M20 17v3h-3", "M7 12h10", "M9 9h6", "M9 15h6"],
  pdf: ["M6 3h9l5 5v13H6z", "M15 3v5h5", "M9 14h6", "M9 17h4"],
  search: ["M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z", "m21 21-4.3-4.3"],
  arrow: ["M5 12h14", "m12 5 7 7-7 7"],
  shield: ["M12 3 4 6v6c0 4.5 3.2 8.2 8 9 4.8-.8 8-4.5 8-9V6z", "m9 12 2 2 4-4"],
  grid: ["M4 4h6v6H4z", "M14 4h6v6h-6z", "M4 14h6v6H4z", "M14 14h6v6h-6z"],
};

function Icon({ name, size = 24 }: { name: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {(iconPaths[name] || iconPaths.image).map((path, i) => (
        <path key={i} d={path} />
      ))}
    </svg>
  );
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("ar");
  const [languageReady, setLanguageReady] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const t = translations[lang];

  // Restore the saved language before writing anything back to storage.
  useEffect(() => {
    try {
      const saved = localStorage.getItem("sahla-lang");
      if (saved === "ar" || saved === "en" || saved === "fr") {
        setLang(saved);
      }
    } catch {
      // Keep Arabic as the default if localStorage is unavailable.
    }
    setLanguageReady(true);
  }, []);

  // Keep <html lang/dir> and localStorage in sync after restoration.
  useEffect(() => {
    if (!languageReady) return;

    document.documentElement.lang = lang;
    document.documentElement.dir = translations[lang].dir;
    try {
      localStorage.setItem("sahla-lang", lang);
    } catch {
      // The page still works if storage is unavailable.
    }
  }, [lang, languageReady]);

  // Save immediately when a visitor changes language, before navigation.
  const changeLanguage = (nextLang: Lang) => {
    setLang(nextLang);
    try {
      localStorage.setItem("sahla-lang", nextLang);
    } catch {
      // The current page can still use the selected language.
    }
  };

  const toolsWithText = useMemo(
    () => TOOLS.map((tool) => ({ ...tool, ...t.tools[tool.id] })),
    [t.tools]
  );

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return toolsWithText.filter(
      (tool) =>
        (filter === "all" || tool.cat === filter) &&
        (!q || `${tool.name} ${tool.desc}`.toLowerCase().includes(q))
    );
  }, [toolsWithText, query, filter]);

  const countOf = (c: Filter) =>
    c === "all" ? TOOLS.length : TOOLS.filter((x) => x.cat === c).length;

  const filterTabs: { id: Filter; label: string; icon: string }[] = [
    { id: "all", label: t.all, icon: "grid" },
    ...CATEGORIES.map((c) => ({ id: c as Filter, label: t.catName[c], icon: CATEGORY_ICON[c] })),
  ];

  return (
    <main
      dir={t.dir}
      className="min-h-screen overflow-hidden bg-[#f7f8fc] text-[#171a2b]"
      style={{ fontFamily: "Arial, Tahoma, sans-serif" }}
    >
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-200">
              <Icon name="merge" size={25} />
            </div>
            <div>
              <div className="text-2xl font-black tracking-tight text-[#171a2b]">
                Sahla<span className="text-indigo-600">.</span>
              </div>
              <div className="text-[10px] font-medium tracking-widest text-slate-400">
                TOOLS MADE SIMPLE
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-9 md:flex">
            <a href="#tools" className="text-sm font-semibold text-slate-600 transition hover:text-indigo-600">
              {t.navTools}
            </a>
            <a href="#about" className="text-sm font-semibold text-slate-600 transition hover:text-indigo-600">
              {t.navAbout}
            </a>
            <a href="#contact" className="text-sm font-semibold text-slate-600 transition hover:text-indigo-600">
              {t.navContact}
            </a>
          </nav>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-1" role="group" aria-label="Language">
            {(["ar", "en", "fr"] as Lang[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => changeLanguage(l)}
                aria-pressed={lang === l}
                className={`rounded-lg px-2.5 py-2 text-xs font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                  lang === l
                    ? "bg-indigo-600 text-white shadow-md"
                    : "text-slate-500 hover:bg-slate-100"
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative px-5 pb-20 pt-16 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="pointer-events-none absolute -top-32 left-[-10%] h-96 w-96 rounded-full bg-indigo-200/40 blur-[100px]" />
        <div className="pointer-events-none absolute right-[-8%] top-20 h-80 w-80 rounded-full bg-violet-200/50 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_.9fr]">
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 text-xs font-bold text-indigo-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {t.badge}
            </div>

            <h1 className="text-5xl font-black leading-[1.2] tracking-tight text-[#171a2b] sm:text-6xl lg:text-7xl">
              {t.hero1}
              <br />
              <span className="bg-gradient-to-l from-indigo-600 via-violet-600 to-purple-500 bg-clip-text text-transparent">
                {t.hero2}
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-500 sm:text-lg">
              {t.description}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#tools"
                className="inline-flex items-center gap-3 rounded-2xl bg-indigo-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-indigo-200 transition hover:-translate-y-1 hover:bg-indigo-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-300"
              >
                {t.explore}
                <span className="rtl:-scale-x-100">
                  <Icon name="arrow" size={18} />
                </span>
              </a>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-emerald-600 shadow-sm">
                  <Icon name="shield" size={17} />
                </span>
                {t.privacy}
              </div>
            </div>

            <div className="mt-12 flex flex-wrap gap-6 border-t border-slate-200 pt-7">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                <span className="text-emerald-500">✦</span> {t.local}
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                <span className="text-emerald-500">✦</span> {t.free}
              </div>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute inset-4 rounded-[3rem] bg-gradient-to-br from-indigo-300 to-violet-300 opacity-40 blur-3xl" />
            <div className="relative rounded-[2rem] border border-white bg-white/80 p-5 shadow-[0_25px_80px_-25px_rgba(60,60,120,0.28)] backdrop-blur-xl sm:p-7">
              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <div>
                  <div className="text-sm font-bold text-slate-800">Sahla Workspace</div>
                  <div className="mt-1 text-xs text-slate-400">Your productivity space</div>
                </div>
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#181b36] to-[#37316b] p-6 text-white">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-indigo-200">YOUR FILE TOOLS</span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] text-indigo-100">SAHLA</span>
                </div>
                <div className="mt-7 grid grid-cols-3 gap-3">
                  {[
                    ["pdf", "PDF"],
                    ["image", "IMAGE"],
                    ["qr", "QR CODE"],
                  ].map(([icon, label]) => (
                    <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 text-center transition hover:bg-white/[0.15]">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-400/20 text-indigo-200">
                        <Icon name={icon} size={25} />
                      </div>
                      <div className="mt-3 text-[10px] font-bold tracking-wider text-slate-300">{label}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex items-center gap-3 rounded-xl bg-white/10 p-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-400/20 text-emerald-300">
                    <Icon name="shield" size={18} />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-bold">Simple. Fast. Private.</div>
                    <div className="mt-1 text-[10px] text-slate-300">Made to make your day easier.</div>
                  </div>
                  <span className="text-emerald-300">✓</span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between px-1">
                <span className="text-xs font-semibold text-slate-500">Designed for everyone</span>
                <span className="text-xs font-bold text-indigo-600">Sahla. ✦</span>
              </div>
            </div>

            <div className="absolute -left-5 top-1/4 hidden rounded-2xl border border-white bg-white p-4 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Icon name="compress" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-800">Easy to use</div>
                  <div className="mt-1 text-[10px] text-slate-400">Just a few clicks</div>
                </div>
              </div>
            </div>

            <div className="absolute -right-5 bottom-1/4 hidden rounded-2xl border border-white bg-white p-4 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                  <Icon name="qr" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-800">All in one</div>
                  <div className="mt-1 text-[10px] text-slate-400">Your digital toolbox</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section id="tools" className="scroll-mt-20 bg-white px-5 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <h2 className="text-4xl font-black leading-tight tracking-tight text-[#171a2b] sm:text-5xl">
                {t.toolsTitle}
                <br />
                <span className="text-indigo-600">{t.toolsAccent}</span>
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
                {t.toolsDescription}
              </p>
            </div>

            <div className="relative w-full md:max-w-sm">
              <span className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-slate-400">
                <Icon name="search" size={20} />
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.search}
                aria-label={t.search}
                className="w-full rounded-2xl border border-slate-200 bg-[#f8f9fd] py-4 pe-5 ps-12 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
              />
            </div>
          </div>

          {/* CATEGORY FILTER */}
          <div className="mt-10 flex flex-wrap gap-2.5" role="tablist">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-bold transition focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-100 ${
                  filter === tab.id
                    ? "border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-100"
                    : "border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:text-indigo-600"
                }`}
              >
                <Icon name={tab.icon} size={16} />
                {tab.label}
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] ${
                    filter === tab.id ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {countOf(tab.id)}
                </span>
              </button>
            ))}
          </div>

          {/* GROUPS */}
          <div className="mt-12 space-y-16">
            {CATEGORIES.map((cat) => {
              const catTools = filteredTools.filter((tool) => tool.cat === cat);
              if (catTools.length === 0) return null;

              return (
                <div key={cat}>
                  <div className="mb-7 flex items-center gap-4">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${CATEGORY_STYLE[cat].box}`}>
                      <Icon name={CATEGORY_ICON[cat]} size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-black text-slate-800">{t.catName[cat]}</h3>
                      <p className="mt-1 text-xs text-slate-400">{t.catSub[cat]}</p>
                    </div>
                    <div className="h-px flex-1 bg-slate-100" />
                    <span className="rounded-full bg-slate-50 px-3 py-1.5 text-[10px] font-bold text-slate-400">
                      {catTools.length} {t.toolWord}
                    </span>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {catTools.map((tool) => (
                      <Link
                        key={tool.id}
                        href={tool.href}
                        className="group relative block overflow-hidden rounded-[1.6rem] border border-slate-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/50 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-200"
                      >
                        <div
                          className={`mb-7 flex h-14 w-14 items-center justify-center rounded-2xl transition group-hover:scale-110 ${CATEGORY_STYLE[cat].box}`}
                        >
                          <Icon name={tool.icon} size={27} />
                        </div>

                        <h4 className="text-base font-black text-slate-800">{tool.name}</h4>
                        <p className="mt-3 min-h-[48px] text-xs leading-6 text-slate-500">
                          {tool.desc}
                        </p>

                        <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                          <span className={`text-[10px] font-bold ${CATEGORY_STYLE[cat].tag}`}>
                            {t.catName[cat]}
                          </span>
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-50 text-slate-500 transition group-hover:bg-indigo-600 group-hover:text-white">
                            <span className="rtl:-scale-x-100">
                              <Icon name="arrow" size={15} />
                            </span>
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {filteredTools.length === 0 && (
            <div className="mt-14 rounded-3xl border border-dashed border-slate-200 py-20 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 text-slate-400">
                <Icon name="search" size={26} />
              </div>
              <h3 className="mt-4 text-lg font-black text-slate-800">{t.noResults}</h3>
              <p className="mt-2 text-sm text-slate-400">{t.noResultsSub}</p>
            </div>
          )}
        </div>
      </section>

      {/* WHY SAHLA */}
      <section id="about" className="relative scroll-mt-20 overflow-hidden px-5 py-20 lg:px-8 lg:py-28">
        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-violet-200/50 blur-[110px]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-4xl font-black tracking-tight text-[#171a2b] sm:text-5xl">
              {t.whyTitle} <span className="text-indigo-600">{t.whyAccent}</span>
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">{t.whyDescription}</p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: "merge", title: t.reason1, desc: t.reason1Sub },
              { icon: "shield", title: t.reason2, desc: t.reason2Sub },
              { icon: "grid", title: t.reason3, desc: t.reason3Sub },
              { icon: "image", title: t.reason4, desc: t.reason4Sub },
            ].map((item, i) => (
              <div key={i} className="rounded-[1.6rem] border border-white bg-white/80 p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                  <Icon name={item.icon} size={27} />
                </div>
                <h3 className="mt-6 text-base font-black text-slate-800">{item.title}</h3>
                <p className="mt-3 text-xs leading-7 text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="scroll-mt-20 px-5 pb-20 lg:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#171a38] via-[#29265b] to-indigo-700 px-7 py-16 text-center shadow-2xl shadow-indigo-200 sm:px-16 sm:py-20">
          <div className="pointer-events-none absolute -left-20 -top-40 h-80 w-80 rounded-full bg-violet-400/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 -right-20 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl" />
          <div className="relative">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white">
              <Icon name="merge" size={30} />
            </div>
            <h2 className="mt-7 text-3xl font-black text-white sm:text-5xl">{t.ctaTitle}</h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-indigo-100">{t.ctaDescription}</p>
            <a
              href="#tools"
              className="mt-9 inline-flex items-center gap-3 rounded-2xl bg-white px-7 py-4 text-sm font-black text-indigo-700 shadow-xl transition hover:-translate-y-1 hover:bg-indigo-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/50"
            >
              {t.ctaButton}
              <span className="rtl:-scale-x-100">
                <Icon name="arrow" size={18} />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white px-5 py-9 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <Icon name="merge" size={19} />
            </div>
            <span className="text-xl font-black text-slate-800">Sahla<span className="text-indigo-600">.</span></span>
          </Link>
          <p className="text-xs text-slate-400">© 2026 Sahla. {t.footerText}</p>
          <p className="text-xs font-semibold text-indigo-600">{t.footerTag} ✦</p>
        </div>
      </footer>
    </main>
  );
}