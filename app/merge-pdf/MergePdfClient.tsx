"use client";

import { useEffect, useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";

type Lang = "ar" | "en" | "fr";

type PdfFile = {
  id: string;
  file: File;
};

const translations = {
  ar: {
    dir: "rtl" as const,
    backHome: "← الصفحة الرئيسية",
    title: "دمج ملفات PDF",
    description:
      "اجمع عدة ملفات PDF في ملف واحد بسهولة. اختر ملفاتك، رتّبها كما تريد، ثم اضغط على زر الدمج.",
    dropTitle: "اسحب ملفات PDF إلى هنا",
    dropDescription: "أو اضغط لاختيار الملفات من جهازك",
    chooseFiles: "اختيار ملفات PDF",
    chooseHint: "يمكنك اختيار عدة ملفات في نفس الوقت",
    selectedFiles: "الملفات المختارة",
    clearAll: "حذف الكل",
    emptyTitle: "لم تختر أي ملفات بعد",
    moveUp: "↑ السابق",
    moveDown: "↓ التالي",
    moveUpLabel: "نقل للأعلى",
    moveDownLabel: "نقل للأسفل",
    removeFileLabel: "حذف الملف",
    totalSize: "الحجم الإجمالي للملفات",
    mergeButton: "دمج ملفات PDF",
    merging: "جاري دمج الملفات...",
    privacy: "🔒 تتم معالجة ملفاتك داخل متصفحك ولا يتم رفعها إلى خادم الموقع.",
    footer: "Sahla — أدواتك الرقمية، بكل سهولة.",
    onlyPdf: "الرجاء اختيار ملفات PDF فقط.",
    atLeastTwo: "اختر ملفين PDF على الأقل للدمج.",
    mergeSuccess: "تم دمج ملفاتك بنجاح! تم تحميل الملف.",
    mergeError:
      "تعذر دمج الملفات. تأكد أن ملفات PDF سليمة وغير محمية بكلمة مرور.",
  },
  en: {
    dir: "ltr" as const,
    backHome: "Home page →",
    title: "Merge PDF files",
    description:
      "Combine multiple PDF files into one easily. Choose your files, arrange them in the order you want, then click the merge button.",
    dropTitle: "Drop your PDF files here",
    dropDescription: "Or click to choose files from your device",
    chooseFiles: "Choose PDF files",
    chooseHint: "You can select multiple files at the same time",
    selectedFiles: "Selected files",
    clearAll: "Remove all",
    emptyTitle: "You haven't selected any files yet",
    moveUp: "↑ Move up",
    moveDown: "↓ Move down",
    moveUpLabel: "Move up",
    moveDownLabel: "Move down",
    removeFileLabel: "Remove file",
    totalSize: "Total file size",
    mergeButton: "Merge PDF files",
    merging: "Merging files...",
    privacy: "🔒 Your files are processed in your browser and are never uploaded to our server.",
    footer: "Sahla — Your digital tools, made simple.",
    onlyPdf: "Please select PDF files only.",
    atLeastTwo: "Select at least two PDF files to merge.",
    mergeSuccess: "Your files were merged successfully. The file has been downloaded.",
    mergeError:
      "Could not merge the files. Make sure the PDFs are valid and are not password-protected.",
  },
  fr: {
    dir: "ltr" as const,
    backHome: "Accueil →",
    title: "Fusionner des fichiers PDF",
    description:
      "Regroupez facilement plusieurs fichiers PDF en un seul. Choisissez vos fichiers, organisez-les dans l'ordre souhaité, puis cliquez sur le bouton de fusion.",
    dropTitle: "Déposez vos fichiers PDF ici",
    dropDescription: "Ou cliquez pour choisir des fichiers sur votre appareil",
    chooseFiles: "Choisir des fichiers PDF",
    chooseHint: "Vous pouvez sélectionner plusieurs fichiers à la fois",
    selectedFiles: "Fichiers sélectionnés",
    clearAll: "Tout supprimer",
    emptyTitle: "Vous n'avez encore sélectionné aucun fichier",
    moveUp: "↑ Monter",
    moveDown: "↓ Descendre",
    moveUpLabel: "Déplacer vers le haut",
    moveDownLabel: "Déplacer vers le bas",
    removeFileLabel: "Supprimer le fichier",
    totalSize: "Taille totale des fichiers",
    mergeButton: "Fusionner les fichiers PDF",
    merging: "Fusion des fichiers...",
    privacy: "🔒 Vos fichiers sont traités dans votre navigateur et ne sont jamais envoyés à notre serveur.",
    footer: "Sahla — Vos outils numériques, en toute simplicité.",
    onlyPdf: "Veuillez sélectionner uniquement des fichiers PDF.",
    atLeastTwo: "Sélectionnez au moins deux fichiers PDF à fusionner.",
    mergeSuccess: "Vos fichiers ont été fusionnés avec succès. Le fichier a été téléchargé.",
    mergeError:
      "Impossible de fusionner les fichiers. Vérifiez que les PDF sont valides et ne sont pas protégés par un mot de passe.",
  },
} as const;

export default function MergePdfPage() {
  const [lang, setLang] = useState<Lang>("ar");
  const [languageReady, setLanguageReady] = useState(false);
  const [files, setFiles] = useState<PdfFile[]>([]);
  const [merging, setMerging] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Read the language selected on the homepage before showing the page.
  useEffect(() => {
    let savedLang: string | null = null;

    try {
      savedLang = localStorage.getItem("sahla-lang");
    } catch {
      // Keep Arabic as the default if localStorage is unavailable.
    }

    const selectedLang: Lang =
      savedLang === "en" || savedLang === "fr" || savedLang === "ar"
        ? savedLang
        : "ar";

    setLang(selectedLang);
    document.documentElement.lang = selectedLang;
    document.documentElement.dir = translations[selectedLang].dir;
    setLanguageReady(true);
  }, []);

  const t = translations[lang];

  const addFiles = (incoming: FileList | File[]) => {
    const selected = Array.from(incoming);
    const pdfs = selected.filter(
      (file) =>
        file.type === "application/pdf" ||
        file.name.toLowerCase().endsWith(".pdf")
    );

    if (pdfs.length === 0 && selected.length > 0) {
      setError(t.onlyPdf);
      return;
    }

    setError("");
    setSuccess("");

    setFiles((current) => [
      ...current,
      ...pdfs.map((file) => ({
        id: `${file.name}-${file.size}-${file.lastModified}-${Math.random()}`,
        file,
      })),
    ]);
  };

  const removeFile = (id: string) => {
    setFiles((current) => current.filter((item) => item.id !== id));
    setError("");
    setSuccess("");
  };

  const moveFile = (index: number, direction: number) => {
    setFiles((current) => {
      const newFiles = [...current];
      const target = index + direction;

      if (target < 0 || target >= newFiles.length) return current;

      [newFiles[index], newFiles[target]] = [
        newFiles[target],
        newFiles[index],
      ];

      return newFiles;
    });
    setSuccess("");
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const mergeFiles = async () => {
    if (files.length < 2) {
      setError(t.atLeastTwo);
      return;
    }

    setMerging(true);
    setError("");
    setSuccess("");

    try {
      const mergedPdf = await PDFDocument.create();

      for (const item of files) {
        const bytes = await item.file.arrayBuffer();
        const sourcePdf = await PDFDocument.load(bytes);
        const pages = await mergedPdf.copyPages(
          sourcePdf,
          sourcePdf.getPageIndices()
        );

        pages.forEach((page) => mergedPdf.addPage(page));
      }

      const pdfBytes = await mergedPdf.save();

      const outputBuffer = new ArrayBuffer(pdfBytes.byteLength);
      new Uint8Array(outputBuffer).set(pdfBytes);

      const blob = new Blob([outputBuffer], {
        type: "application/pdf",
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "sahla-merged.pdf";

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.setTimeout(() => URL.revokeObjectURL(url), 1000);

      setSuccess(t.mergeSuccess);
    } catch (err) {
      console.error(err);
      setError(t.mergeError);
    } finally {
      setMerging(false);
    }
  };

  const totalSize = files.reduce(
    (total, item) => total + item.file.size,
    0
  );

  // Avoid briefly displaying Arabic before the saved language is restored.
  if (!languageReady) {
    return <main className="min-h-screen bg-[#f7f8fc]" aria-busy="true" />;
  }

  return (
    <main
      dir={t.dir}
      className="min-h-screen bg-[#f7f8fc] px-4 py-8 text-slate-800 sm:px-6"
    >
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <header className="mb-12 flex items-center justify-between">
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
            {t.backHome}
          </a>
        </header>

        {/* Title */}
        <section className="mb-9 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-3xl">
            📑
          </div>

          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
            {t.title}
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
            {t.description}
          </p>
        </section>

        {/* Main Card */}
        <section className="rounded-[2rem] border border-slate-100 bg-white p-5 shadow-xl shadow-slate-200/60 sm:p-9">
          {/* Drop Zone */}
          <label
            htmlFor="pdf-files"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              addFiles(e.dataTransfer.files);
            }}
            className="flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-indigo-200 bg-indigo-50/50 px-5 py-12 text-center transition hover:border-indigo-500 hover:bg-indigo-50 sm:py-16"
          >
            <input
              ref={inputRef}
              id="pdf-files"
              type="file"
              accept=".pdf,application/pdf"
              multiple
              className="hidden"
              onChange={(e) => {
                if (e.target.files) {
                  addFiles(e.target.files);
                  e.target.value = "";
                }
              }}
            />

            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl shadow-md">
              📤
            </div>

            <h2 className="text-lg font-black">{t.dropTitle}</h2>

            <p className="mt-2 text-sm text-slate-400">
              {t.dropDescription}
            </p>

            <span className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700">
              {t.chooseFiles}
            </span>

            <p className="mt-4 text-xs text-slate-400">{t.chooseHint}</p>
          </label>

          {/* File List */}
          <div className="mt-8">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-black">
                {t.selectedFiles}
                <span className="ms-2 rounded-lg bg-indigo-50 px-2 py-1 text-xs text-indigo-600">
                  {files.length}
                </span>
              </h3>

              {files.length > 0 && (
                <button
                  onClick={() => {
                    setFiles([]);
                    setError("");
                    setSuccess("");
                  }}
                  disabled={merging}
                  className="text-xs font-bold text-red-500 hover:text-red-700 disabled:opacity-40"
                >
                  {t.clearAll}
                </button>
              )}
            </div>

            {files.length === 0 ? (
              <div className="rounded-2xl border border-slate-100 bg-slate-50 py-10 text-center">
                <div className="text-3xl">📂</div>
                <p className="mt-3 text-sm font-bold text-slate-400">
                  {t.emptyTitle}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {files.map((item, index) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3 transition hover:border-indigo-200 sm:p-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-xl">
                      📄
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-slate-700">
                        {item.file.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {formatSize(item.file.size)}
                      </p>
                    </div>

                    <span className="hidden rounded-lg bg-slate-50 px-2 py-1 text-xs font-bold text-slate-400 sm:inline">
                      {index + 1}
                    </span>

                    <div className="flex shrink-0 gap-1">
                      <button
                        onClick={() => moveFile(index, -1)}
                        disabled={index === 0 || merging}
                        aria-label={t.moveUpLabel}
                        title={t.moveUpLabel}
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50 text-slate-500 transition hover:bg-indigo-100 hover:text-indigo-600 disabled:opacity-30"
                      >
                        ↑
                      </button>

                      <button
                        onClick={() => moveFile(index, 1)}
                        disabled={index === files.length - 1 || merging}
                        aria-label={t.moveDownLabel}
                        title={t.moveDownLabel}
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50 text-slate-500 transition hover:bg-indigo-100 hover:text-indigo-600 disabled:opacity-30"
                      >
                        ↓
                      </button>

                      <button
                        onClick={() => removeFile(item.id)}
                        disabled={merging}
                        aria-label={t.removeFileLabel}
                        title={t.removeFileLabel}
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-500 transition hover:bg-red-100 disabled:opacity-40"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Summary */}
          {files.length > 0 && (
            <div className="mt-5 flex items-center justify-between rounded-2xl bg-slate-50 p-4">
              <span className="text-xs font-bold text-slate-500">
                {t.totalSize}
              </span>
              <span className="text-sm font-black text-slate-700">
                {formatSize(totalSize)}
              </span>
            </div>
          )}

          {/* Messages */}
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

          {/* Merge Button */}
          <button
            onClick={mergeFiles}
            disabled={files.length < 2 || merging}
            className="mt-7 flex w-full items-center justify-center gap-3 rounded-2xl bg-indigo-600 py-5 text-base font-black text-white shadow-xl shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
          >
            {merging ? (
              <>
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                {t.merging}
              </>
            ) : (
              <>
                <span>{t.mergeButton}</span>
                <span className="text-xl">✦</span>
              </>
            )}
          </button>

          <p className="mt-5 text-center text-xs leading-6 text-slate-400">
            {t.privacy}
          </p>
        </section>

        {/* Footer Note */}
        <div className="mt-8 text-center">
          <p className="text-xs leading-6 text-slate-400">{t.footer}</p>
        </div>
      </div>
    </main>
  );
}
