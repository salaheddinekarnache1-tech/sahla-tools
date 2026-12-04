"use client";

import { useEffect, useRef, useState } from "react";

type Lang = "ar" | "en" | "fr";
type OutputFormat = "jpeg" | "png" | "webp";

type ImageItem = {
  id: string;
  file: File;
  preview: string;
  resultUrl: string | null;
  resultBlob: Blob | null;
  status: "idle" | "converting" | "done" | "error";
  error?: string;
};

const formats: Record<OutputFormat, { label: string; mime: string; extension: string }> = {
  jpeg: { label: "JPG", mime: "image/jpeg", extension: "jpg" },
  png: { label: "PNG", mime: "image/png", extension: "png" },
  webp: { label: "WebP", mime: "image/webp", extension: "webp" },
};

const translations = {
  ar: {
    dir: "rtl",
    backHome: "الصفحة الرئيسية",
    title: "تحويل صيغ الصور",
    description: "حوّل صورك بين JPG وPNG وWebP بسهولة. اختر الصيغة المناسبة وحمّل الصور الجديدة مباشرة.",
    dropTitle: "اسحب صورك إلى هنا",
    dropHint: "أو اضغط لاختيار الصور من جهازك",
    chooseImages: "اختيار الصور",
    settingsTitle: "إعدادات التحويل",
    formatLabel: "اختر الصيغة الجديدة",
    qualityLabel: "جودة الصورة",
    lossless: "بدون فقدان",
    smaller: "حجم أصغر",
    higher: "جودة أعلى",
    pngNote: "صيغة PNG لا تستخدم إعداد الجودة هذا؛ فهي لا تعتمد على الضغط الفقدي.",
    infoTitle: "معلومة:",
    jpgTransparency: "عند التحويل إلى JPG، تصبح المناطق الشفافة بيضاء لأن JPG لا يدعم الشفافية.",
    pngWebpTransparency: "يمكن لصيغتي PNG وWebP الاحتفاظ بالشفافية.",
    selectedImages: "الصور المختارة",
    deleteAll: "حذف الكل",
    noImages: "لم تختر أي صور بعد",
    originalFormat: "الصيغة الأصلية:",
    genericImage: "صورة",
    size: "الحجم:",
    converting: "جاري التحويل...",
    convertedTo: "تم التحويل إلى",
    deleteImage: "حذف الصورة",
    previewNew: "معاينة الصورة الجديدة",
    download: "تحميل الصورة ↓",
    progress: "جاري تحويل الصور...",
    completed: "اكتمل تحويل الصور بنجاح!",
    originalSize: "الحجم الأصلي",
    newSize: "الحجم الجديد",
    sizeReduced: "انخفض الحجم الإجمالي بنسبة",
    sizeIncreased: "زاد الحجم الإجمالي بنسبة",
    errorSelect: "الرجاء اختيار صور JPG أو PNG أو WebP.",
    errorIgnored: "تم تجاهل بعض الملفات لأنها ليست صوراً مدعومة.",
    errorRead: "تعذرت قراءة الصورة.",
    errorPrepare: "تعذر تجهيز الصورة للتحويل.",
    errorCreate: "تعذر إنشاء الصورة الجديدة.",
    errorUnsupportedFormat: "متصفحك لا يدعم إخراج صيغة {format}. جرّب صيغة أخرى.",
    errorConverting: "حدث خطأ أثناء التحويل.",
    errorCount: "تعذر تحويل {count} من الصور. يمكنك تجربة صيغة أخرى.",
    convertAll: "تحويل جميع الصور",
    convertingAll: "جاري تحويل الصور...",
    privacy: "تتم معالجة صورك داخل متصفحك ولا يتم رفعها إلى خادم الموقع.",
    footer: "أدواتك الرقمية، بكل سهولة.",
  },
  en: {
    dir: "ltr",
    backHome: "Home",
    title: "Convert Image Formats",
    description: "Easily convert your images between JPG, PNG and WebP. Choose a format and download your converted images instantly.",
    dropTitle: "Drop your images here",
    dropHint: "Or click to choose images from your device",
    chooseImages: "Choose images",
    settingsTitle: "Conversion settings",
    formatLabel: "Choose the output format",
    qualityLabel: "Image quality",
    lossless: "Lossless",
    smaller: "Smaller file",
    higher: "Higher quality",
    pngNote: "PNG does not use this quality setting because it does not use lossy compression.",
    infoTitle: "Note:",
    jpgTransparency: "When converting to JPG, transparent areas become white because JPG does not support transparency.",
    pngWebpTransparency: "PNG and WebP can preserve transparency.",
    selectedImages: "Selected images",
    deleteAll: "Remove all",
    noImages: "You have not selected any images yet",
    originalFormat: "Original format:",
    genericImage: "Image",
    size: "Size:",
    converting: "Converting...",
    convertedTo: "Converted to",
    deleteImage: "Remove image",
    previewNew: "Converted image preview",
    download: "Download image ↓",
    progress: "Converting images...",
    completed: "Images converted successfully!",
    originalSize: "Original size",
    newSize: "New size",
    sizeReduced: "Total size reduced by",
    sizeIncreased: "Total size increased by",
    errorSelect: "Please choose JPG, PNG or WebP images.",
    errorIgnored: "Some files were skipped because they are not supported images.",
    errorRead: "The image could not be read.",
    errorPrepare: "The image could not be prepared for conversion.",
    errorCreate: "The converted image could not be created.",
    errorUnsupportedFormat: "Your browser does not support {format} output. Try another format.",
    errorConverting: "An error occurred while converting the image.",
    errorCount: "Could not convert {count} image(s). Try another format.",
    convertAll: "Convert all images",
    convertingAll: "Converting images...",
    privacy: "Your images are processed in your browser and are never uploaded to the website server.",
    footer: "Your digital tools, made simple.",
  },
  fr: {
    dir: "ltr",
    backHome: "Accueil",
    title: "Convertir les formats d’images",
    description: "Convertissez facilement vos images entre JPG, PNG et WebP. Choisissez un format et téléchargez immédiatement les images converties.",
    dropTitle: "Déposez vos images ici",
    dropHint: "Ou cliquez pour choisir des images sur votre appareil",
    chooseImages: "Choisir des images",
    settingsTitle: "Paramètres de conversion",
    formatLabel: "Choisissez le format de sortie",
    qualityLabel: "Qualité de l’image",
    lossless: "Sans perte",
    smaller: "Fichier plus petit",
    higher: "Meilleure qualité",
    pngNote: "Le format PNG n’utilise pas ce réglage de qualité, car il n’emploie pas de compression avec perte.",
    infoTitle: "Remarque :",
    jpgTransparency: "Lors de la conversion en JPG, les zones transparentes deviennent blanches, car le JPG ne prend pas en charge la transparence.",
    pngWebpTransparency: "Les formats PNG et WebP peuvent conserver la transparence.",
    selectedImages: "Images sélectionnées",
    deleteAll: "Tout supprimer",
    noImages: "Vous n’avez encore sélectionné aucune image",
    originalFormat: "Format d’origine :",
    genericImage: "Image",
    size: "Taille :",
    converting: "Conversion en cours...",
    convertedTo: "Convertie en",
    deleteImage: "Supprimer l’image",
    previewNew: "Aperçu de la nouvelle image",
    download: "Télécharger l’image ↓",
    progress: "Conversion des images...",
    completed: "Les images ont été converties avec succès !",
    originalSize: "Taille d’origine",
    newSize: "Nouvelle taille",
    sizeReduced: "La taille totale a diminué de",
    sizeIncreased: "La taille totale a augmenté de",
    errorSelect: "Veuillez choisir des images JPG, PNG ou WebP.",
    errorIgnored: "Certains fichiers ont été ignorés car leur format d’image n’est pas pris en charge.",
    errorRead: "Impossible de lire l’image.",
    errorPrepare: "Impossible de préparer l’image pour la conversion.",
    errorCreate: "Impossible de créer la nouvelle image.",
    errorUnsupportedFormat: "Votre navigateur ne prend pas en charge le format {format} en sortie. Essayez un autre format.",
    errorConverting: "Une erreur s’est produite pendant la conversion.",
    errorCount: "Impossible de convertir {count} image(s). Essayez un autre format.",
    convertAll: "Convertir toutes les images",
    convertingAll: "Conversion des images...",
    privacy: "Vos images sont traitées dans votre navigateur et ne sont jamais envoyées au serveur du site.",
    footer: "Vos outils numériques, en toute simplicité.",
  },
} as const;

function isSupportedImage(file: File) {
  const extension = file.name.split(".").pop()?.toLowerCase();

  return (
    ["jpg", "jpeg", "png", "webp"].includes(extension || "") ||
    ["image/jpeg", "image/png", "image/webp"].includes(file.type)
  );
}

export default function ConvertImagesPage() {
  const [lang, setLang] = useState<Lang>("ar");
  const [languageReady, setLanguageReady] = useState(false);
  const [images, setImages] = useState<ImageItem[]>([]);
  const [format, setFormat] = useState<OutputFormat>("webp");
  const [quality, setQuality] = useState(85);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  const objectUrls = useRef<string[]>([]);
  const t = translations[lang];

  // Read the language selected on the homepage before rendering the tool.
  // Do not write the default Arabic value back to localStorage during this step.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("sahla-lang");

      if (saved === "ar" || saved === "en" || saved === "fr") {
        setLang(saved);
      }
    } catch {
      // Keep Arabic as the fallback if localStorage is unavailable.
    } finally {
      setLanguageReady(true);
    }
  }, []);

  // Keep the document language and direction in sync with the selected language.
  useEffect(() => {
    if (!languageReady) return;

    document.documentElement.lang = lang;
    document.documentElement.dir = translations[lang].dir;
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
    objectUrls.current = objectUrls.current.filter((savedUrl) => savedUrl !== url);
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  // Add selected images.
  const addImages = (incoming: FileList | File[]) => {
    const selected = Array.from(incoming);
    const valid = selected.filter(isSupportedImage);

    if (valid.length === 0) {
      setError(t.errorSelect);
      return;
    }

    setError("");

    const newItems: ImageItem[] = valid.map((file) => {
      const preview = createManagedUrl(file);

      return {
        id: `${file.name}-${file.size}-${file.lastModified}-${Math.random()}`,
        file,
        preview,
        resultUrl: null,
        resultBlob: null,
        status: "idle",
      };
    });

    setImages((current) => [...current, ...newItems]);

    if (valid.length < selected.length) {
      setError(t.errorIgnored);
    }
  };

  // Remove previous conversion results.
  const clearResults = () => {
    images.forEach((item) => {
      if (item.resultUrl) releaseUrl(item.resultUrl);
    });

    setImages((current) =>
      current.map((item) => ({
        ...item,
        resultUrl: null,
        resultBlob: null,
        status: "idle",
        error: undefined,
      }))
    );

    setProgress(0);
  };

  const changeFormat = (value: OutputFormat) => {
    clearResults();
    setFormat(value);
    setError("");
  };

  const changeQuality = (value: number) => {
    clearResults();
    setQuality(value);
    setError("");
  };

  // Remove one image.
  const removeImage = (id: string) => {
    const removed = images.find((item) => item.id === id);

    if (removed) {
      releaseUrl(removed.preview);
      if (removed.resultUrl) releaseUrl(removed.resultUrl);
    }

    setImages((current) => current.filter((item) => item.id !== id));
    setError("");
  };

  // Remove all images.
  const clearImages = () => {
    images.forEach((item) => {
      releaseUrl(item.preview);
      if (item.resultUrl) releaseUrl(item.resultUrl);
    });

    setImages([]);
    setProgress(0);
    setError("");
  };

  // Convert image using the browser Canvas API.
  const convertImage = async (
    file: File,
    selectedFormat: OutputFormat,
    selectedQuality: number
  ): Promise<Blob> => {
    const imageUrl = URL.createObjectURL(file);

    try {
      const image = await new Promise<HTMLImageElement>((resolve, reject) => {
        const element = new Image();
        element.onload = () => resolve(element);
        element.onerror = () => reject(new Error(t.errorRead));
        element.src = imageUrl;
      });

      // Keep the original image dimensions.
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;

      const context = canvas.getContext("2d");
      if (!context) throw new Error(t.errorPrepare);

      // JPG does not support transparency, so use a white background.
      if (selectedFormat === "jpeg") {
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, canvas.width, canvas.height);
      }

      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const selectedMime = formats[selectedFormat].mime;

      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (result) => {
            if (!result) {
              reject(new Error(t.errorCreate));
              return;
            }

            if (result.type !== selectedMime) {
              reject(
                new Error(
                  t.errorUnsupportedFormat.replace("{format}", formats[selectedFormat].label)
                )
              );
              return;
            }

            resolve(result);
          },
          selectedMime,
          selectedFormat === "png" ? undefined : selectedQuality / 100
        );
      });

      return blob;
    } finally {
      URL.revokeObjectURL(imageUrl);
    }
  };

  // Convert all selected images.
  const convertAll = async () => {
    if (images.length === 0 || processing) return;

    setProcessing(true);
    setError("");
    setProgress(0);

    const selectedImages = [...images];

    // Release old conversion results.
    selectedImages.forEach((item) => {
      if (item.resultUrl) releaseUrl(item.resultUrl);
    });

    setImages((current) =>
      current.map((item) => ({
        ...item,
        resultUrl: null,
        resultBlob: null,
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
            ? { ...saved, status: "converting", error: undefined }
            : saved
        )
      );

      try {
        const blob = await convertImage(item.file, format, quality);
        const resultUrl = createManagedUrl(blob);

        setImages((current) =>
          current.map((saved) =>
            saved.id === item.id
              ? { ...saved, resultUrl, resultBlob: blob, status: "done", error: undefined }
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
                  error: err instanceof Error ? err.message : t.errorConverting,
                }
              : saved
          )
        );
      }

      setProgress(index + 1);
    }

    setProcessing(false);

    if (failedCount > 0) {
      setError(t.errorCount.replace("{count}", String(failedCount)));
    }
  };

  // Download one converted image.
  const downloadImage = (item: ImageItem) => {
    if (!item.resultUrl) return;

    const originalName = item.file.name.replace(/\.[^.]+$/, "");
    const extension = formats[format].extension;
    const link = document.createElement("a");

    link.href = item.resultUrl;
    link.download = `${originalName}.${extension}`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const completedImages = images.filter((item) => item.status === "done");
  const originalTotal = completedImages.reduce((total, item) => total + item.file.size, 0);
  const convertedTotal = completedImages.reduce(
    (total, item) => total + (item.resultBlob?.size || 0),
    0
  );
  const sizeDifference =
    originalTotal > 0 ? ((originalTotal - convertedTotal) / originalTotal) * 100 : 0;

  // Avoid briefly showing Arabic before the saved language has been read.
  if (!languageReady) return null;

  return (
    <main
      lang={lang}
      dir={t.dir}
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
            🔄
          </div>
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">{t.title}</h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
            {t.description}
          </p>
        </section>

        {/* MAIN CARD */}
        <section className="rounded-[2rem] border border-slate-100 bg-white p-5 shadow-xl shadow-slate-200/60 sm:p-9">
          {/* DROP ZONE */}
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
            <h2 className="text-lg font-black">{t.dropTitle}</h2>
            <p className="mt-2 text-sm text-slate-400">{t.dropHint}</p>
            <span className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200">
              {t.chooseImages}
            </span>
            <p className="mt-4 text-xs text-slate-400">JPG · PNG · WebP</p>
          </label>

          {/* FORMAT SETTINGS */}
          <div className="mt-8 rounded-2xl border border-slate-100 bg-slate-50 p-5 sm:p-6">
            <h3 className="text-base font-black text-slate-800">{t.settingsTitle}</h3>

            {/* FORMAT SELECTOR */}
            <div className="mt-5">
              <label className="mb-3 block text-sm font-bold text-slate-600">
                {t.formatLabel}
              </label>
              <div className="grid grid-cols-3 gap-3">
                {(["jpeg", "png", "webp"] as OutputFormat[]).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => changeFormat(item)}
                    disabled={processing}
                    className={`rounded-xl border-2 py-4 text-sm font-black transition disabled:opacity-40 ${
                      format === item
                        ? "border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm"
                        : "border-slate-200 bg-white text-slate-500 hover:border-indigo-200"
                    }`}
                  >
                    {formats[item].label}
                    {format === item && <span className="ms-1 text-indigo-600">✓</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* QUALITY SLIDER */}
            <div className="mt-7">
              <div className="mb-4 flex items-center justify-between">
                <label className="text-sm font-bold text-slate-600">{t.qualityLabel}</label>
                <span className="rounded-xl bg-indigo-100 px-4 py-2 text-sm font-black text-indigo-700">
                  {format === "png" ? t.lossless : `${quality}%`}
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                step="5"
                value={quality}
                disabled={processing || format === "png"}
                onChange={(e) => changeQuality(Number(e.target.value))}
                className="w-full cursor-pointer accent-indigo-600 disabled:cursor-not-allowed disabled:opacity-30"
              />
              <div className="mt-2 flex justify-between text-xs text-slate-400">
                <span>{t.smaller}</span>
                <span>{t.higher}</span>
              </div>
              {format === "png" && (
                <p className="mt-3 text-xs leading-6 text-indigo-600">{t.pngNote}</p>
              )}
            </div>

            <div className="mt-5 rounded-xl bg-white p-4 text-xs leading-6 text-slate-500">
              <strong className="text-slate-700">{t.infoTitle}</strong> {t.jpgTransparency} {t.pngWebpTransparency}
            </div>
          </div>

          {/* SELECTED IMAGES */}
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
                  type="button"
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
                {images.map((item) => (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-2xl border border-slate-100 bg-white p-4 transition hover:border-indigo-200 sm:p-5"
                  >
                    <div className="flex flex-wrap items-center gap-4">
                      {/* ORIGINAL IMAGE */}
                      <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:h-24 sm:w-32">
                        <img
                          src={item.preview}
                          alt={item.file.name}
                          className="h-full w-full object-contain"
                        />
                      </div>

                      {/* IMAGE INFO */}
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-black text-slate-700">{item.file.name}</p>
                        <p className="mt-2 text-xs text-slate-400">
                          {t.originalFormat} {item.file.type || t.genericImage}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {t.size} {formatSize(item.file.size)}
                        </p>
                        {item.status === "converting" && (
                          <p className="mt-2 text-xs font-bold text-indigo-600">{t.converting}</p>
                        )}
                        {item.status === "done" && item.resultBlob && (
                          <p className="mt-2 text-xs font-bold text-emerald-600">
                            {t.convertedTo} {formats[format].label} · {formatSize(item.resultBlob.size)}
                          </p>
                        )}
                        {item.status === "error" && (
                          <p className="mt-2 text-xs font-bold text-red-500">{item.error}</p>
                        )}
                      </div>

                      {/* REMOVE */}
                      <button
                        type="button"
                        onClick={() => removeImage(item.id)}
                        disabled={processing}
                        aria-label={t.deleteImage}
                        title={t.deleteImage}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-lg text-red-500 transition hover:bg-red-100 disabled:opacity-30"
                      >
                        ×
                      </button>
                    </div>

                    {/* CONVERTED RESULT */}
                    {item.status === "done" && item.resultUrl && (
                      <div className="mt-5 border-t border-slate-100 pt-5">
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                          <span className="text-xs font-bold text-slate-500">{t.previewNew}</span>
                          <button
                            type="button"
                            onClick={() => downloadImage(item)}
                            className="rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-indigo-700"
                          >
                            {t.download}
                          </button>
                        </div>
                        <div className="flex min-h-32 items-center justify-center overflow-hidden rounded-xl bg-slate-50 p-3">
                          <img
                            src={item.resultUrl}
                            alt={`Converted ${item.file.name}`}
                            className="max-h-56 max-w-full object-contain"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                ))}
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
                  style={{ width: `${images.length ? (progress / images.length) * 100 : 0}%` }}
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
                  <p className="text-xs text-slate-400">{t.originalSize}</p>
                  <p className="mt-2 text-lg font-black text-slate-700">{formatSize(originalTotal)}</p>
                </div>
                <div className="rounded-xl bg-white p-4">
                  <p className="text-xs text-slate-400">{t.newSize}</p>
                  <p className="mt-2 text-lg font-black text-emerald-700">{formatSize(convertedTotal)}</p>
                </div>
              </div>
              <p className="mt-4 text-center text-xs leading-6 text-slate-500">
                {sizeDifference >= 0 ? t.sizeReduced : t.sizeIncreased} {Math.abs(sizeDifference).toFixed(1)}%
              </p>
            </div>
          )}

          {/* ERROR */}
          {error && (
            <div role="alert" className="mt-5 rounded-xl bg-red-50 p-4 text-sm font-semibold leading-6 text-red-600">
              {error}
            </div>
          )}

          {/* MAIN BUTTON */}
          <button
            type="button"
            onClick={convertAll}
            disabled={images.length === 0 || processing}
            className="mt-7 flex w-full items-center justify-center gap-3 rounded-2xl bg-indigo-600 py-5 text-base font-black text-white shadow-xl shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
          >
            {processing ? (
              <>
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                {t.convertingAll}
              </>
            ) : (
              <>
                {t.convertAll}
                <span className="text-xl">✦</span>
              </>
            )}
          </button>

          <p className="mt-5 text-center text-xs leading-6 text-slate-400">🔒 {t.privacy}</p>
        </section>

        {/* FOOTER */}
        <div className="mt-8 text-center">
          <p className="text-xs leading-6 text-slate-400">Sahla — {t.footer}</p>
        </div>
      </div>
    </main>
  );
}
