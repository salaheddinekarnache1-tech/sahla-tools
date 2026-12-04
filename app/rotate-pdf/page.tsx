"use client";

import { useEffect, useRef, useState } from "react";
import { PDFDocument, degrees } from "pdf-lib";

type PageItem = {
  originalIndex: number;
  rotation: number;
  originalRotation: number;
  width: number;
  height: number;
};

type SiteLanguage = "ar" | "en" | "fr";

type Translation = {
  dir: "rtl" | "ltr";
  home: string;
  title: string;
  description: string;
  chooseFile: string;
  dropFile: string;
  browseFile: string;
  oneFile: string;
  reading: string;
  filePages: (count: number) => string;
  invalidFile: string;
  emptyPdf: string;
  openError: string;
  documentPages: string;
  toolbarHelp: string;
  reset: string;
  page: (number: number) => string;
  originalPage: (number: number) => string;
  points: string;
  rotateLeft: string;
  rotateRight: string;
  moveEarlier: string;
  moveLater: string;
  changeFile: string;
  saveLoading: string;
  saveDownload: string;
  saveSuccess: string;
  saveError: string;
  privacy: string;
  footer: string;
};

const translations: Record<SiteLanguage, Translation> = {
  ar: {
    dir: "rtl",
    home: "الصفحة الرئيسية",
    title: "تدوير وترتيب صفحات PDF",
    description: "تحكم في صفحات ملفك بسهولة. دوّر الصفحات، غيّر ترتيبها، ثم حمّل ملف PDF جديداً.",
    chooseFile: "اسحب ملف PDF إلى هنا",
    dropFile: "أو اضغط لاختيار ملف من جهازك",
    browseFile: "اختيار ملف PDF",
    oneFile: "يمكنك اختيار ملف PDF واحد",
    reading: "جاري قراءة صفحات الملف...",
    filePages: (count) => `${count} صفحة`,
    invalidFile: "الرجاء اختيار ملف PDF فقط.",
    emptyPdf: "ملف PDF لا يحتوي على صفحات.",
    openError: "تعذر فتح الملف. تأكد أنه PDF صالح وغير محمي بكلمة مرور.",
    documentPages: "صفحات المستند",
    toolbarHelp: "استخدم الأزرار لتدوير الصفحات وتغيير ترتيبها.",
    reset: "إعادة التعيين",
    page: (number) => `الصفحة ${number}`,
    originalPage: (number) => `الصفحة الأصلية ${number}`,
    points: "نقطة",
    rotateLeft: "تدوير يسار",
    rotateRight: "تدوير يمين",
    moveEarlier: "تقديم",
    moveLater: "تأخير",
    changeFile: "تغيير الملف",
    saveLoading: "جاري حفظ ملف PDF...",
    saveDownload: "حفظ وتحميل PDF الجديد",
    saveSuccess: "تم حفظ ترتيب الصفحات والتدوير بنجاح، وتم تحميل ملف PDF الجديد.",
    saveError: "تعذر حفظ الملف. تأكد أن ملف PDF صالح وغير محمي بكلمة مرور.",
    privacy: "🔒 تتم معالجة ملفاتك داخل متصفحك ولا يتم رفعها إلى خادم الموقع.",
    footer: "Sahla — أدواتك الرقمية، بكل سهولة.",
  },
  en: {
    dir: "ltr",
    home: "Home",
    title: "Rotate & Reorder PDF Pages",
    description: "Manage your PDF pages with ease. Rotate pages, change their order, and download a new PDF file.",
    chooseFile: "Drag your PDF file here",
    dropFile: "Or click to choose a file from your device",
    browseFile: "Choose PDF file",
    oneFile: "You can select one PDF file",
    reading: "Reading PDF pages...",
    filePages: (count) => `${count} pages`,
    invalidFile: "Please choose a PDF file only.",
    emptyPdf: "This PDF file does not contain any pages.",
    openError: "Could not open the file. Make sure it is a valid PDF and is not password-protected.",
    documentPages: "Document pages",
    toolbarHelp: "Use the buttons to rotate pages and change their order.",
    reset: "Reset changes",
    page: (number) => `Page ${number}`,
    originalPage: (number) => `Original page ${number}`,
    points: "pt",
    rotateLeft: "Rotate left",
    rotateRight: "Rotate right",
    moveEarlier: "Move earlier",
    moveLater: "Move later",
    changeFile: "Change file",
    saveLoading: "Saving PDF file...",
    saveDownload: "Save and download new PDF",
    saveSuccess: "Page order and rotations were saved successfully. Your new PDF has been downloaded.",
    saveError: "Could not save the file. Make sure the PDF is valid and is not password-protected.",
    privacy: "🔒 Your files are processed in your browser and are not uploaded to the website's server.",
    footer: "Sahla — Your digital tools, made simple.",
  },
  fr: {
    dir: "ltr",
    home: "Accueil",
    title: "Faire pivoter et réorganiser les pages PDF",
    description: "Gérez facilement les pages de votre fichier. Faites-les pivoter, modifiez leur ordre, puis téléchargez un nouveau PDF.",
    chooseFile: "Déposez votre fichier PDF ici",
    dropFile: "Ou cliquez pour choisir un fichier sur votre appareil",
    browseFile: "Choisir un fichier PDF",
    oneFile: "Vous pouvez sélectionner un seul fichier PDF",
    reading: "Lecture des pages du fichier...",
    filePages: (count) => `${count} pages`,
    invalidFile: "Veuillez sélectionner uniquement un fichier PDF.",
    emptyPdf: "Ce fichier PDF ne contient aucune page.",
    openError: "Impossible d'ouvrir le fichier. Vérifiez qu'il s'agit d'un PDF valide et qu'il n'est pas protégé par un mot de passe.",
    documentPages: "Pages du document",
    toolbarHelp: "Utilisez les boutons pour faire pivoter les pages et modifier leur ordre.",
    reset: "Réinitialiser",
    page: (number) => `Page ${number}`,
    originalPage: (number) => `Page d'origine ${number}`,
    points: "pt",
    rotateLeft: "Pivoter à gauche",
    rotateRight: "Pivoter à droite",
    moveEarlier: "Déplacer avant",
    moveLater: "Déplacer après",
    changeFile: "Changer de fichier",
    saveLoading: "Enregistrement du fichier PDF...",
    saveDownload: "Enregistrer et télécharger le nouveau PDF",
    saveSuccess: "L'ordre et la rotation des pages ont été enregistrés. Votre nouveau PDF a été téléchargé.",
    saveError: "Impossible d'enregistrer le fichier. Vérifiez que le PDF est valide et qu'il n'est pas protégé par un mot de passe.",
    privacy: "🔒 Vos fichiers sont traités dans votre navigateur et ne sont pas envoyés au serveur du site.",
    footer: "Sahla — Vos outils numériques en toute simplicité.",
  },
};

export default function RotatePdfPage() {
  const [siteLanguage, setSiteLanguage] = useState<SiteLanguage>("ar");
  const [languageReady, setLanguageReady] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState<PageItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);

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

  const normalizeAngle = (angle: number) =>
    ((angle % 360) + 360) % 360;

  const formatSize = (bytes: number) => {
    if (bytes < 1024) {
      return `${bytes} B`;
    }

    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  // Load the selected PDF and read its pages.
  const loadPdf = async (selectedFile?: File) => {
    if (!selectedFile) return;

    if (
      selectedFile.type !== "application/pdf" &&
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setError(t.invalidFile);
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");
    setFile(null);
    setPages([]);

    try {
      const bytes = await selectedFile.arrayBuffer();
      const pdf = await PDFDocument.load(bytes);
      const pdfPages = pdf.getPages();

      if (pdfPages.length === 0) {
        throw new Error(t.emptyPdf);
      }

      const pageItems: PageItem[] = pdfPages.map((page, index) => {
        const originalRotation = normalizeAngle(page.getRotation().angle);
        const size = page.getSize();

        return {
          originalIndex: index,
          rotation: originalRotation,
          originalRotation,
          width: size.width,
          height: size.height,
        };
      });

      setFile(selectedFile);
      setPages(pageItems);
    } catch (err) {
      console.error(err);
      setError(t.openError);
    } finally {
      setLoading(false);
    }
  };

  // Rotate an individual page.
  const rotatePage = (index: number, direction: number) => {
    setPages((current) =>
      current.map((page, i) =>
        i === index
          ? {
              ...page,
              rotation: normalizeAngle(page.rotation + direction * 90),
            }
          : page
      )
    );

    setSuccess("");
  };

  // Reorder pages.
  const movePage = (index: number, direction: number) => {
    setPages((current) => {
      const updated = [...current];
      const target = index + direction;

      if (target < 0 || target >= updated.length) {
        return current;
      }

      [updated[index], updated[target]] = [updated[target], updated[index]];
      return updated;
    });

    setSuccess("");
  };

  // Restore the original page order and rotations.
  const resetChanges = () => {
    setPages((current) =>
      [...current]
        .sort((a, b) => a.originalIndex - b.originalIndex)
        .map((page) => ({
          ...page,
          rotation: page.originalRotation,
        }))
    );

    setSuccess("");
    setError("");
  };

  // Check whether the user changed the file.
  const hasChanges = pages.some(
    (page, index) =>
      page.originalIndex !== index || page.rotation !== page.originalRotation
  );

  // Export the new PDF with the selected order and rotations.
  const savePdf = async () => {
    if (!file || pages.length === 0 || processing) {
      return;
    }

    setProcessing(true);
    setError("");
    setSuccess("");

    try {
      const originalBytes = await file.arrayBuffer();
      const sourcePdf = await PDFDocument.load(originalBytes);
      const outputPdf = await PDFDocument.create();

      const copiedPages = await outputPdf.copyPages(
        sourcePdf,
        pages.map((page) => page.originalIndex)
      );

      copiedPages.forEach((copiedPage, index) => {
        copiedPage.setRotation(degrees(pages[index].rotation));
        outputPdf.addPage(copiedPage);
      });

      const pdfBytes = await outputPdf.save();
      const buffer = new ArrayBuffer(pdfBytes.byteLength);
      new Uint8Array(buffer).set(pdfBytes);

      const blob = new Blob([buffer], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      const originalName = file.name.replace(/\.pdf$/i, "");

      link.href = url;
      link.download = `${originalName}-organized.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();

      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setSuccess(t.saveSuccess);
    } catch (err) {
      console.error(err);
      setError(t.saveError);
    } finally {
      setProcessing(false);
    }
  };

  // Reset the entire tool.
  const clearFile = () => {
    setFile(null);
    setPages([]);
    setError("");
    setSuccess("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  if (!languageReady) {
    return <main className="min-h-screen bg-[#f7f8fc]" aria-busy="true" />;
  }

  return (
    <main
      dir={t.dir}
      className="min-h-screen bg-[#f7f8fc] px-4 py-8 text-slate-800 sm:px-6"
      style={{ fontFamily: "Arial, Tahoma, sans-serif" }}
    >
      <div className="mx-auto max-w-5xl">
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
            {t.dir === "rtl" ? "←" : "→"} {t.home}
          </a>
        </header>

        {/* TITLE */}
        <section className="mb-9 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-3xl">
            📄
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
              className="flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-indigo-200 bg-indigo-50/50 px-5 py-14 text-center transition hover:border-indigo-500 hover:bg-indigo-50 sm:py-16"
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault();
                void loadPdf(event.dataTransfer.files[0]);
              }}
            >
              <input
                ref={inputRef}
                type="file"
                accept=".pdf,application/pdf"
                className="hidden"
                onChange={(event) => {
                  void loadPdf(event.target.files?.[0]);
                  event.target.value = "";
                }}
              />
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl shadow-md">
                📤
              </div>
              <h2 className="text-lg font-black">{t.chooseFile}</h2>
              <p className="mt-2 text-sm text-slate-400">{t.dropFile}</p>
              <span className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200">
                {t.browseFile}
              </span>
              <p className="mt-4 text-xs text-slate-400">{t.oneFile}</p>
            </label>
          )}

          {/* LOADING */}
          {loading && (
            <div className="py-12 text-center">
              <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
              <p className="mt-5 text-sm font-bold text-slate-500">{t.reading}</p>
            </div>
          )}

          {/* FILE DETAILS */}
          {file && !loading && (
            <>
              <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-indigo-100 bg-indigo-50/50 p-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-2xl">
                  📄
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-black text-slate-700">{file.name}</p>
                  <p className="mt-1 text-xs text-slate-400">
                    {formatSize(file.size)} · {t.filePages(pages.length)}
                  </p>
                </div>
                <button
                  onClick={clearFile}
                  disabled={processing}
                  className="rounded-xl bg-white px-3 py-2 text-xs font-bold text-red-500 transition hover:bg-red-50 disabled:opacity-40"
                >
                  {t.changeFile}
                </button>
              </div>

              {/* TOOLBAR */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-black">{t.documentPages}</h3>
                  <p className="mt-1 text-xs text-slate-400">{t.toolbarHelp}</p>
                </div>
                <button
                  onClick={resetChanges}
                  disabled={!hasChanges || processing}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  ↺ {t.reset}
                </button>
              </div>

              {/* PAGE LIST */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {pages.map((page, index) => {
                  const landscape = page.width > page.height;

                  return (
                    <article
                      key={page.originalIndex}
                      className="overflow-hidden rounded-2xl border border-slate-100 bg-white transition hover:border-indigo-200 hover:shadow-lg"
                    >
                      {/* PAGE VISUAL */}
                      <div className="flex min-h-[190px] items-center justify-center bg-slate-50 p-5">
                        <div
                          className={`relative flex items-center justify-center rounded-xl border border-slate-200 bg-white shadow-md transition-all duration-300 ${
                            landscape ? "h-28 w-40" : "h-40 w-28"
                          }`}
                          style={{ transform: `rotate(${page.rotation}deg)` }}
                        >
                          <div className="flex flex-col items-center gap-2">
                            <span className="text-3xl text-indigo-500">📄</span>
                            <span className="text-xs font-black text-slate-600">PDF</span>
                            <span className="text-[10px] text-slate-400">{index + 1}</span>
                          </div>
                        </div>
                      </div>

                      {/* PAGE INFO */}
                      <div className="p-4">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <h4 className="text-sm font-black text-slate-800">
                              {t.page(index + 1)}
                            </h4>
                            <p className="mt-1 text-[10px] text-slate-400">
                              {t.originalPage(page.originalIndex + 1)}
                            </p>
                          </div>
                          <span className="rounded-lg bg-indigo-50 px-3 py-2 text-xs font-black text-indigo-600" dir="ltr">
                            {page.rotation}°
                          </span>
                        </div>

                        <p className="mt-3 text-[10px] text-slate-400" dir="ltr">
                          {Math.round(page.width)} × {Math.round(page.height)} {t.points}
                        </p>

                        {/* ROTATION BUTTONS */}
                        <div className="mt-4 grid grid-cols-2 gap-2">
                          <button
                            onClick={() => rotatePage(index, -1)}
                            disabled={processing}
                            className="rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-bold text-slate-600 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 disabled:opacity-40"
                          >
                            ↶ {t.rotateLeft}
                          </button>
                          <button
                            onClick={() => rotatePage(index, 1)}
                            disabled={processing}
                            className="rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-bold text-slate-600 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 disabled:opacity-40"
                          >
                            ↷ {t.rotateRight}
                          </button>
                        </div>

                        {/* ORDER BUTTONS */}
                        <div className="mt-2 grid grid-cols-2 gap-2">
                          <button
                            onClick={() => movePage(index, -1)}
                            disabled={index === 0 || processing}
                            className="rounded-xl bg-slate-50 py-2.5 text-xs font-bold text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            ↑ {t.moveEarlier}
                          </button>
                          <button
                            onClick={() => movePage(index, 1)}
                            disabled={index === pages.length - 1 || processing}
                            className="rounded-xl bg-slate-50 py-2.5 text-xs font-bold text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            ↓ {t.moveLater}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* SAVE BUTTON */}
              <button
                onClick={savePdf}
                disabled={processing || pages.length === 0}
                className="mt-8 flex w-full items-center justify-center gap-3 rounded-2xl bg-indigo-600 py-5 text-base font-black text-white shadow-xl shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
              >
                {processing ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    {t.saveLoading}
                  </>
                ) : (
                  <>
                    {t.saveDownload}
                    <span className="text-xl">✦</span>
                  </>
                )}
              </button>
            </>
          )}

          {/* ERROR */}
          {error && (
            <div role="alert" className="mt-5 rounded-xl bg-red-50 p-4 text-sm font-semibold leading-6 text-red-600">
              {error}
            </div>
          )}

          {/* SUCCESS */}
          {success && (
            <div role="status" className="mt-5 rounded-xl bg-emerald-50 p-4 text-sm font-semibold leading-6 text-emerald-700">
              ✓ {success}
            </div>
          )}

          <p className="mt-7 text-center text-xs leading-6 text-slate-400">{t.privacy}</p>
        </section>

        {/* FOOTER */}
        <div className="mt-8 text-center">
          <p className="text-xs leading-6 text-slate-400">{t.footer}</p>
        </div>
      </div>
    </main>
  );
}
