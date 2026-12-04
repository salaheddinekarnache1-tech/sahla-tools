"use client";

import { useEffect, useRef, useState } from "react";

type SiteLanguage = "ar" | "en" | "fr";

type Translation = {
  dir: "rtl" | "ltr";
  home: string;
  title: string;
  description: string;
  privacyTitle: string;
  privacyDescription: string;
  uploadTitle: string;
  uploadDescription: string;
  chooseFile: string;
  fileLimit: string;
  fileInfo: string;
  changeFile: string;
  loading: string;
  loadingHint: string;
  readyTitle: string;
  readyDescription: string;
  previewTitle: string;
  previewDescription: string;
  saveAsPdf: string;
  printInstructions: string;
  info: {
    formatting: string;
    formattingDescription: string;
    fast: string;
    fastDescription: string;
    privacy: string;
    privacyDescription: string;
  };
  footer: string;
  errors: {
    unsupported: string;
    tooLarge: string;
    previewUnavailable: string;
    readFailed: string;
  };
};

const translations: Record<SiteLanguage, Translation> = {
  ar: {
    dir: "rtl",
    home: "الصفحة الرئيسية",
    title: "تحويل Word إلى PDF",
    description:
      "حوّل مستندات Word إلى ملفات PDF بسهولة. شاهد معاينة المستند قبل حفظه على جهازك.",
    privacyTitle: "خصوصيتك محفوظة",
    privacyDescription:
      "تتم قراءة المستند وتجهيزه داخل متصفحك. لا يتم رفع ملفك إلى خادم لمعالجته.",
    uploadTitle: "اسحب ملف Word إلى هنا",
    uploadDescription: "أو اضغط لاختيار ملف من جهازك",
    chooseFile: "اختيار ملف Word",
    fileLimit: "DOCX فقط · الحد الأقصى 100 MB",
    fileInfo: "Microsoft Word",
    changeFile: "تغيير الملف",
    loading: "جاري قراءة وتجهيز مستند Word...",
    loadingHint: "قد يستغرق الأمر وقتاً أطول مع المستندات الكبيرة.",
    readyTitle: "المستند جاهز للتحويل",
    readyDescription: "تمت معاينة المستند بنجاح.",
    previewTitle: "معاينة المستند",
    previewDescription: "هذه معاينة قبل حفظ PDF.",
    saveAsPdf: "حفظ المستند بصيغة PDF",
    printInstructions:
      "عند الضغط سيفتح مربع الطباعة في المتصفح. اختر Save as PDF ثم اضغط Save لحفظ المستند.",
    info: {
      formatting: "تنسيق المستند",
      formattingDescription: "عرض الصور والجداول والتنسيقات المدعومة.",
      fast: "سريع",
      fastDescription: "لا حاجة لرفع الملف إلى سيرفر.",
      privacy: "خصوصية",
      privacyDescription: "تتم المعالجة محلياً في المتصفح.",
    },
    footer: "Sahla — أدواتك الرقمية، بكل سهولة.",
    errors: {
      unsupported:
        "الرجاء اختيار ملف Word بصيغة DOCX. الملفات القديمة DOC غير مدعومة.",
      tooLarge: "حجم الملف كبير جداً. الحد الأقصى 100 MB.",
      previewUnavailable: "تعذر تجهيز مساحة معاينة المستند.",
      readFailed:
        "تعذر قراءة مستند Word. تأكد أن الملف سليم وغير تالف، وأنه بصيغة DOCX.",
    },
  },
  en: {
    dir: "ltr",
    home: "Home",
    title: "Word to PDF",
    description:
      "Convert Word documents to PDF files easily. Preview your document before saving it to your device.",
    privacyTitle: "Your privacy is protected",
    privacyDescription:
      "Your document is read and prepared in your browser. Your file is not uploaded to a server for processing.",
    uploadTitle: "Drag your Word file here",
    uploadDescription: "Or click to choose a file from your device",
    chooseFile: "Choose a Word file",
    fileLimit: "DOCX only · 100 MB maximum",
    fileInfo: "Microsoft Word",
    changeFile: "Change file",
    loading: "Reading and preparing your Word document...",
    loadingHint: "Large documents may take a little longer.",
    readyTitle: "Your document is ready to convert",
    readyDescription: "Your document preview was created successfully.",
    previewTitle: "Document preview",
    previewDescription: "This is a preview before saving as PDF.",
    saveAsPdf: "Save document as PDF",
    printInstructions:
      "The browser print dialog will open. Choose Save as PDF, then click Save to save your document.",
    info: {
      formatting: "Document formatting",
      formattingDescription: "Preview supported images, tables, and formatting.",
      fast: "Fast",
      fastDescription: "No need to upload your file to a server.",
      privacy: "Private",
      privacyDescription: "Processing takes place locally in your browser.",
    },
    footer: "Sahla — Your digital tools, made simple.",
    errors: {
      unsupported:
        "Please choose a Word file in DOCX format. Older DOC files are not supported.",
      tooLarge: "The file is too large. The maximum size is 100 MB.",
      previewUnavailable: "Could not prepare the document preview area.",
      readFailed:
        "Could not read the Word document. Make sure the file is valid, not corrupted, and in DOCX format.",
    },
  },
  fr: {
    dir: "ltr",
    home: "Accueil",
    title: "Word en PDF",
    description:
      "Convertissez facilement vos documents Word en fichiers PDF. Prévisualisez votre document avant de l'enregistrer sur votre appareil.",
    privacyTitle: "Votre confidentialité est protégée",
    privacyDescription:
      "Votre document est lu et préparé dans votre navigateur. Votre fichier n'est pas envoyé à un serveur pour être traité.",
    uploadTitle: "Déposez votre fichier Word ici",
    uploadDescription: "Ou cliquez pour choisir un fichier sur votre appareil",
    chooseFile: "Choisir un fichier Word",
    fileLimit: "DOCX uniquement · 100 Mo maximum",
    fileInfo: "Microsoft Word",
    changeFile: "Changer de fichier",
    loading: "Lecture et préparation de votre document Word...",
    loadingHint: "Les documents volumineux peuvent prendre un peu plus de temps.",
    readyTitle: "Votre document est prêt à être converti",
    readyDescription: "L'aperçu du document a été créé avec succès.",
    previewTitle: "Aperçu du document",
    previewDescription: "Voici un aperçu avant l'enregistrement en PDF.",
    saveAsPdf: "Enregistrer le document en PDF",
    printInstructions:
      "La fenêtre d'impression du navigateur va s'ouvrir. Choisissez Enregistrer au format PDF, puis cliquez sur Enregistrer.",
    info: {
      formatting: "Mise en forme du document",
      formattingDescription: "Aperçu des images, tableaux et mises en forme pris en charge.",
      fast: "Rapide",
      fastDescription: "Aucun envoi de fichier vers un serveur n'est nécessaire.",
      privacy: "Confidentialité",
      privacyDescription: "Le traitement s'effectue localement dans votre navigateur.",
    },
    footer: "Sahla — Vos outils numériques en toute simplicité.",
    errors: {
      unsupported:
        "Veuillez choisir un document Word au format DOCX. Les anciens fichiers DOC ne sont pas pris en charge.",
      tooLarge: "Le fichier est trop volumineux. La taille maximale est de 100 Mo.",
      previewUnavailable: "Impossible de préparer la zone d'aperçu du document.",
      readFailed:
        "Impossible de lire le document Word. Vérifiez que le fichier est valide, non endommagé et au format DOCX.",
    },
  },
};

export default function WordToPdfPage() {
  const [siteLanguage, setSiteLanguage] = useState<SiteLanguage>("ar");
  const [languageReady, setLanguageReady] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const stylesRef = useRef<HTMLDivElement>(null);

  const t = translations[siteLanguage];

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

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;

    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  // Render the selected Word document after React mounts the preview elements.
  useEffect(() => {
    if (!file) return;

    let cancelled = false;

    const renderDocument = async () => {
      const preview = previewRef.current;
      const styles = stylesRef.current;

      if (!preview || !styles) {
        if (!cancelled) {
          setError(t.errors.previewUnavailable);
          setLoading(false);
        }
        return;
      }

      preview.replaceChildren();
      styles.replaceChildren();

      try {
        const { renderAsync } = await import("docx-preview");

        if (cancelled) return;

        await renderAsync(file, preview, styles, {
          className: "docx",
          inWrapper: true,
          hideWrapperOnPrint: false,
          ignoreWidth: false,
          ignoreHeight: false,
          ignoreFonts: false,
          breakPages: true,
          ignoreLastRenderedPageBreak: false,
          renderHeaders: true,
          renderFooters: true,
          renderFootnotes: true,
          renderEndnotes: true,
          useBase64URL: true,
        });

        if (cancelled) return;

        setReady(true);
        setError("");
      } catch (err) {
        console.error("Word preview error:", err);

        if (!cancelled) {
          preview.replaceChildren();
          styles.replaceChildren();
          setReady(false);
          setError(t.errors.readFailed);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void renderDocument();

    return () => {
      cancelled = true;
      previewRef.current?.replaceChildren();
      stylesRef.current?.replaceChildren();
    };
  }, [file, t.errors.previewUnavailable, t.errors.readFailed]);

  // Select a Word document.
  const loadDocument = (selectedFile?: File) => {
    if (!selectedFile) return;

    const isDocx = selectedFile.name.toLowerCase().endsWith(".docx");

    if (!isDocx) {
      setError(t.errors.unsupported);
      return;
    }

    if (selectedFile.size > 100 * 1024 * 1024) {
      setError(t.errors.tooLarge);
      return;
    }

    setError("");
    setReady(false);
    setLoading(true);
    setFile(selectedFile);
  };

  // Open the browser print dialog.
  const saveAsPdf = () => {
    if (!ready || loading) return;
    window.print();
  };

  // Reset the selected document.
  const resetFile = () => {
    setFile(null);
    setReady(false);
    setLoading(false);
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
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
        <header className="mb-12 flex items-center justify-between gap-4 no-print">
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
        <section className="mb-9 text-center no-print">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-3xl">
            📝
          </div>
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
            {t.title}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
            {t.description}
          </p>
        </section>

        {/* PRIVACY */}
        <div className="mb-7 flex items-start gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-4 no-print">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-xl">
            🔒
          </div>
          <div>
            <h3 className="text-sm font-black text-emerald-800">
              {t.privacyTitle}
            </h3>
            <p className="mt-1 text-xs leading-6 text-emerald-700">
              {t.privacyDescription}
            </p>
          </div>
        </div>

        {/* MAIN CARD */}
        <section className="rounded-[2rem] border border-slate-100 bg-white p-5 shadow-xl shadow-slate-200/60 sm:p-9">
          {/* UPLOAD */}
          {!file && (
            <label
              onDragOver={(event) => {
                event.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(event) => {
                event.preventDefault();
                setDragging(false);
                loadDocument(event.dataTransfer.files[0]);
              }}
              className={`flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed px-5 py-14 text-center transition ${
                dragging
                  ? "border-indigo-500 bg-indigo-100"
                  : "border-indigo-200 bg-indigo-50/50 hover:border-indigo-500 hover:bg-indigo-50"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                className="hidden"
                onChange={(event) => {
                  loadDocument(event.target.files?.[0]);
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
              <p className="mt-4 text-xs text-slate-400">{t.fileLimit}</p>
            </label>
          )}

          {/* FILE DETAILS */}
          {file && (
            <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-indigo-100 bg-indigo-50/50 p-4 no-print">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-2xl">
                📄
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-black text-slate-700">
                  {file.name}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {formatSize(file.size)} · {t.fileInfo}
                </p>
              </div>
              <button
                onClick={resetFile}
                disabled={loading}
                className="rounded-xl bg-white px-3 py-2 text-xs font-bold text-red-500 transition hover:bg-red-50 disabled:opacity-40"
              >
                {t.changeFile}
              </button>
            </div>
          )}

          {/* LOADING */}
          {loading && (
            <div className="mt-8 rounded-2xl bg-indigo-50 py-10 text-center no-print">
              <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
              <p className="mt-5 text-sm font-bold text-indigo-700">
                {t.loading}
              </p>
              <p className="mt-2 text-xs text-slate-400">{t.loadingHint}</p>
            </div>
          )}

          {/* ERROR */}
          {error && (
            <div
              role="alert"
              className="mt-6 rounded-xl bg-red-50 p-4 text-sm font-semibold leading-7 text-red-600 no-print"
            >
              {error}
            </div>
          )}

          {/* STATUS */}
          {ready && !loading && (
            <div className="mt-7 flex items-center gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-4 no-print">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xl text-emerald-600">
                ✓
              </div>
              <div>
                <p className="text-sm font-black text-emerald-800">
                  {t.readyTitle}
                </p>
                <p className="mt-1 text-xs text-emerald-700">
                  {t.readyDescription}
                </p>
              </div>
            </div>
          )}

          {/* PREVIEW */}
          {file && (
            <div className="mt-8">
              <div className="mb-4 no-print">
                <h3 className="text-base font-black text-slate-800">
                  {t.previewTitle}
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  {t.previewDescription}
                </p>
              </div>
              <div
                id="word-print-area"
                className="overflow-x-auto rounded-2xl border border-slate-200 bg-slate-100 p-3 sm:p-5"
              >
                <div ref={stylesRef} />
                <div
                  id="word-preview"
                  ref={previewRef}
                  className="mx-auto min-w-0"
                />
              </div>
            </div>
          )}

          {/* SAVE AS PDF */}
          <button
            onClick={saveAsPdf}
            disabled={!ready || loading}
            className="mt-8 flex w-full items-center justify-center gap-3 rounded-2xl bg-indigo-600 py-5 text-base font-black text-white shadow-xl shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none no-print"
          >
            {t.saveAsPdf}
            <span className="text-xl">↓</span>
          </button>
          <p className="mt-5 text-center text-xs leading-7 text-slate-400 no-print">
            {t.printInstructions}
          </p>
        </section>

        {/* INFO */}
        <section className="mt-8 grid gap-4 sm:grid-cols-3 no-print">
          <div className="rounded-2xl border border-slate-100 bg-white p-5 text-center">
            <div className="text-2xl">📑</div>
            <h3 className="mt-3 text-sm font-black">{t.info.formatting}</h3>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              {t.info.formattingDescription}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-white p-5 text-center">
            <div className="text-2xl">⚡</div>
            <h3 className="mt-3 text-sm font-black">{t.info.fast}</h3>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              {t.info.fastDescription}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-white p-5 text-center">
            <div className="text-2xl">🔒</div>
            <h3 className="mt-3 text-sm font-black">{t.info.privacy}</h3>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              {t.info.privacyDescription}
            </p>
          </div>
        </section>

        {/* FOOTER */}
        <div className="mt-8 text-center no-print">
          <p className="text-xs leading-6 text-slate-400">{t.footer}</p>
        </div>
      </div>

      {/* PRINT STYLES */}
      <style>{`
        @media print {
          @page {
            margin: 0;
          }

          html,
          body {
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
          }

          body * {
            visibility: hidden !important;
          }

          #word-print-area,
          #word-print-area * {
            visibility: visible !important;
          }

          #word-print-area {
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            overflow: visible !important;
            border: 0 !important;
            background: #ffffff !important;
          }

          #word-print-area .docx-wrapper {
            padding: 0 !important;
            margin: 0 !important;
            background: #ffffff !important;
          }

          #word-print-area .docx {
            margin: 0 auto !important;
            box-shadow: none !important;
          }

          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `}</style>
    </main>
  );
}
