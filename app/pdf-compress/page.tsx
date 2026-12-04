"use client";

import { useEffect, useRef, useState } from "react";

type CompressionLevel = "strong" | "balanced" | "quality";
type SiteLanguage = "ar" | "en" | "fr";

type CompressionSettings = {
  scale: number;
  quality: number;
};

const MAX_FILE_SIZE = 100 * 1024 * 1024;
const MAX_CANVAS_PIXELS = 45_000_000;

const compressionOptions: Record<CompressionLevel, CompressionSettings> = {
  strong: { scale: 1, quality: 0.55 },
  balanced: { scale: 1.35, quality: 0.72 },
  quality: { scale: 1.8, quality: 0.86 },
};

const translations = {
  ar: {
    backHome: "← الصفحة الرئيسية",
    title: "ضغط ملفات PDF",
    description:
      "قلّل حجم ملفات PDF بسهولة. اختر مستوى الضغط المناسب، ثم حمّل الملف بحجم أصغر.",
    uploadTitle: "اسحب ملف PDF إلى هنا",
    uploadSubtitle: "أو اضغط لاختيار ملف من جهازك",
    choosePdf: "اختيار ملف PDF",
    pdfOnlyLimit: "PDF فقط · الحد الأقصى 100 MB",
    originalSize: "الحجم الأصلي",
    pageCount: "عدد الصفحات",
    removeFile: "حذف الملف",
    previewTitle: "معاينة ملف PDF",
    compressionSettings: "إعدادات الضغط",
    settingsDescription: "اختر التوازن المناسب بين حجم الملف ووضوح الصفحات.",
    levels: {
      strong: {
        label: "ضغط قوي",
        description: "حجم أصغر، مع انخفاض ملحوظ في دقة الصفحات.",
      },
      balanced: {
        label: "ضغط متوازن",
        description: "توازن مناسب بين حجم الملف ووضوح الصفحات.",
      },
      quality: {
        label: "جودة عالية",
        description: "يحافظ على وضوح أفضل، لكن قد يكون حجم الملف أكبر.",
      },
    },
    importantNoteTitle: "ملاحظة مهمة حول طريقة الضغط",
    importantNote:
      "لتقليل الحجم، تتم إعادة إنشاء صفحات PDF كصور. لذلك قد لا تتمكن من تحديد النص أو البحث داخله بعد الضغط، وقد لا تنتقل الروابط والنماذج التفاعلية إلى الملف الجديد.",
    preparingEngine: "تهيئة محرك معالجة PDF...",
    readingPdf: "جاري قراءة ملف PDF...",
    processingPage: (current: number, total: number) =>
      `جاري ضغط الصفحة ${current} من ${total}...`,
    preparingOutput: "جاري تجهيز الملف المضغوط...",
    completedStatus: "اكتملت عملية الضغط بنجاح.",
    processingPdf: "جاري ضغط ملف PDF...",
    readyPdf: "تم تجهيز ملف PDF!",
    newSize: "الحجم الجديد",
    downloadCompressed: "تحميل ملف PDF المضغوط ↓",
    savingMessage: (percentage: string) =>
      `وفّرت ${percentage}% من الحجم الأصلي.`,
    smallerBy: (percentage: string) =>
      `تم تقليل حجم الملف بنسبة ${percentage}%.`,
    largerBy: (percentage: string) =>
      `زاد حجم الملف بنسبة ${percentage}%. جرّب مستوى ضغط أقوى.`,
    unchanged: "لم يتغير حجم الملف تقريباً.",
    errors: {
      invalidPdf: "الرجاء اختيار ملف PDF صالح.",
      emptyFile: "الملف فارغ، اختر ملف PDF آخر.",
      tooLarge: "حجم الملف يتجاوز 100 ميغابايت. اختر ملفاً أصغر.",
      noPages: "لم يتم العثور على صفحات داخل ملف PDF.",
      pageTooLarge: (page: number, level: string) =>
        `أبعاد الصفحة ${page} كبيرة جداً لهذا المستوى. اختر «${level}» أو جرّب ملفاً أصغر.`,
      canvasUnavailable: "تعذر تجهيز مساحة معالجة صفحات PDF.",
      outputFailed: "تعذر إنشاء ملف PDF الناتج.",
      generic: "حدث خطأ أثناء ضغط ملف PDF.",
      engineLoad:
        "تعذر تحميل محرك معالجة PDF. تأكد من اتصال الإنترنت ثم أعد المحاولة. ملفك نفسه لا يتم رفعه إلى خادم.",
      password:
        "هذا الملف محمي بكلمة مرور. أزل الحماية أولاً ثم أعد المحاولة.",
      damaged:
        "تعذر ضغط الملف. تأكد أن ملف PDF سليم وغير تالف أو محمي بكلمة مرور.",
    },
    privacy:
      "🔒 تتم معالجة محتوى الملف داخل متصفحك ولا يتم رفع ملفك إلى خادم الموقع. يلزم اتصال بالإنترنت لتحميل محرك PDF.js عند أول استخدام.",
    footer: "Sahla — أدواتك الرقمية، بكل سهولة.",
  },
  en: {
    backHome: "← Home",
    title: "Compress PDF files",
    description:
      "Reduce the size of your PDF files with ease. Choose a compression level, then download a smaller file.",
    uploadTitle: "Drop your PDF file here",
    uploadSubtitle: "Or click to choose a file from your device",
    choosePdf: "Choose PDF file",
    pdfOnlyLimit: "PDF only · Maximum 100 MB",
    originalSize: "Original size",
    pageCount: "Pages",
    removeFile: "Remove file",
    previewTitle: "PDF preview",
    compressionSettings: "Compression settings",
    settingsDescription:
      "Choose the right balance between file size and page clarity.",
    levels: {
      strong: {
        label: "Strong compression",
        description: "Smaller file size, with a noticeable reduction in page detail.",
      },
      balanced: {
        label: "Balanced compression",
        description: "A good balance between file size and page clarity.",
      },
      quality: {
        label: "High quality",
        description: "Preserves more detail, but the resulting file may be larger.",
      },
    },
    importantNoteTitle: "Important note about compression",
    importantNote:
      "To reduce the file size, PDF pages are recreated as images. You may no longer be able to select or search text after compression, and links or interactive forms may not be retained in the new file.",
    preparingEngine: "Preparing the PDF processing engine...",
    readingPdf: "Reading PDF file...",
    processingPage: (current: number, total: number) =>
      `Compressing page ${current} of ${total}...`,
    preparingOutput: "Preparing the compressed file...",
    completedStatus: "Compression completed successfully.",
    processingPdf: "Compressing PDF file...",
    readyPdf: "Your PDF is ready!",
    newSize: "New size",
    downloadCompressed: "Download compressed PDF ↓",
    savingMessage: (percentage: string) =>
      `You saved ${percentage}% of the original file size.`,
    smallerBy: (percentage: string) =>
      `The file size was reduced by ${percentage}%.`,
    largerBy: (percentage: string) =>
      `The file size increased by ${percentage}%. Try a stronger compression level.`,
    unchanged: "The file size stayed almost the same.",
    errors: {
      invalidPdf: "Please choose a valid PDF file.",
      emptyFile: "The file is empty. Please choose another PDF file.",
      tooLarge: "The file exceeds 100 MB. Please choose a smaller file.",
      noPages: "No pages were found in this PDF file.",
      pageTooLarge: (page: number, level: string) =>
        `Page ${page} is too large for this compression level. Choose “${level}” or try a smaller file.`,
      canvasUnavailable: "Could not prepare the PDF page processing area.",
      outputFailed: "Could not create the compressed PDF file.",
      generic: "An error occurred while compressing the PDF file.",
      engineLoad:
        "Could not load the PDF processing engine. Check your internet connection and try again. Your file is not uploaded to a server.",
      password:
        "This file is password-protected. Remove the protection and try again.",
      damaged:
        "Could not compress this file. Make sure the PDF is valid, undamaged, and not password-protected.",
    },
    privacy:
      "🔒 Your file is processed in your browser and is never uploaded to the site server. An internet connection is required to load PDF.js the first time.",
    footer: "Sahla — Your digital tools, made simple.",
  },
  fr: {
    backHome: "← Accueil",
    title: "Compresser des fichiers PDF",
    description:
      "Réduisez facilement la taille de vos fichiers PDF. Choisissez un niveau de compression, puis téléchargez un fichier plus léger.",
    uploadTitle: "Déposez votre fichier PDF ici",
    uploadSubtitle: "Ou cliquez pour choisir un fichier sur votre appareil",
    choosePdf: "Choisir un fichier PDF",
    pdfOnlyLimit: "PDF uniquement · 100 Mo maximum",
    originalSize: "Taille d’origine",
    pageCount: "Pages",
    removeFile: "Supprimer le fichier",
    previewTitle: "Aperçu du PDF",
    compressionSettings: "Paramètres de compression",
    settingsDescription:
      "Choisissez le bon équilibre entre la taille du fichier et la netteté des pages.",
    levels: {
      strong: {
        label: "Compression forte",
        description: "Fichier plus léger, avec une réduction notable des détails des pages.",
      },
      balanced: {
        label: "Compression équilibrée",
        description: "Un bon équilibre entre la taille du fichier et la netteté des pages.",
      },
      quality: {
        label: "Haute qualité",
        description: "Préserve davantage de détails, mais le fichier obtenu peut être plus volumineux.",
      },
    },
    importantNoteTitle: "Remarque importante sur la compression",
    importantNote:
      "Pour réduire la taille du fichier, les pages PDF sont recréées sous forme d’images. Après la compression, le texte peut ne plus être sélectionnable ni consultable, et les liens ou formulaires interactifs peuvent ne pas être conservés.",
    preparingEngine: "Préparation du moteur de traitement PDF...",
    readingPdf: "Lecture du fichier PDF...",
    processingPage: (current: number, total: number) =>
      `Compression de la page ${current} sur ${total}...`,
    preparingOutput: "Préparation du fichier compressé...",
    completedStatus: "Compression terminée avec succès.",
    processingPdf: "Compression du fichier PDF...",
    readyPdf: "Votre PDF est prêt !",
    newSize: "Nouvelle taille",
    downloadCompressed: "Télécharger le PDF compressé ↓",
    savingMessage: (percentage: string) =>
      `Vous avez économisé ${percentage} % de la taille initiale.`,
    smallerBy: (percentage: string) =>
      `La taille du fichier a été réduite de ${percentage} %.`,
    largerBy: (percentage: string) =>
      `La taille du fichier a augmenté de ${percentage} %. Essayez un niveau de compression plus fort.`,
    unchanged: "La taille du fichier est presque inchangée.",
    errors: {
      invalidPdf: "Veuillez choisir un fichier PDF valide.",
      emptyFile: "Le fichier est vide. Veuillez choisir un autre fichier PDF.",
      tooLarge: "Le fichier dépasse 100 Mo. Veuillez choisir un fichier plus petit.",
      noPages: "Aucune page n’a été trouvée dans ce fichier PDF.",
      pageTooLarge: (page: number, level: string) =>
        `La page ${page} est trop volumineuse pour ce niveau. Choisissez « ${level} » ou essayez un fichier plus petit.`,
      canvasUnavailable: "Impossible de préparer l’espace de traitement des pages PDF.",
      outputFailed: "Impossible de créer le fichier PDF compressé.",
      generic: "Une erreur s’est produite lors de la compression du PDF.",
      engineLoad:
        "Impossible de charger le moteur de traitement PDF. Vérifiez votre connexion Internet et réessayez. Votre fichier n’est pas envoyé à un serveur.",
      password:
        "Ce fichier est protégé par un mot de passe. Supprimez la protection, puis réessayez.",
      damaged:
        "Impossible de compresser ce fichier. Vérifiez que le PDF est valide, intact et non protégé par un mot de passe.",
    },
    privacy:
      "🔒 Votre fichier est traité dans votre navigateur et n’est jamais envoyé au serveur du site. Une connexion Internet est nécessaire pour charger PDF.js lors de la première utilisation.",
    footer: "Sahla — Vos outils numériques, en toute simplicité.",
  },
} as const;

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getCompressionMessage(
  originalSize: number,
  compressedSize: number,
  language: SiteLanguage
) {
  const t = translations[language];
  const difference = originalSize - compressedSize;
  const percentage = Math.abs((difference / originalSize) * 100).toFixed(1);

  if (difference > 0) return t.smallerBy(percentage);
  if (difference < 0) return t.largerBy(percentage);
  return t.unchanged;
}

export default function CompressPdfPage() {
  const [siteLanguage, setSiteLanguage] = useState<SiteLanguage | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [level, setLevel] = useState<CompressionLevel>("balanced");
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [statusText, setStatusText] = useState("");
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);
  const processingRef = useRef(false);

  // Read the language selected on the homepage. Do not overwrite localStorage here:
  // the homepage owns the saved preference, and this page only consumes it.
  useEffect(() => {
    let savedLanguage: string | null = null;
    try {
      savedLanguage = window.localStorage.getItem("sahla-lang");
    } catch {
      // Use Arabic as the fallback when storage is unavailable.
    }

    setSiteLanguage(
      savedLanguage === "en" || savedLanguage === "fr" ? savedLanguage : "ar"
    );
  }, []);

  // Keep the document language and direction aligned with the selected site language.
  useEffect(() => {
    if (!siteLanguage) return;

    const root = document.documentElement;
    const previousLang = root.lang;
    const previousDir = root.dir;

    root.lang = siteLanguage;
    root.dir = siteLanguage === "ar" ? "rtl" : "ltr";

    return () => {
      root.lang = previousLang;
      root.dir = previousDir;
    };
  }, [siteLanguage]);

  // Revoke temporary file URLs when they are replaced or the page is closed.
  useEffect(() => {
    return () => {
      if (fileUrl) URL.revokeObjectURL(fileUrl);
    };
  }, [fileUrl]);

  useEffect(() => {
    return () => {
      if (resultUrl) URL.revokeObjectURL(resultUrl);
    };
  }, [resultUrl]);

  const language = siteLanguage ?? "ar";
  const t = translations[language];

  const addFile = (selectedFile?: File) => {
    if (!selectedFile || processingRef.current) return;

    const isPdf =
      selectedFile.type === "application/pdf" ||
      selectedFile.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      setError(t.errors.invalidPdf);
      return;
    }

    if (selectedFile.size === 0) {
      setError(t.errors.emptyFile);
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError(t.errors.tooLarge);
      return;
    }

    setFile(selectedFile);
    setFileUrl(URL.createObjectURL(selectedFile));
    setResultUrl(null);
    setResultBlob(null);
    setProgress(0);
    setTotalPages(0);
    setStatusText("");
    setSuccessMessage("");
    setError("");
  };

  const clearFile = () => {
    if (processingRef.current) return;
    setFile(null);
    setFileUrl(null);
    setResultUrl(null);
    setResultBlob(null);
    setProgress(0);
    setTotalPages(0);
    setStatusText("");
    setSuccessMessage("");
    setError("");
    if (inputRef.current) inputRef.current.value = "";
  };

  const changeLevel = (newLevel: CompressionLevel) => {
    setLevel(newLevel);
    setResultUrl(null);
    setResultBlob(null);
    setSuccessMessage("");
    setError("");
  };

  const compressPdf = async () => {
    if (!file || processingRef.current) return;

    processingRef.current = true;
    setProcessing(true);
    setProgress(0);
    setTotalPages(0);
    setStatusText(t.preparingEngine);
    setError("");
    setSuccessMessage("");
    setResultUrl(null);
    setResultBlob(null);

    let destroyLoadingTask: (() => Promise<void>) | null = null;

    try {
      // Load PDF.js only in the browser and match the worker to the installed version.
      const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
      const { jsPDF } = await import("jspdf");

      pdfjs.GlobalWorkerOptions.workerSrc =
        `https://unpkg.com/pdfjs-dist@${pdfjs.version}/legacy/build/pdf.worker.min.mjs`;

      setStatusText(t.readingPdf);
      const buffer = await file.arrayBuffer();
      const task = pdfjs.getDocument({ data: new Uint8Array(buffer) });
      destroyLoadingTask = () => task.destroy();

      const loadedDocument = await task.promise;
      const pages = loadedDocument.numPages;
      setTotalPages(pages);

      if (!pages || pages < 1) {
        throw new Error(t.errors.noPages);
      }

      const settings = compressionOptions[level];
      let outputPdf: InstanceType<typeof jsPDF> | null = null;

      for (let pageNumber = 1; pageNumber <= pages; pageNumber++) {
        setStatusText(t.processingPage(pageNumber, pages));

        const page = await loadedDocument.getPage(pageNumber);
        const baseViewport = page.getViewport({ scale: 1 });
        const renderViewport = page.getViewport({ scale: settings.scale });

        const canvas = document.createElement("canvas");
        canvas.width = Math.ceil(renderViewport.width);
        canvas.height = Math.ceil(renderViewport.height);

        if (canvas.width * canvas.height > MAX_CANVAS_PIXELS) {
          canvas.width = 0;
          canvas.height = 0;
          throw new Error(
            t.errors.pageTooLarge(pageNumber, t.levels.strong.label)
          );
        }

        const context = canvas.getContext("2d", { alpha: false });
        if (!context) {
          throw new Error(t.errors.canvasUnavailable);
        }

        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, canvas.width, canvas.height);

        await page.render({
          canvas,
          canvasContext: context,
          viewport: renderViewport,
        }).promise;

        const imageData = canvas.toDataURL("image/jpeg", settings.quality);
        const pageWidth = baseViewport.width;
        const pageHeight = baseViewport.height;
        const orientation = pageWidth > pageHeight ? "landscape" : "portrait";

        if (!outputPdf) {
          outputPdf = new jsPDF({
            orientation,
            unit: "pt",
            format: [pageWidth, pageHeight],
            compress: true,
            putOnlyUsedFonts: true,
          });
        } else {
          outputPdf.addPage([pageWidth, pageHeight], orientation);
        }

        outputPdf.addImage(
          imageData,
          "JPEG",
          0,
          0,
          pageWidth,
          pageHeight,
          `page-${pageNumber}`,
          "FAST"
        );

        canvas.width = 0;
        canvas.height = 0;
        page.cleanup();
        setProgress(pageNumber);
      }

      if (!outputPdf) {
        throw new Error(t.errors.outputFailed);
      }

      setStatusText(t.preparingOutput);
      const compressedBlob = outputPdf.output("blob");
      const compressedUrl = URL.createObjectURL(compressedBlob);

      setResultBlob(compressedBlob);
      setResultUrl(compressedUrl);
      setSuccessMessage(
        getCompressionMessage(file.size, compressedBlob.size, language)
      );
      setStatusText(t.completedStatus);
    } catch (err) {
      console.error("PDF compression error:", err);
      const message = err instanceof Error ? err.message : "";

      if (/worker|fetch|network|load/i.test(message)) {
        setError(t.errors.engineLoad);
      } else if (/password|encrypted/i.test(message)) {
        setError(t.errors.password);
      } else if (
        message === t.errors.noPages ||
        message === t.errors.canvasUnavailable ||
        message === t.errors.outputFailed ||
        message.startsWith("أبعاد الصفحة") ||
        message.startsWith("Page ") ||
        message.startsWith("La page ")
      ) {
        setError(message);
      } else {
        setError(t.errors.damaged);
      }
      setStatusText("");
    } finally {
      try {
        if (destroyLoadingTask) await destroyLoadingTask();
      } catch {
        // Ignore cleanup errors after processing has finished.
      }
      processingRef.current = false;
      setProcessing(false);
    }
  };

  const downloadPdf = () => {
    if (!resultUrl || !file) return;

    const originalName = file.name.replace(/\.pdf$/i, "");
    const link = document.createElement("a");
    link.href = resultUrl;
    link.download = `${originalName}-compressed.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const savingPercent =
    file && resultBlob
      ? ((file.size - resultBlob.size) / file.size) * 100
      : 0;

  // Avoid briefly rendering Arabic before the saved homepage language is read.
  if (!siteLanguage) {
    return (
      <main className="min-h-screen bg-[#f7f8fc] px-4 py-8" aria-busy="true">
        <div className="mx-auto max-w-5xl">
          <div className="flex min-h-40 items-center justify-center">
            <span className="h-7 w-7 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-600" />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main
      dir={language === "ar" ? "rtl" : "ltr"}
      className="min-h-screen bg-[#f7f8fc] px-4 py-8 text-slate-800 sm:px-6"
      style={{ fontFamily: "Arial, Tahoma, sans-serif" }}
    >
      <div className="mx-auto max-w-5xl">
        {/* HEADER */}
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

        {/* TITLE */}
        <section className="mb-9 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-3xl">
            🗜️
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
          {/* UPLOAD ZONE */}
          {!file ? (
            <label
              onDragOver={(event) => {
                event.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(event) => {
                event.preventDefault();
                setDragging(false);
                addFile(event.dataTransfer.files?.[0]);
              }}
              className={`flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed px-5 py-12 text-center transition sm:py-16 ${
                dragging
                  ? "border-indigo-500 bg-indigo-100"
                  : "border-indigo-200 bg-indigo-50/50 hover:border-indigo-500 hover:bg-indigo-50"
              }`}
            >
              <input
                ref={inputRef}
                type="file"
                accept="application/pdf,.pdf"
                disabled={processing}
                className="hidden"
                onChange={(event) => {
                  addFile(event.target.files?.[0]);
                  event.target.value = "";
                }}
              />
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl shadow-md">
                📄
              </div>
              <h2 className="text-lg font-black">{t.uploadTitle}</h2>
              <p className="mt-2 text-sm text-slate-400">{t.uploadSubtitle}</p>
              <span className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200">
                {t.choosePdf}
              </span>
              <p className="mt-4 text-xs text-slate-400">{t.pdfOnlyLimit}</p>
            </label>
          ) : (
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-3xl">
                  📕
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-black text-slate-700">
                    {file.name}
                  </p>
                  <p className="mt-2 text-xs text-slate-400">
                    {t.originalSize}: {formatSize(file.size)}
                  </p>
                  {totalPages > 0 && (
                    <p className="mt-1 text-xs font-bold text-indigo-600">
                      {t.pageCount}: {totalPages}
                    </p>
                  )}
                </div>
                <button
                  onClick={clearFile}
                  disabled={processing}
                  aria-label={t.removeFile}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-lg text-red-500 transition hover:bg-red-100 disabled:opacity-30"
                >
                  ×
                </button>
              </div>
              {fileUrl && (
                <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
                  <iframe src={fileUrl} title={t.previewTitle} className="h-64 w-full" />
                </div>
              )}
            </div>
          )}

          {/* COMPRESSION SETTINGS */}
          <div className="mt-8 rounded-2xl border border-slate-100 bg-slate-50 p-5 sm:p-6">
            <h3 className="text-base font-black text-slate-800">
              {t.compressionSettings}
            </h3>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              {t.settingsDescription}
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {(
                Object.entries(compressionOptions) as [
                  CompressionLevel,
                  CompressionSettings,
                ][]
              ).map(([key]) => (
                <button
                  key={key}
                  type="button"
                  disabled={processing}
                  onClick={() => changeLevel(key)}
                  className={`rounded-2xl border p-4 text-start transition disabled:cursor-not-allowed disabled:opacity-50 ${
                    level === key
                      ? "border-indigo-500 bg-indigo-50 ring-2 ring-indigo-100"
                      : "border-slate-200 bg-white hover:border-indigo-300"
                  }`}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-sm font-black text-slate-700">
                      {t.levels[key].label}
                    </span>
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full border text-xs ${
                        level === key
                          ? "border-indigo-600 bg-indigo-600 text-white"
                          : "border-slate-300 bg-white text-transparent"
                      }`}
                    >
                      ✓
                    </span>
                  </span>
                  <span className="mt-3 block text-xs leading-5 text-slate-400">
                    {t.levels[key].description}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* IMPORTANT NOTE */}
          <div className="mt-6 rounded-xl border border-amber-100 bg-amber-50 p-4">
            <p className="text-xs font-black text-amber-800">
              {t.importantNoteTitle}
            </p>
            <p className="mt-2 text-xs leading-6 text-amber-700">
              {t.importantNote}
            </p>
          </div>

          {/* PROGRESS */}
          {processing && (
            <div className="mt-7 rounded-2xl bg-indigo-50 p-5">
              <div className="mb-3 flex flex-wrap justify-between gap-2 text-xs font-bold text-indigo-700">
                <span>{statusText || t.processingPdf}</span>
                <span>{totalPages > 0 ? `${progress} / ${totalPages}` : "..."}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-indigo-100">
                <div
                  className="h-full rounded-full bg-indigo-600 transition-all duration-300"
                  style={{
                    width:
                      totalPages > 0
                        ? `${(progress / totalPages) * 100}%`
                        : "8%",
                  }}
                />
              </div>
            </div>
          )}

          {/* RESULT SUMMARY */}
          {resultBlob && file && resultUrl && (
            <div className="mt-7 rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
              <h3 className="font-black text-emerald-800">{t.readyPdf}</h3>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-white p-4">
                  <p className="text-xs text-slate-400">{t.originalSize}</p>
                  <p className="mt-2 text-lg font-black text-slate-700">
                    {formatSize(file.size)}
                  </p>
                </div>
                <div className="rounded-xl bg-white p-4">
                  <p className="text-xs text-slate-400">{t.newSize}</p>
                  <p className="mt-2 text-lg font-black text-emerald-700">
                    {formatSize(resultBlob.size)}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-center text-xs font-bold leading-6 text-emerald-700">
                {successMessage}
              </p>
              {savingPercent > 0 && (
                <p className="mt-1 text-center text-xs text-emerald-600">
                  {t.savingMessage(savingPercent.toFixed(1))}
                </p>
              )}
              <button
                onClick={downloadPdf}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-4 text-sm font-black text-white transition hover:bg-emerald-700"
              >
                {t.downloadCompressed}
              </button>
            </div>
          )}

          {/* ERROR */}
          {error && (
            <div
              role="alert"
              className="mt-5 rounded-xl bg-red-50 p-4 text-sm font-semibold leading-6 text-red-600"
            >
              {error}
            </div>
          )}

          {/* MAIN BUTTON */}
          <button
            onClick={compressPdf}
            disabled={!file || processing}
            className="mt-7 flex w-full items-center justify-center gap-3 rounded-2xl bg-indigo-600 py-5 text-base font-black text-white shadow-xl shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
          >
            {processing ? (
              <>
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                {t.processingPdf}
              </>
            ) : (
              <>
                {t.title}
                <span className="text-xl">✦</span>
              </>
            )}
          </button>

          <p className="mt-5 text-center text-xs leading-6 text-slate-400">
            {t.privacy}
          </p>
        </section>

        {/* FOOTER */}
        <div className="mt-8 text-center">
          <p className="text-xs leading-6 text-slate-400">{t.footer}</p>
        </div>
      </div>
    </main>
  );
}
