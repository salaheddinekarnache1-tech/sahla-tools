"use client";

import { useEffect, useRef, useState } from "react";

type Lang = "ar" | "en" | "fr";
type OutputFormat = "webp" | "jpeg";

type ImageItem = {
  id: string;
  file: File;
  preview: string;
  compressedBlob: Blob | null;
  compressedUrl: string | null;
  status: "idle" | "compressing" | "done" | "error";
  error?: string;
};

const translations = {
  ar: {
    dir: "rtl",
    backHome: "الصفحة الرئيسية",
    title: "ضغط الصور مجاناً",
    description: "قلّل حجم صورك بسهولة مع التحكم في الجودة. اضغط صورك وحمّل النسخ الجديدة مباشرة من متصفحك.",
    uploadTitle: "اسحب صورك إلى هنا",
    uploadSubtitle: "أو اضغط لاختيار الصور من جهازك",
    chooseImages: "اختيار الصور",
    settings: "إعدادات الضغط",
    quality: "جودة الصورة",
    smallerSize: "حجم أصغر",
    higherQuality: "جودة أعلى",
    outputFormat: "صيغة الصورة الناتجة",
    webpOption: "WebP - حجم أصغر ويدعم الشفافية",
    jpegOption: "JPG - توافق واسع مع الأجهزة",
    resizeNote: "يتم تصغير الصور الكبيرة جداً إلى حد أقصى 2400 بكسل، ثم ضغطها بالجودة والصيغة التي تختارها.",
    selectedImages: "الصور المختارة",
    deleteAll: "حذف الكل",
    noImages: "لم تختر أي صور بعد",
    originalSize: "الحجم الأصلي:",
    compressingImage: "جاري ضغط الصورة...",
    newSize: "الحجم الجديد:",
    reducedBy: "تم تقليل الحجم بنسبة",
    increasedBy: "زاد الحجم بنسبة",
    deleteImage: "حذف الصورة",
    compressedPreview: "معاينة الصورة المضغوطة",
    downloadImage: "تحميل الصورة ↓",
    progress: "جاري ضغط الصور...",
    completed: "اكتمل ضغط الصور بنجاح!",
    beforeCompression: "الحجم قبل الضغط",
    afterCompression: "الحجم بعد الضغط",
    savedSpace: "نسبة توفير الحجم",
    compressAll: "ضغط جميع الصور",
    privacy: "🔒 تتم معالجة صورك داخل متصفحك ولا يتم رفعها إلى خادم الموقع.",
    footer: "Sahla — أدواتك الرقمية، بكل سهولة.",
    invalidImages: "الرجاء اختيار صور JPG أو PNG أو WebP.",
    unsupportedIgnored: "تم تجاهل الملفات التي ليست صوراً مدعومة.",
    imageReadFailed: "تعذرت قراءة الصورة.",
    prepareFailed: "تعذر تجهيز الصورة للضغط.",
    formatUnsupported: "صيغة الصورة المطلوبة غير مدعومة في متصفحك.",
    compressFailed: "تعذر ضغط الصورة.",
    unexpectedError: "حدث خطأ أثناء الضغط.",
    failedCount: "تعذر ضغط {count} من الصور. حاول استخدام صور أصغر.",
    fileTypeLabel: "لغة الصفحة",
  },
  en: {
    dir: "ltr",
    backHome: "Home page",
    title: "Compress Images for Free",
    description: "Reduce your image file sizes while controlling quality. Compress your images and download the new versions directly in your browser.",
    uploadTitle: "Drag your images here",
    uploadSubtitle: "Or click to choose images from your device",
    chooseImages: "Choose images",
    settings: "Compression settings",
    quality: "Image quality",
    smallerSize: "Smaller file",
    higherQuality: "Higher quality",
    outputFormat: "Output image format",
    webpOption: "WebP - Smaller file size and transparency support",
    jpegOption: "JPG - Broad device compatibility",
    resizeNote: "Very large images are resized to a maximum dimension of 2400 pixels, then compressed using your selected quality and format.",
    selectedImages: "Selected images",
    deleteAll: "Remove all",
    noImages: "You haven't selected any images yet",
    originalSize: "Original size:",
    compressingImage: "Compressing image...",
    newSize: "New size:",
    reducedBy: "File size reduced by",
    increasedBy: "File size increased by",
    deleteImage: "Remove image",
    compressedPreview: "Compressed image preview",
    downloadImage: "Download image ↓",
    progress: "Compressing images...",
    completed: "Images compressed successfully!",
    beforeCompression: "Before compression",
    afterCompression: "After compression",
    savedSpace: "Space saved",
    compressAll: "Compress all images",
    privacy: "🔒 Your images are processed in your browser and are never uploaded to the website's server.",
    footer: "Sahla — Your digital tools, made simple.",
    invalidImages: "Please choose JPG, PNG, or WebP images.",
    unsupportedIgnored: "Unsupported files were skipped.",
    imageReadFailed: "Could not read the image.",
    prepareFailed: "Could not prepare the image for compression.",
    formatUnsupported: "Your browser does not support the selected image format.",
    compressFailed: "Could not compress the image.",
    unexpectedError: "An error occurred while compressing the image.",
    failedCount: "Could not compress {count} image(s). Try using smaller images.",
    fileTypeLabel: "Page language",
  },
  fr: {
    dir: "ltr",
    backHome: "Page d’accueil",
    title: "Compresser des images gratuitement",
    description: "Réduisez la taille de vos images tout en contrôlant leur qualité. Compressez vos images et téléchargez les nouvelles versions directement depuis votre navigateur.",
    uploadTitle: "Glissez vos images ici",
    uploadSubtitle: "Ou cliquez pour choisir des images sur votre appareil",
    chooseImages: "Choisir des images",
    settings: "Paramètres de compression",
    quality: "Qualité de l’image",
    smallerSize: "Fichier plus léger",
    higherQuality: "Meilleure qualité",
    outputFormat: "Format de l’image de sortie",
    webpOption: "WebP - Fichier plus léger et prise en charge de la transparence",
    jpegOption: "JPG - Compatible avec de nombreux appareils",
    resizeNote: "Les images très grandes sont redimensionnées à une dimension maximale de 2400 pixels, puis compressées selon la qualité et le format choisis.",
    selectedImages: "Images sélectionnées",
    deleteAll: "Tout supprimer",
    noImages: "Vous n’avez pas encore sélectionné d’images",
    originalSize: "Taille d’origine :",
    compressingImage: "Compression de l’image...",
    newSize: "Nouvelle taille :",
    reducedBy: "Taille réduite de",
    increasedBy: "Taille augmentée de",
    deleteImage: "Supprimer l’image",
    compressedPreview: "Aperçu de l’image compressée",
    downloadImage: "Télécharger l’image ↓",
    progress: "Compression des images...",
    completed: "Les images ont été compressées avec succès !",
    beforeCompression: "Avant compression",
    afterCompression: "Après compression",
    savedSpace: "Espace économisé",
    compressAll: "Compresser toutes les images",
    privacy: "🔒 Vos images sont traitées dans votre navigateur et ne sont jamais envoyées au serveur du site.",
    footer: "Sahla — Vos outils numériques en toute simplicité.",
    invalidImages: "Veuillez choisir des images JPG, PNG ou WebP.",
    unsupportedIgnored: "Les fichiers non pris en charge ont été ignorés.",
    imageReadFailed: "Impossible de lire l’image.",
    prepareFailed: "Impossible de préparer l’image pour la compression.",
    formatUnsupported: "Votre navigateur ne prend pas en charge le format d’image sélectionné.",
    compressFailed: "Impossible de compresser l’image.",
    unexpectedError: "Une erreur est survenue pendant la compression.",
    failedCount: "Impossible de compresser {count} image(s). Essayez avec des images plus petites.",
    fileTypeLabel: "Langue de la page",
  },
} as const;

function isLang(value: string | null): value is Lang {
  return value === "ar" || value === "en" || value === "fr";
}

export default function CompressImagesPage() {
  const [lang, setLang] = useState<Lang>("ar");
  const [languageReady, setLanguageReady] = useState(false);
  const [images, setImages] = useState<ImageItem[]>([]);
  const [quality, setQuality] = useState(75);
  const [format, setFormat] = useState<OutputFormat>("webp");
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  const objectUrls = useRef<string[]>([]);
  const t = translations[lang];

  // Read the language selected on the home page.
  useEffect(() => {
    try {
      const savedLanguage = localStorage.getItem("sahla-lang");
      if (isLang(savedLanguage)) {
        setLang(savedLanguage);
      }
    } catch {
      // Keep Arabic as the default if localStorage is unavailable.
    }

    setLanguageReady(true);
  }, []);

  // Keep the document direction and saved language in sync on this page too.
  useEffect(() => {
    if (!languageReady) return;

    document.documentElement.lang = lang;
    document.documentElement.dir = translations[lang].dir;

    try {
      localStorage.setItem("sahla-lang", lang);
    } catch {
      // The page can still work when localStorage is unavailable.
    }
  }, [lang, languageReady]);

  // Clean up temporary image URLs when leaving the page.
  useEffect(() => {
    return () => {
      objectUrls.current.forEach((url) => URL.revokeObjectURL(url));
      objectUrls.current = [];
    };
  }, []);

  const createManagedUrl = (blob: Blob) => {
    const url = URL.createObjectURL(blob);
    objectUrls.current.push(url);
    return url;
  };

  const releaseUrl = (url: string) => {
    URL.revokeObjectURL(url);
    objectUrls.current = objectUrls.current.filter(
      (savedUrl) => savedUrl !== url
    );
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const addImages = (incoming: FileList | File[]) => {
    const selected = Array.from(incoming);

    const valid = selected.filter((file) => {
      const extension = file.name.split(".").pop()?.toLowerCase();
      return (
        ["jpg", "jpeg", "png", "webp"].includes(extension || "") ||
        ["image/jpeg", "image/png", "image/webp"].includes(file.type)
      );
    });

    if (valid.length === 0) {
      setError(t.invalidImages);
      return;
    }

    setError("");

    const newItems: ImageItem[] = valid.map((file) => {
      const preview = createManagedUrl(file);
      return {
        id: `${file.name}-${file.size}-${file.lastModified}-${Math.random()}`,
        file,
        preview,
        compressedBlob: null,
        compressedUrl: null,
        status: "idle",
      };
    });

    setImages((current) => [...current, ...newItems]);

    if (valid.length < selected.length) {
      setError(t.unsupportedIgnored);
    }
  };

  // Clear previous compression results.
  const clearResults = () => {
    images.forEach((item) => {
      if (item.compressedUrl) releaseUrl(item.compressedUrl);
    });

    setImages((current) =>
      current.map((item) => ({
        ...item,
        compressedBlob: null,
        compressedUrl: null,
        status: "idle",
        error: undefined,
      }))
    );
  };

  const updateQuality = (value: number) => {
    clearResults();
    setQuality(value);
    setError("");
  };

  const updateFormat = (value: OutputFormat) => {
    clearResults();
    setFormat(value);
    setError("");
  };

  const removeImage = (id: string) => {
    const removed = images.find((item) => item.id === id);

    if (removed) {
      releaseUrl(removed.preview);
      if (removed.compressedUrl) releaseUrl(removed.compressedUrl);
    }

    setImages((current) => current.filter((item) => item.id !== id));
    setError("");
  };

  const clearImages = () => {
    images.forEach((item) => {
      releaseUrl(item.preview);
      if (item.compressedUrl) releaseUrl(item.compressedUrl);
    });

    setImages([]);
    setProgress(0);
    setError("");
  };

  // Compress one image using the browser Canvas API.
  const compressImage = async (
    file: File,
    selectedQuality: number,
    selectedFormat: OutputFormat
  ): Promise<Blob> => {
    const imageUrl = URL.createObjectURL(file);

    try {
      const image = await new Promise<HTMLImageElement>((resolve, reject) => {
        const element = new Image();
        element.onload = () => resolve(element);
        element.onerror = () => reject(new Error(t.imageReadFailed));
        element.src = imageUrl;
      });

      const maxDimension = 2400;
      const scale = Math.min(
        1,
        maxDimension / Math.max(image.naturalWidth, image.naturalHeight)
      );

      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));

      const context = canvas.getContext("2d");
      if (!context) throw new Error(t.prepareFailed);

      // JPEG has no transparency, so use a white background.
      if (selectedFormat === "jpeg") {
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, canvas.width, canvas.height);
      }

      context.drawImage(image, 0, 0, canvas.width, canvas.height);

      const mimeType = selectedFormat === "webp" ? "image/webp" : "image/jpeg";

      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (result) => {
            if (!result) {
              reject(new Error(t.compressFailed));
              return;
            }
            if (result.type !== mimeType) {
              reject(new Error(t.formatUnsupported));
              return;
            }
            resolve(result);
          },
          mimeType,
          selectedQuality / 100
        );
      });

      return blob;
    } finally {
      URL.revokeObjectURL(imageUrl);
    }
  };

  const compressAll = async () => {
    if (images.length === 0 || processing) return;

    setProcessing(true);
    setError("");
    setProgress(0);

    const selectedImages = [...images];

    selectedImages.forEach((item) => {
      if (item.compressedUrl) releaseUrl(item.compressedUrl);
    });

    setImages((current) =>
      current.map((item) => ({
        ...item,
        compressedBlob: null,
        compressedUrl: null,
        status: "idle",
        error: undefined,
      }))
    );

    let failedCount = 0;

    for (let index = 0; index < selectedImages.length; index++) {
      const item = selectedImages[index];

      setImages((current) =>
        current.map((saved) =>
          saved.id === item.id
            ? { ...saved, status: "compressing", error: undefined }
            : saved
        )
      );

      try {
        const blob = await compressImage(item.file, quality, format);
        const url = createManagedUrl(blob);

        setImages((current) =>
          current.map((saved) =>
            saved.id === item.id
              ? {
                  ...saved,
                  compressedBlob: blob,
                  compressedUrl: url,
                  status: "done",
                  error: undefined,
                }
              : saved
          )
        );
      } catch (err) {
        failedCount++;

        setImages((current) =>
          current.map((saved) =>
            saved.id === item.id
              ? {
                  ...saved,
                  status: "error",
                  error: err instanceof Error ? err.message : t.unexpectedError,
                }
              : saved
          )
        );
      }

      setProgress(index + 1);
    }

    setProcessing(false);

    if (failedCount > 0) {
      setError(t.failedCount.replace("{count}", String(failedCount)));
    }
  };

  const downloadImage = (item: ImageItem) => {
    if (!item.compressedUrl) return;

    const extension = format === "webp" ? "webp" : "jpg";
    const originalName = item.file.name.replace(/\.[^.]+$/, "");
    const link = document.createElement("a");

    link.href = item.compressedUrl;
    link.download = `${originalName}-compressed.${extension}`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const completedImages = images.filter((item) => item.status === "done");
  const originalTotal = images.reduce((total, item) => total + item.file.size, 0);
  const compressedTotal = completedImages.reduce(
    (total, item) => total + (item.compressedBlob?.size || 0),
    0
  );
  const totalSavings =
    originalTotal > 0 && completedImages.length === images.length
      ? ((originalTotal - compressedTotal) / originalTotal) * 100
      : null;

  // Wait until the saved language has been loaded to avoid showing Arabic first.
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
        <header className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600 text-xl font-black text-white shadow-lg shadow-indigo-200">
              S
            </div>
            <span className="text-2xl font-black tracking-tight">
              Sahla<span className="text-indigo-600">.</span>
            </span>
          </a>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1"
              role="group"
              aria-label={t.fileTypeLabel}
            >
              {(["ar", "en", "fr"] as Lang[]).map((language) => (
                <button
                  key={language}
                  type="button"
                  onClick={() => setLang(language)}
                  aria-pressed={lang === language}
                  className={`rounded-lg px-2.5 py-2 text-xs font-bold transition ${
                    lang === language
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "text-slate-500 hover:bg-slate-100"
                  }`}
                >
                  {language.toUpperCase()}
                </button>
              ))}
            </div>

            <a
              href="/"
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold transition hover:border-indigo-300 hover:text-indigo-600"
            >
              {lang === "ar" ? "←" : "→"} {t.backHome}
            </a>
          </div>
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
          <label
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              if (!processing) addImages(e.dataTransfer.files);
            }}
            className={`flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed px-5 py-12 text-center transition sm:py-16 ${
              dragging
                ? "border-indigo-500 bg-indigo-100"
                : "border-indigo-200 bg-indigo-50/50 hover:border-indigo-500 hover:bg-indigo-50"
            }`}
          >
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
              multiple
              disabled={processing}
              className="hidden"
              onChange={(e) => {
                if (e.target.files) addImages(e.target.files);
                e.target.value = "";
              }}
            />
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl shadow-md">
              📤
            </div>
            <h2 className="text-lg font-black">{t.uploadTitle}</h2>
            <p className="mt-2 text-sm text-slate-400">{t.uploadSubtitle}</p>
            <span className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200">
              {t.chooseImages}
            </span>
            <p className="mt-4 text-xs text-slate-400">JPG · PNG · WebP</p>
          </label>

          {/* SETTINGS */}
          <div className="mt-8 rounded-2xl border border-slate-100 bg-slate-50 p-5 sm:p-6">
            <h3 className="text-base font-black text-slate-800">{t.settings}</h3>

            <div className="mt-6">
              <div className="mb-4 flex items-center justify-between">
                <label className="text-sm font-bold text-slate-600">{t.quality}</label>
                <span className="rounded-xl bg-indigo-100 px-4 py-2 text-sm font-black text-indigo-700">
                  {quality}%
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                step="5"
                value={quality}
                disabled={processing}
                onChange={(e) => updateQuality(Number(e.target.value))}
                className="w-full cursor-pointer accent-indigo-600 disabled:opacity-40"
              />
              <div className="mt-2 flex justify-between text-xs text-slate-400">
                <span>{t.smallerSize}</span>
                <span>{t.higherQuality}</span>
              </div>
            </div>

            <div className="mt-7">
              <label
                htmlFor="output-format"
                className="mb-3 block text-sm font-bold text-slate-600"
              >
                {t.outputFormat}
              </label>
              <select
                id="output-format"
                value={format}
                disabled={processing}
                onChange={(e) => updateFormat(e.target.value as OutputFormat)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 disabled:opacity-40"
              >
                <option value="webp">{t.webpOption}</option>
                <option value="jpeg">{t.jpegOption}</option>
              </select>
            </div>

            <p className="mt-5 text-xs leading-6 text-slate-400">{t.resizeNote}</p>
          </div>

          {/* IMAGE LIST */}
          <div className="mt-8">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-black">
                {t.selectedImages}
                <span className="ms-2 rounded-lg bg-indigo-50 px-2 py-1 text-xs text-indigo-600">
                  {images.length}
                </span>
              </h3>
              {images.length > 0 && (
                <button
                  onClick={clearImages}
                  disabled={processing}
                  className="text-xs font-bold text-red-500 transition hover:text-red-700 disabled:opacity-40"
                >
                  {t.deleteAll}
                </button>
              )}
            </div>

            {images.length === 0 ? (
              <div className="rounded-2xl border border-slate-100 bg-slate-50 py-12 text-center">
                <div className="text-3xl">🖼️</div>
                <p className="mt-3 text-sm font-bold text-slate-400">{t.noImages}</p>
              </div>
            ) : (
              <div className="space-y-4">
                {images.map((item) => {
                  const reduced = item.compressedBlob
                    ? ((item.file.size - item.compressedBlob.size) / item.file.size) * 100
                    : null;

                  return (
                    <div
                      key={item.id}
                      className="overflow-hidden rounded-2xl border border-slate-100 bg-white p-4 transition hover:border-indigo-200 sm:p-5"
                    >
                      <div className="flex flex-wrap items-center gap-4">
                        <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:h-24 sm:w-32">
                          <img
                            src={item.preview}
                            alt={item.file.name}
                            className="h-full w-full object-contain"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-black text-slate-700">
                            {item.file.name}
                          </p>
                          <p className="mt-2 text-xs text-slate-400">
                            {t.originalSize} {formatSize(item.file.size)}
                          </p>

                          {item.status === "compressing" && (
                            <p className="mt-2 text-xs font-bold text-indigo-600">
                              {t.compressingImage}
                            </p>
                          )}

                          {item.status === "done" && item.compressedBlob && (
                            <div className="mt-2 space-y-1">
                              <p className="text-xs font-bold text-emerald-600">
                                {t.newSize} {formatSize(item.compressedBlob.size)}
                              </p>
                              <p
                                className={`text-xs font-bold ${(reduced ?? 0) >= 0 ? "text-emerald-600" : "text-amber-600"}`}
                              >
                                {(reduced ?? 0) >= 0
                                  ? `${t.reducedBy} ${reduced?.toFixed(1)}%`
                                  : `${t.increasedBy} ${Math.abs(reduced ?? 0).toFixed(1)}%`}
                              </p>
                            </div>
                          )}

                          {item.status === "error" && (
                            <p className="mt-2 text-xs font-bold text-red-500">
                              {item.error}
                            </p>
                          )}
                        </div>

                        <button
                          onClick={() => removeImage(item.id)}
                          disabled={processing}
                          aria-label={t.deleteImage}
                          title={t.deleteImage}
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-lg text-red-500 transition hover:bg-red-100 disabled:opacity-30"
                        >
                          ×
                        </button>
                      </div>

                      {item.status === "done" && item.compressedUrl && (
                        <div className="mt-5 border-t border-slate-100 pt-5">
                          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                            <span className="text-xs font-bold text-slate-500">
                              {t.compressedPreview}
                            </span>
                            <button
                              onClick={() => downloadImage(item)}
                              className="rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-indigo-700"
                            >
                              {t.downloadImage}
                            </button>
                          </div>
                          <div className="flex min-h-32 items-center justify-center overflow-hidden rounded-xl bg-slate-50 p-3">
                            <img
                              src={item.compressedUrl}
                              alt={t.compressedPreview}
                              className="max-h-48 max-w-full object-contain"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* PROGRESS */}
          {processing && (
            <div className="mt-7 rounded-2xl bg-indigo-50 p-5">
              <div className="mb-3 flex justify-between text-xs font-bold text-indigo-700">
                <span>{t.progress}</span>
                <span>
                  {progress} / {images.length}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-indigo-100">
                <div
                  className="h-full rounded-full bg-indigo-600 transition-all duration-300"
                  style={{ width: `${(progress / images.length) * 100}%` }}
                />
              </div>
            </div>
          )}

          {/* SUMMARY */}
          {completedImages.length > 0 && completedImages.length === images.length && (
            <div className="mt-7 rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
              <h3 className="font-black text-emerald-800">{t.completed}</h3>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-white p-4">
                  <p className="text-xs text-slate-400">{t.beforeCompression}</p>
                  <p className="mt-2 text-lg font-black text-slate-700">
                    {formatSize(originalTotal)}
                  </p>
                </div>
                <div className="rounded-xl bg-white p-4">
                  <p className="text-xs text-slate-400">{t.afterCompression}</p>
                  <p className="mt-2 text-lg font-black text-emerald-700">
                    {formatSize(compressedTotal)}
                  </p>
                </div>
              </div>
              <div className="mt-4 rounded-xl bg-white p-4 text-center">
                <p className="text-xs text-slate-400">{t.savedSpace}</p>
                <p
                  className={`mt-2 text-3xl font-black ${(totalSavings ?? 0) >= 0 ? "text-emerald-600" : "text-amber-600"}`}
                >
                  {(totalSavings ?? 0) >= 0 ? "" : "+"}
                  {totalSavings?.toFixed(1)}%
                </p>
              </div>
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
            onClick={compressAll}
            disabled={images.length === 0 || processing}
            className="mt-7 flex w-full items-center justify-center gap-3 rounded-2xl bg-indigo-600 py-5 text-base font-black text-white shadow-xl shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
          >
            {processing ? (
              <>
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                {t.progress}
              </>
            ) : (
              <>
                {t.compressAll}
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
