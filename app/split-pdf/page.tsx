"use client";

import { useEffect, useState } from "react";
import { PDFDocument } from "pdf-lib";

type SiteLanguage = "ar" | "en" | "fr";

type PageItemTranslations = {
  dir: "rtl" | "ltr";
  home: string;
  title: string;
  description: string;
  uploadTitle: string;
  uploadDescription: string;
  chooseFile: string;
  oneFile: string;
  readingPages: string;
  changeFile: string;
  pageCount: (count: number) => string;
  pageRangeTitle: string;
  pageRangePlaceholder: string;
  pageRangeHelp: string;
  example: string;
  allPages: string;
  firstPage: string;
  lastPage: string;
  splitting: string;
  splitAndDownload: string;
  privacy: string;
  footer: string;
  errors: {
    enterPages: string;
    invalidRange: (range: string, count: number) => string;
    missingPage: (page: number, count: number) => string;
    invalidFormat: string;
    invalidFile: string;
    emptyPdf: string;
    openFailed: string;
    noPagesSelected: string;
    splitFailed: string;
  };
  success: (count: number) => string;
};

const translations: Record<SiteLanguage, PageItemTranslations> = {
  ar: {
    dir: "rtl",
    home: "الصفحة الرئيسية",
    title: "تقسيم ملفات PDF",
    description:
      "استخرج الصفحات التي تحتاجها من ملف PDF. حدد الصفحات، واحصل على ملف جديد خلال ثوانٍ.",
    uploadTitle: "اسحب ملف PDF إلى هنا",
    uploadDescription: "أو اضغط لاختيار ملف من جهازك",
    chooseFile: "اختيار ملف PDF",
    oneFile: "يمكنك اختيار ملف PDF واحد",
    readingPages: "جاري قراءة صفحات الملف...",
    changeFile: "تغيير الملف",
    pageCount: (count) => `${count} صفحة`,
    pageRangeTitle: "ما الصفحات التي تريد استخراجها؟",
    pageRangePlaceholder: "مثال: 1-3, 5, 8-10",
    pageRangeHelp:
      "اكتب أرقام الصفحات أو نطاقاً بينها. افصل بين الاختيارات بفاصلة. مثال:",
    example: "1-3, 5, 8-10",
    allPages: "كل الصفحات",
    firstPage: "الصفحة الأولى",
    lastPage: "الصفحة الأخيرة",
    splitting: "جاري استخراج الصفحات...",
    splitAndDownload: "استخراج وتحميل PDF",
    privacy: "🔒 تتم معالجة ملفاتك داخل متصفحك ولا يتم رفعها إلى خادم الموقع.",
    footer: "Sahla — أدواتك الرقمية، بكل سهولة.",
    errors: {
      enterPages: "اكتب أرقام الصفحات التي تريد استخراجها.",
      invalidRange: (range, count) =>
        `النطاق ${range} غير صحيح. عدد صفحات الملف هو ${count}.`,
      missingPage: (page, count) =>
        `الصفحة ${page} غير موجودة. عدد صفحات الملف هو ${count}.`,
      invalidFormat: "صيغة الصفحات غير صحيحة. مثال: 1-3, 5, 8-10",
      invalidFile: "الرجاء اختيار ملف PDF فقط.",
      emptyPdf: "الملف لا يحتوي على صفحات.",
      openFailed:
        "تعذر فتح الملف. تأكد أنه ملف PDF صالح وغير محمي بكلمة مرور.",
      noPagesSelected: "لم يتم اختيار أي صفحات.",
      splitFailed: "حدث خطأ أثناء تقسيم الملف.",
    },
    success: (count) =>
      `تم استخراج ${count} صفحة بنجاح وتحميل الملف الجديد.`,
  },
  en: {
    dir: "ltr",
    home: "Home",
    title: "Split PDF",
    description:
      "Extract the pages you need from a PDF file. Select the pages and get a new file in seconds.",
    uploadTitle: "Drop your PDF file here",
    uploadDescription: "Or click to choose a file from your device",
    chooseFile: "Choose PDF file",
    oneFile: "You can select one PDF file",
    readingPages: "Reading PDF pages...",
    changeFile: "Change file",
    pageCount: (count) => `${count} pages`,
    pageRangeTitle: "Which pages would you like to extract?",
    pageRangePlaceholder: "Example: 1-3, 5, 8-10",
    pageRangeHelp:
      "Enter page numbers or page ranges, separated by commas. Example:",
    example: "1-3, 5, 8-10",
    allPages: "All pages",
    firstPage: "First page",
    lastPage: "Last page",
    splitting: "Extracting pages...",
    splitAndDownload: "Extract and download PDF",
    privacy: "🔒 Your files are processed in your browser and are never uploaded to our servers.",
    footer: "Sahla — Your digital tools, made simple.",
    errors: {
      enterPages: "Enter the page numbers you want to extract.",
      invalidRange: (range, count) =>
        `The range ${range} is invalid. This PDF contains ${count} pages.`,
      missingPage: (page, count) =>
        `Page ${page} does not exist. This PDF contains ${count} pages.`,
      invalidFormat: "Invalid page format. Example: 1-3, 5, 8-10",
      invalidFile: "Please select a PDF file only.",
      emptyPdf: "This PDF does not contain any pages.",
      openFailed:
        "Could not open the file. Make sure it is a valid PDF and is not password-protected.",
      noPagesSelected: "No pages were selected.",
      splitFailed: "An error occurred while splitting the PDF.",
    },
    success: (count) =>
      `Successfully extracted ${count} pages and downloaded the new file.`,
  },
  fr: {
    dir: "ltr",
    home: "Accueil",
    title: "Diviser un PDF",
    description:
      "Extrayez les pages dont vous avez besoin d'un fichier PDF. Sélectionnez les pages et obtenez un nouveau fichier en quelques secondes.",
    uploadTitle: "Déposez votre fichier PDF ici",
    uploadDescription: "Ou cliquez pour choisir un fichier sur votre appareil",
    chooseFile: "Choisir un fichier PDF",
    oneFile: "Vous pouvez sélectionner un seul fichier PDF",
    readingPages: "Lecture des pages du PDF...",
    changeFile: "Changer de fichier",
    pageCount: (count) => `${count} pages`,
    pageRangeTitle: "Quelles pages souhaitez-vous extraire ?",
    pageRangePlaceholder: "Exemple : 1-3, 5, 8-10",
    pageRangeHelp:
      "Saisissez des numéros ou des plages de pages, séparés par des virgules. Exemple :",
    example: "1-3, 5, 8-10",
    allPages: "Toutes les pages",
    firstPage: "Première page",
    lastPage: "Dernière page",
    splitting: "Extraction des pages...",
    splitAndDownload: "Extraire et télécharger le PDF",
    privacy: "🔒 Vos fichiers sont traités dans votre navigateur et ne sont jamais envoyés à nos serveurs.",
    footer: "Sahla — Vos outils numériques en toute simplicité.",
    errors: {
      enterPages: "Saisissez les numéros des pages à extraire.",
      invalidRange: (range, count) =>
        `La plage ${range} est invalide. Ce PDF contient ${count} pages.`,
      missingPage: (page, count) =>
        `La page ${page} n'existe pas. Ce PDF contient ${count} pages.`,
      invalidFormat: "Format de pages invalide. Exemple : 1-3, 5, 8-10",
      invalidFile: "Veuillez sélectionner uniquement un fichier PDF.",
      emptyPdf: "Ce fichier PDF ne contient aucune page.",
      openFailed:
        "Impossible d'ouvrir le fichier. Vérifiez qu'il s'agit d'un PDF valide et qu'il n'est pas protégé par un mot de passe.",
      noPagesSelected: "Aucune page n'a été sélectionnée.",
      splitFailed: "Une erreur s'est produite lors de la division du PDF.",
    },
    success: (count) =>
      `${count} pages ont été extraites et le nouveau fichier a été téléchargé avec succès.`,
  },
};

function getPageIndexes(
  range: string,
  totalPages: number,
  t: PageItemTranslations
): number[] {
  const parts = range.split(",").map((part) => part.trim()).filter(Boolean);

  if (parts.length === 0) {
    throw new Error(t.errors.enterPages);
  }

  const selectedPages: number[] = [];

  for (const part of parts) {
    const rangeMatch = part.match(/^(\d+)\s*-\s*(\d+)$/);
    const singleMatch = part.match(/^\d+$/);

    if (rangeMatch) {
      const start = Number(rangeMatch[1]);
      const end = Number(rangeMatch[2]);

      if (start < 1 || end > totalPages || start > end) {
        throw new Error(t.errors.invalidRange(part, totalPages));
      }

      for (let page = start; page <= end; page++) {
        selectedPages.push(page);
      }
    } else if (singleMatch) {
      const page = Number(part);

      if (page < 1 || page > totalPages) {
        throw new Error(t.errors.missingPage(page, totalPages));
      }

      selectedPages.push(page);
    } else {
      throw new Error(t.errors.invalidFormat);
    }
  }

  return [...new Set(selectedPages)].map((page) => page - 1);
}

export default function SplitPdfPage() {
  const [siteLanguage, setSiteLanguage] = useState<SiteLanguage>("ar");
  const [languageReady, setLanguageReady] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [pageRange, setPageRange] = useState("");
  const [loading, setLoading] = useState(false);
  const [splitting, setSplitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let savedLanguage: SiteLanguage = "ar";

    try {
      const saved = localStorage.getItem("sahla-lang");
      if (saved === "ar" || saved === "en" || saved === "fr") {
        savedLanguage = saved;
      }
    } catch {
      // Keep Arabic as the default when localStorage is unavailable.
    }

    setSiteLanguage(savedLanguage);
    document.documentElement.lang = savedLanguage;
    document.documentElement.dir = translations[savedLanguage].dir;
    setLanguageReady(true);
  }, []);

  const t = translations[siteLanguage];
  const dir = t.dir;

  const formatSize = (bytes: number) => {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const loadFile = async (selectedFile?: File) => {
    if (!selectedFile) return;

    if (
      selectedFile.type !== "application/pdf" &&
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setError(t.errors.invalidFile);
      return;
    }

    setFile(selectedFile);
    setPageCount(null);
    setPageRange("");
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const bytes = await selectedFile.arrayBuffer();
      const pdf = await PDFDocument.load(bytes);
      const count = pdf.getPageCount();

      if (count === 0) {
        throw new Error(t.errors.emptyPdf);
      }

      setPageCount(count);
      setPageRange(`1-${count}`);
    } catch (err) {
      console.error(err);
      setFile(null);
      setPageCount(null);
      setError(
        err instanceof Error && err.message === t.errors.emptyPdf
          ? t.errors.emptyPdf
          : t.errors.openFailed
      );
    } finally {
      setLoading(false);
    }
  };

  const splitPdf = async () => {
    if (!file || pageCount === null) return;

    setSplitting(true);
    setError("");
    setSuccess("");

    try {
      const pageIndexes = getPageIndexes(pageRange, pageCount, t);

      if (pageIndexes.length === 0) {
        throw new Error(t.errors.noPagesSelected);
      }

      const sourceBytes = await file.arrayBuffer();
      const sourcePdf = await PDFDocument.load(sourceBytes);
      const outputPdf = await PDFDocument.create();

      const pages = await outputPdf.copyPages(sourcePdf, pageIndexes);
      pages.forEach((page) => outputPdf.addPage(page));

      const pdfBytes = await outputPdf.save();

      const buffer = new ArrayBuffer(pdfBytes.byteLength);
      new Uint8Array(buffer).set(pdfBytes);

      const blob = new Blob([buffer], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      const fileName = file.name.replace(/\.pdf$/i, "");

      link.href = url;
      link.download = `${fileName}-split.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();

      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setSuccess(t.success(pageIndexes.length));
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error ? err.message : t.errors.splitFailed
      );
    } finally {
      setSplitting(false);
    }
  };

  const reset = () => {
    setFile(null);
    setPageCount(null);
    setPageRange("");
    setError("");
    setSuccess("");
  };

  if (!languageReady) {
    return <main className="min-h-screen bg-[#f7f8fc]" aria-busy="true" />;
  }

  return (
    <main
      dir={dir}
      className="min-h-screen bg-[#f7f8fc] px-4 py-8 text-slate-800 sm:px-6"
      style={{ fontFamily: "Arial, Tahoma, sans-serif" }}
    >
      <div className="mx-auto max-w-4xl">
        {/* HEADER */}
        <header className="mb-12 flex items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600 text-xl font-black text-white shadow-lg shadow-indigo-200">
              S
            </div>
            <span className="text-2xl font-black tracking-tight">
              Sahla<span className="text-indigo-600">.</span>
            </span>
          </a>

          <a
            href="/"
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold transition hover:border-indigo-300 hover:text-indigo-600"
          >
            {dir === "rtl" ? "←" : "→"} {t.home}
          </a>
        </header>

        {/* TITLE */}
        <section className="mb-9 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-3xl">
            ✂️
          </div>
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
            {t.title}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
            {t.description}
          </p>
        </section>

        {/* MAIN CARD */}
        <section className="rounded-[2rem] border border-slate-100 bg-white p-5 shadow-xl shadow-slate-200/60 sm:p-9">
          {/* UPLOAD */}
          {!file && (
            <label
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault();
                void loadFile(event.dataTransfer.files[0]);
              }}
              className="flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-indigo-200 bg-indigo-50/50 px-5 py-14 text-center transition hover:border-indigo-500 hover:bg-indigo-50"
            >
              <input
                type="file"
                accept=".pdf,application/pdf"
                className="hidden"
                onChange={(event) => {
                  void loadFile(event.target.files?.[0]);
                  event.target.value = "";
                }}
              />
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl shadow-md">
                📤
              </div>
              <h2 className="text-lg font-black">{t.uploadTitle}</h2>
              <p className="mt-2 text-sm text-slate-400">
                {t.uploadDescription}
              </p>
              <span className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200">
                {t.chooseFile}
              </span>
              <p className="mt-4 text-xs text-slate-400">{t.oneFile}</p>
            </label>
          )}

          {/* LOADING */}
          {loading && (
            <div className="py-10 text-center">
              <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
              <p className="mt-4 text-sm font-bold text-slate-500">
                {t.readingPages}
              </p>
            </div>
          )}

          {/* FILE DETAILS */}
          {file && !loading && pageCount !== null && (
            <div>
              <div className="flex items-center gap-4 rounded-2xl border border-indigo-100 bg-indigo-50/50 p-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-2xl">
                  📄
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-black text-slate-700">
                    {file.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-400" dir="auto">
                    {formatSize(file.size)} · {t.pageCount(pageCount)}
                  </p>
                </div>
                <button
                  onClick={reset}
                  className="rounded-xl bg-white px-3 py-2 text-xs font-bold text-red-500 transition hover:bg-red-50"
                >
                  {t.changeFile}
                </button>
              </div>

              {/* PAGE RANGE */}
              <div className="mt-8">
                <label
                  htmlFor="page-range"
                  className="mb-3 block text-sm font-black text-slate-700"
                >
                  {t.pageRangeTitle}
                </label>
                <input
                  id="page-range"
                  type="text"
                  value={pageRange}
                  onChange={(event) => {
                    setPageRange(event.target.value);
                    setError("");
                    setSuccess("");
                  }}
                  placeholder={t.pageRangePlaceholder}
                  dir="ltr"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-left text-base font-bold text-slate-700 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                />
                <p className="mt-3 text-xs leading-6 text-slate-400">
                  {t.pageRangeHelp} <span dir="ltr">{t.example}</span>
                </p>
              </div>

              {/* QUICK OPTIONS */}
              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  onClick={() => {
                    setPageRange(`1-${pageCount}`);
                    setError("");
                    setSuccess("");
                  }}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600"
                >
                  {t.allPages}
                </button>
                <button
                  onClick={() => {
                    setPageRange("1");
                    setError("");
                    setSuccess("");
                  }}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600"
                >
                  {t.firstPage}
                </button>
                <button
                  onClick={() => {
                    setPageRange(String(pageCount));
                    setError("");
                    setSuccess("");
                  }}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600"
                >
                  {t.lastPage}
                </button>
              </div>

              {/* ACTION */}
              <button
                onClick={splitPdf}
                disabled={splitting || !pageRange.trim()}
                className="mt-8 flex w-full items-center justify-center gap-3 rounded-2xl bg-indigo-600 py-5 text-base font-black text-white shadow-xl shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
              >
                {splitting ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    {t.splitting}
                  </>
                ) : (
                  <>
                    {t.splitAndDownload}
                    <span className="text-xl">✦</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* MESSAGES */}
          {error && (
            <div
              role="alert"
              className="mt-5 rounded-xl bg-red-50 p-4 text-sm font-semibold leading-6 text-red-600"
            >
              {error}
            </div>
          )}
          {success && (
            <div
              role="status"
              className="mt-5 rounded-xl bg-emerald-50 p-4 text-sm font-semibold leading-6 text-emerald-700"
            >
              ✓ {success}
            </div>
          )}
          <p className="mt-7 text-center text-xs leading-6 text-slate-400">
            {t.privacy}
          </p>
        </section>

        <div className="mt-8 text-center">
          <p className="text-xs leading-6 text-slate-400">{t.footer}</p>
        </div>
      </div>
    </main>
  );
}
