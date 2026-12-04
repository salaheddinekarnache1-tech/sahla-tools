"use client";

import { useEffect, useRef, useState } from "react";

type OutputFormat = "original" | "jpeg" | "png" | "webp";
type SiteLanguage = "ar" | "en" | "fr";

type ImageItem = {
  id: string;
  file: File;
  preview: string;
  resultUrl: string | null;
  resultBlob: Blob | null;
  resultWidth: number | null;
  resultHeight: number | null;
  status: "idle" | "resizing" | "done" | "error";
  error?: string;
};

type ResizeTranslations = {
  dir: "rtl" | "ltr";
  home: string;
  title: string;
  description: string;
  uploadTitle: string;
  uploadDescription: string;
  chooseImages: string;
  supportedFormats: string;
  settingsTitle: string;
  dimensionsDescription: string;
  width: string;
  height: string;
  presets: string;
  keepRatio: string;
  keepRatioDescription: string;
  outputFormat: string;
  originalFormat: string;
  imageQuality: string;
  lossless: string;
  smallerFile: string;
  higherQuality: string;
  selectedImages: string;
  clearAll: string;
  removeImage: string;
  noImages: string;
  originalSize: string;
  resizing: string;
  newSize: string;
  preview: string;
  download: string;
  progress: string;
  summaryTitle: string;
  originalTotal: string;
  newTotal: string;
  reducedBy: string;
  increasedBy: string;
  mainProcessing: string;
  mainAction: string;
  privacy: string;
  footer: string;
  errors: {
    unsupportedImages: string;
    someFilesSkipped: string;
    imageRead: string;
    dimensionsTooLarge: string;
    canvasUnavailable: string;
    createImage: string;
    unsupportedFormat: string;
    invalidDimensions: string;
    outputAreaTooLarge: string;
    generic: string;
    failedCount: string;
  };
};

const translations: Record<SiteLanguage, ResizeTranslations> = {
  ar: {
    dir: "rtl",
    home: "الصفحة الرئيسية",
    title: "تغيير حجم الصور",
    description: "غيّر أبعاد صورك بسهولة. اختر العرض والارتفاع، حافظ على تناسب الصورة، ثم حمّل النتيجة.",
    uploadTitle: "اسحب صورك إلى هنا",
    uploadDescription: "أو اضغط لاختيار الصور من جهازك",
    chooseImages: "اختيار الصور",
    supportedFormats: "JPG · PNG · WebP",
    settingsTitle: "إعدادات الأبعاد",
    dimensionsDescription: "أدخل الأبعاد المطلوبة بالبكسل. عند تفعيل الحفاظ على التناسب، ستبقى الصورة داخل هذه الأبعاد دون تشويه.",
    width: "العرض (px)",
    height: "الارتفاع (px)",
    presets: "أحجام جاهزة",
    keepRatio: "الحفاظ على تناسب الأبعاد",
    keepRatioDescription: "يمنع تمديد الصورة أو تشويهها.",
    outputFormat: "صيغة الصورة الناتجة",
    originalFormat: "الاحتفاظ بالصيغة الأصلية",
    imageQuality: "جودة الصورة",
    lossless: "بدون فقدان",
    smallerFile: "حجم أصغر",
    higherQuality: "جودة أعلى",
    selectedImages: "الصور المختارة",
    clearAll: "حذف الكل",
    removeImage: "حذف الصورة",
    noImages: "لم تختر أي صور بعد",
    originalSize: "الحجم الأصلي",
    resizing: "جاري تغيير حجم الصورة...",
    newSize: "الحجم الجديد",
    preview: "معاينة الصورة الجديدة",
    download: "تحميل الصورة",
    progress: "جاري تغيير حجم الصور...",
    summaryTitle: "تم تغيير حجم الصور بنجاح!",
    originalTotal: "الحجم الأصلي",
    newTotal: "الحجم الجديد",
    reducedBy: "انخفض الحجم الإجمالي بنسبة",
    increasedBy: "زاد الحجم الإجمالي بنسبة",
    mainProcessing: "جاري تغيير الحجم...",
    mainAction: "تغيير حجم جميع الصور",
    privacy: "🔒 تتم معالجة صورك داخل متصفحك ولا يتم رفعها إلى خادم الموقع.",
    footer: "Sahla — أدواتك الرقمية، بكل سهولة.",
    errors: {
      unsupportedImages: "الرجاء اختيار صور JPG أو PNG أو WebP.",
      someFilesSkipped: "تم تجاهل بعض الملفات لأنها ليست صوراً مدعومة.",
      imageRead: "تعذرت قراءة الصورة.",
      dimensionsTooLarge: "الأبعاد كبيرة جداً. اختر أبعاداً أصغر من فضلك.",
      canvasUnavailable: "تعذر تجهيز الصورة.",
      createImage: "تعذر إنشاء الصورة الجديدة.",
      unsupportedFormat: "صيغة الصورة المطلوبة غير مدعومة في متصفحك.",
      invalidDimensions: "يجب أن يكون العرض والارتفاع عددين صحيحين بين 1 و8000 بكسل.",
      outputAreaTooLarge: "المساحة المطلوبة كبيرة جداً. قلّل العرض أو الارتفاع.",
      generic: "حدث خطأ أثناء تغيير الحجم.",
      failedCount: "تعذر تغيير حجم {count} صورة. راجع رسائل الصور.",
    },
  },
  en: {
    dir: "ltr",
    home: "Home",
    title: "Resize Images",
    description: "Easily change your image dimensions. Choose a width and height, preserve the aspect ratio, and download the result.",
    uploadTitle: "Drag your images here",
    uploadDescription: "Or click to choose images from your device",
    chooseImages: "Choose images",
    supportedFormats: "JPG · PNG · WebP",
    settingsTitle: "Dimension settings",
    dimensionsDescription: "Enter the dimensions in pixels. When aspect ratio is enabled, the image will fit within these dimensions without distortion.",
    width: "Width (px)",
    height: "Height (px)",
    presets: "Preset sizes",
    keepRatio: "Maintain aspect ratio",
    keepRatioDescription: "Prevents the image from stretching or becoming distorted.",
    outputFormat: "Output image format",
    originalFormat: "Keep original format",
    imageQuality: "Image quality",
    lossless: "Lossless",
    smallerFile: "Smaller file",
    higherQuality: "Higher quality",
    selectedImages: "Selected images",
    clearAll: "Clear all",
    removeImage: "Remove image",
    noImages: "You haven't selected any images yet",
    originalSize: "Original size",
    resizing: "Resizing image...",
    newSize: "New size",
    preview: "Resized image preview",
    download: "Download image",
    progress: "Resizing images...",
    summaryTitle: "Images resized successfully!",
    originalTotal: "Original size",
    newTotal: "New size",
    reducedBy: "Total size reduced by",
    increasedBy: "Total size increased by",
    mainProcessing: "Resizing...",
    mainAction: "Resize all images",
    privacy: "🔒 Your images are processed in your browser and are not uploaded to the site server.",
    footer: "Sahla — Your digital tools, made simple.",
    errors: {
      unsupportedImages: "Please select JPG, PNG, or WebP images.",
      someFilesSkipped: "Some files were skipped because they are not supported images.",
      imageRead: "The image could not be read.",
      dimensionsTooLarge: "The dimensions are too large. Please choose smaller dimensions.",
      canvasUnavailable: "The image could not be prepared.",
      createImage: "The new image could not be created.",
      unsupportedFormat: "Your browser does not support the requested image format.",
      invalidDimensions: "Width and height must be whole numbers between 1 and 8,000 pixels.",
      outputAreaTooLarge: "The requested output area is too large. Reduce the width or height.",
      generic: "An error occurred while resizing the image.",
      failedCount: "Could not resize {count} image(s). Check the individual image messages.",
    },
  },
  fr: {
    dir: "ltr",
    home: "Accueil",
    title: "Redimensionner les images",
    description: "Modifiez facilement les dimensions de vos images. Choisissez la largeur et la hauteur, conservez les proportions, puis téléchargez le résultat.",
    uploadTitle: "Déposez vos images ici",
    uploadDescription: "Ou cliquez pour choisir des images sur votre appareil",
    chooseImages: "Choisir des images",
    supportedFormats: "JPG · PNG · WebP",
    settingsTitle: "Paramètres des dimensions",
    dimensionsDescription: "Saisissez les dimensions en pixels. Lorsque le respect des proportions est activé, l’image reste dans ces dimensions sans déformation.",
    width: "Largeur (px)",
    height: "Hauteur (px)",
    presets: "Tailles prédéfinies",
    keepRatio: "Conserver les proportions",
    keepRatioDescription: "Empêche l’image d’être étirée ou déformée.",
    outputFormat: "Format de l’image obtenue",
    originalFormat: "Conserver le format d’origine",
    imageQuality: "Qualité de l’image",
    lossless: "Sans perte",
    smallerFile: "Fichier plus léger",
    higherQuality: "Qualité supérieure",
    selectedImages: "Images sélectionnées",
    clearAll: "Tout supprimer",
    removeImage: "Supprimer l’image",
    noImages: "Vous n’avez pas encore sélectionné d’images",
    originalSize: "Taille d’origine",
    resizing: "Redimensionnement de l’image...",
    newSize: "Nouvelle taille",
    preview: "Aperçu de l’image redimensionnée",
    download: "Télécharger l’image",
    progress: "Redimensionnement des images...",
    summaryTitle: "Images redimensionnées avec succès !",
    originalTotal: "Taille d’origine",
    newTotal: "Nouvelle taille",
    reducedBy: "La taille totale a diminué de",
    increasedBy: "La taille totale a augmenté de",
    mainProcessing: "Redimensionnement en cours...",
    mainAction: "Redimensionner toutes les images",
    privacy: "🔒 Vos images sont traitées dans votre navigateur et ne sont pas envoyées au serveur du site.",
    footer: "Sahla — Vos outils numériques en toute simplicité.",
    errors: {
      unsupportedImages: "Veuillez sélectionner des images JPG, PNG ou WebP.",
      someFilesSkipped: "Certains fichiers ont été ignorés, car leur format d’image n’est pas pris en charge.",
      imageRead: "Impossible de lire l’image.",
      dimensionsTooLarge: "Les dimensions sont trop grandes. Veuillez choisir des dimensions plus petites.",
      canvasUnavailable: "Impossible de préparer l’image.",
      createImage: "Impossible de créer la nouvelle image.",
      unsupportedFormat: "Votre navigateur ne prend pas en charge le format d’image demandé.",
      invalidDimensions: "La largeur et la hauteur doivent être des nombres entiers compris entre 1 et 8 000 pixels.",
      outputAreaTooLarge: "La surface demandée est trop grande. Réduisez la largeur ou la hauteur.",
      generic: "Une erreur est survenue pendant le redimensionnement.",
      failedCount: "Impossible de redimensionner {count} image(s). Consultez les messages de chaque image.",
    },
  },
};

const outputFormats: Record<
  Exclude<OutputFormat, "original">,
  { label: string; mime: string; extension: string }
> = {
  jpeg: { label: "JPG", mime: "image/jpeg", extension: "jpg" },
  png: { label: "PNG", mime: "image/png", extension: "png" },
  webp: { label: "WebP", mime: "image/webp", extension: "webp" },
};

function getOriginalMime(file: File): string {
  if (["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    return file.type;
  }

  const extension = file.name.split(".").pop()?.toLowerCase();
  if (extension === "png") return "image/png";
  if (extension === "webp") return "image/webp";
  return "image/jpeg";
}

function isSupportedImage(file: File) {
  const extension = file.name.split(".").pop()?.toLowerCase();
  return (
    ["jpg", "jpeg", "png", "webp"].includes(extension || "") ||
    ["image/jpeg", "image/png", "image/webp"].includes(file.type)
  );
}

export default function ResizeImagesPage() {
  const [siteLanguage, setSiteLanguage] = useState<SiteLanguage>("ar");
  const [languageReady, setLanguageReady] = useState(false);
  const [images, setImages] = useState<ImageItem[]>([]);
  const [width, setWidth] = useState(1200);
  const [height, setHeight] = useState(1200);
  const [keepRatio, setKeepRatio] = useState(true);
  const [format, setFormat] = useState<OutputFormat>("original");
  const [quality, setQuality] = useState(85);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");

  const objectUrls = useRef<string[]>([]);

  // Read the homepage language before rendering the tool UI.
  useEffect(() => {
    let savedLanguage: SiteLanguage = "ar";

    try {
      const saved = localStorage.getItem("sahla-lang");
      if (saved === "ar" || saved === "en" || saved === "fr") {
        savedLanguage = saved;
      }
    } catch {
      // Arabic is the default when localStorage is unavailable.
    }

    setSiteLanguage(savedLanguage);
    document.documentElement.lang = savedLanguage;
    document.documentElement.dir = translations[savedLanguage].dir;
    setLanguageReady(true);
  }, []);

  const t = translations[siteLanguage];

  // Clean temporary URLs when leaving the page.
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
      setError(t.errors.unsupportedImages);
      return;
    }

    setError("");

    const newItems: ImageItem[] = valid.map((file) => ({
      id: `${file.name}-${file.size}-${file.lastModified}-${Math.random()}`,
      file,
      preview: createManagedUrl(file),
      resultUrl: null,
      resultBlob: null,
      resultWidth: null,
      resultHeight: null,
      status: "idle",
    }));

    setImages((current) => [...current, ...newItems]);

    if (valid.length < selected.length) {
      setError(t.errors.someFilesSkipped);
    }
  };

  // Clear previous results when settings change.
  const clearResults = () => {
    images.forEach((item) => {
      if (item.resultUrl) releaseUrl(item.resultUrl);
    });

    setImages((current) =>
      current.map((item) => ({
        ...item,
        resultUrl: null,
        resultBlob: null,
        resultWidth: null,
        resultHeight: null,
        status: "idle",
        error: undefined,
      }))
    );

    setProgress(0);
  };

  const changeWidth = (value: number) => {
    clearResults();
    setWidth(value);
    setError("");
  };

  const changeHeight = (value: number) => {
    clearResults();
    setHeight(value);
    setError("");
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

  const changeRatio = (value: boolean) => {
    clearResults();
    setKeepRatio(value);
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

  // Resize one image using the browser Canvas API.
  const resizeImage = async (
    file: File,
    targetWidth: number,
    targetHeight: number,
    preserveRatio: boolean,
    selectedFormat: OutputFormat,
    selectedQuality: number
  ): Promise<{ blob: Blob; width: number; height: number }> => {
    const imageUrl = URL.createObjectURL(file);

    try {
      const image = await new Promise<HTMLImageElement>((resolve, reject) => {
        const element = new Image();
        element.onload = () => resolve(element);
        element.onerror = () => reject(new Error(t.errors.imageRead));
        element.src = imageUrl;
      });

      let outputWidth = targetWidth;
      let outputHeight = targetHeight;

      if (preserveRatio) {
        const scale = Math.min(
          targetWidth / image.naturalWidth,
          targetHeight / image.naturalHeight
        );
        outputWidth = Math.max(1, Math.round(image.naturalWidth * scale));
        outputHeight = Math.max(1, Math.round(image.naturalHeight * scale));
      }

      if (
        outputWidth > 8000 ||
        outputHeight > 8000 ||
        outputWidth * outputHeight > 40000000
      ) {
        throw new Error(t.errors.dimensionsTooLarge);
      }

      const canvas = document.createElement("canvas");
      canvas.width = outputWidth;
      canvas.height = outputHeight;

      const context = canvas.getContext("2d");
      if (!context) throw new Error(t.errors.canvasUnavailable);

      const sourceMime = getOriginalMime(file);
      const selectedMime =
        selectedFormat === "original"
          ? sourceMime
          : outputFormats[selectedFormat].mime;

      if (selectedMime === "image/jpeg") {
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, outputWidth, outputHeight);
      }

      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";
      context.drawImage(image, 0, 0, outputWidth, outputHeight);

      const blob = await new Promise<Blob>((resolve, reject) => {
        context.canvas.toBlob(
          (result) => {
            if (!result) {
              reject(new Error(t.errors.createImage));
              return;
            }
            if (result.type !== selectedMime) {
              reject(new Error(t.errors.unsupportedFormat));
              return;
            }
            resolve(result);
          },
          selectedMime,
          selectedMime === "image/png" ? undefined : selectedQuality / 100
        );
      });

      return { blob, width: outputWidth, height: outputHeight };
    } finally {
      URL.revokeObjectURL(imageUrl);
    }
  };

  // Resize all selected images.
  const resizeAll = async () => {
    if (images.length === 0 || processing) return;

    if (
      !Number.isInteger(width) ||
      !Number.isInteger(height) ||
      width < 1 ||
      height < 1 ||
      width > 8000 ||
      height > 8000
    ) {
      setError(t.errors.invalidDimensions);
      return;
    }

    if (!keepRatio && width * height > 40000000) {
      setError(t.errors.outputAreaTooLarge);
      return;
    }

    setProcessing(true);
    setProgress(0);
    setError("");

    const selectedImages = [...images];
    selectedImages.forEach((item) => {
      if (item.resultUrl) releaseUrl(item.resultUrl);
    });

    setImages((current) =>
      current.map((item) => ({
        ...item,
        resultUrl: null,
        resultBlob: null,
        resultWidth: null,
        resultHeight: null,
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
            ? { ...saved, status: "resizing", error: undefined }
            : saved
        )
      );

      try {
        const result = await resizeImage(
          item.file,
          width,
          height,
          keepRatio,
          format,
          quality
        );
        const resultUrl = createManagedUrl(result.blob);

        setImages((current) =>
          current.map((saved) =>
            saved.id === item.id
              ? {
                  ...saved,
                  resultUrl,
                  resultBlob: result.blob,
                  resultWidth: result.width,
                  resultHeight: result.height,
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
                  error: err instanceof Error ? err.message : t.errors.generic,
                }
              : saved
          )
        );
      }

      setProgress(index + 1);
    }

    setProcessing(false);
    if (failedCount > 0) {
      setError(t.errors.failedCount.replace("{count}", String(failedCount)));
    }
  };

  // Download one resized image.
  const downloadImage = (item: ImageItem) => {
    if (!item.resultUrl || !item.resultBlob) return;

    let extension = "jpg";
    if (item.resultBlob.type === "image/png") extension = "png";
    else if (item.resultBlob.type === "image/webp") extension = "webp";

    const originalName = item.file.name.replace(/\.[^.]+$/, "");
    const link = document.createElement("a");
    link.href = item.resultUrl;
    link.download = `${originalName}-resized.${extension}`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const completedImages = images.filter((item) => item.status === "done");
  const originalTotal = completedImages.reduce(
    (total, item) => total + item.file.size,
    0
  );
  const resizedTotal = completedImages.reduce(
    (total, item) => total + (item.resultBlob?.size || 0),
    0
  );
  const allCompleted = images.length > 0 && completedImages.length === images.length;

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
            📐
          </div>
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">{t.title}</h1>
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
            <p className="mt-2 text-sm text-slate-400">{t.uploadDescription}</p>
            <span className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200">
              {t.chooseImages}
            </span>
            <p className="mt-4 text-xs text-slate-400">{t.supportedFormats}</p>
          </label>

          {/* RESIZE SETTINGS */}
          <div className="mt-8 rounded-2xl border border-slate-100 bg-slate-50 p-5 sm:p-6">
            <h3 className="text-base font-black text-slate-800">{t.settingsTitle}</h3>
            <p className="mt-2 text-xs leading-6 text-slate-400">{t.dimensionsDescription}</p>

            {/* WIDTH AND HEIGHT */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="resize-width" className="mb-2 block text-sm font-bold text-slate-600">
                  {t.width}
                </label>
                <input
                  id="resize-width"
                  type="number"
                  min="1"
                  max="8000"
                  value={width}
                  disabled={processing}
                  onChange={(e) => changeWidth(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 disabled:opacity-40"
                />
              </div>
              <div>
                <label htmlFor="resize-height" className="mb-2 block text-sm font-bold text-slate-600">
                  {t.height}
                </label>
                <input
                  id="resize-height"
                  type="number"
                  min="1"
                  max="8000"
                  value={height}
                  disabled={processing}
                  onChange={(e) => changeHeight(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 disabled:opacity-40"
                />
              </div>
            </div>

            {/* PRESETS */}
            <div className="mt-4">
              <p className="mb-3 text-xs font-bold text-slate-500">{t.presets}</p>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "640 × 480", w: 640, h: 480 },
                  { label: "800 × 600", w: 800, h: 600 },
                  { label: "1200 × 1200", w: 1200, h: 1200 },
                  { label: "1920 × 1080", w: 1920, h: 1080 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    disabled={processing}
                    onClick={() => {
                      clearResults();
                      setWidth(preset.w);
                      setHeight(preset.h);
                      setError("");
                    }}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600 disabled:opacity-40"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* ASPECT RATIO */}
            <label className="mt-6 flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <input
                type="checkbox"
                checked={keepRatio}
                disabled={processing}
                onChange={(e) => changeRatio(e.target.checked)}
                className="h-5 w-5 accent-indigo-600"
              />
              <span className="flex-1">
                <span className="block text-sm font-bold text-slate-700">{t.keepRatio}</span>
                <span className="mt-1 block text-xs leading-5 text-slate-400">
                  {t.keepRatioDescription}
                </span>
              </span>
              <span className="text-xl">🔒</span>
            </label>

            {/* OUTPUT FORMAT */}
            <div className="mt-6">
              <label htmlFor="resize-format" className="mb-3 block text-sm font-bold text-slate-600">
                {t.outputFormat}
              </label>
              <select
                id="resize-format"
                value={format}
                disabled={processing}
                onChange={(e) => changeFormat(e.target.value as OutputFormat)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 disabled:opacity-40"
              >
                <option value="original">{t.originalFormat}</option>
                <option value="jpeg">JPG</option>
                <option value="png">PNG</option>
                <option value="webp">WebP</option>
              </select>
            </div>

            {/* QUALITY */}
            <div className="mt-6">
              <div className="mb-3 flex items-center justify-between gap-3">
                <label className="text-sm font-bold text-slate-600">{t.imageQuality}</label>
                <span className="rounded-lg bg-indigo-100 px-3 py-2 text-xs font-black text-indigo-700">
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
                className="w-full cursor-pointer accent-indigo-600 disabled:opacity-30"
              />
              <div className="mt-2 flex justify-between text-xs text-slate-400">
                <span>{t.smallerFile}</span>
                <span>{t.higherQuality}</span>
              </div>
            </div>
          </div>

          {/* SELECTED IMAGES */}
          <div className="mt-8">
            <div className="mb-4 flex items-center justify-between gap-3">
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
                  {t.clearAll}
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
                    className="overflow-hidden rounded-2xl border border-slate-100 bg-white p-4 transition hover:border-indigo-200 hover:shadow-md sm:p-5"
                  >
                    <div className="flex flex-wrap items-center gap-4">
                      <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:h-24 sm:w-32">
                        <img src={item.preview} alt={item.file.name} className="h-full w-full object-contain" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-black text-slate-700">{item.file.name}</p>
                        <p className="mt-2 text-xs text-slate-400">
                          {t.originalSize}: {formatSize(item.file.size)}
                        </p>
                        {item.status === "resizing" && (
                          <p className="mt-2 text-xs font-bold text-indigo-600">{t.resizing}</p>
                        )}
                        {item.status === "done" && item.resultBlob && (
                          <div className="mt-2 space-y-1">
                            <p className="text-xs font-bold text-emerald-600">
                              {item.resultWidth} × {item.resultHeight} px
                            </p>
                            <p className="text-xs text-slate-500">
                              {t.newSize}: {formatSize(item.resultBlob.size)}
                            </p>
                          </div>
                        )}
                        {item.status === "error" && (
                          <p className="mt-2 text-xs font-bold text-red-500">{item.error}</p>
                        )}
                      </div>
                      <button
                        onClick={() => removeImage(item.id)}
                        disabled={processing}
                        aria-label={t.removeImage}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-lg text-red-500 transition hover:bg-red-100 disabled:opacity-30"
                      >
                        ×
                      </button>
                    </div>

                    {/* RESULT */}
                    {item.status === "done" && item.resultUrl && (
                      <div className="mt-5 border-t border-slate-100 pt-5">
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                          <span className="text-xs font-bold text-slate-500">{t.preview}</span>
                          <button
                            onClick={() => downloadImage(item)}
                            className="rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-indigo-700"
                          >
                            {t.download} ↓
                          </button>
                        </div>
                        <div className="flex min-h-36 items-center justify-center overflow-hidden rounded-xl bg-slate-50 p-3">
                          <img src={item.resultUrl} alt={t.preview} className="max-h-64 max-w-full object-contain" />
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
              <div className="mb-3 flex justify-between gap-3 text-xs font-bold text-indigo-700">
                <span>{t.progress}</span>
                <span>{progress} / {images.length}</span>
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
          {allCompleted && (
            <div className="mt-7 rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
              <h3 className="font-black text-emerald-800">{t.summaryTitle}</h3>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-white p-4">
                  <p className="text-xs text-slate-400">{t.originalTotal}</p>
                  <p className="mt-2 text-lg font-black text-slate-700">{formatSize(originalTotal)}</p>
                </div>
                <div className="rounded-xl bg-white p-4">
                  <p className="text-xs text-slate-400">{t.newTotal}</p>
                  <p className="mt-2 text-lg font-black text-emerald-700">{formatSize(resizedTotal)}</p>
                </div>
              </div>
              <p className="mt-4 text-center text-xs leading-6 text-slate-500">
                {resizedTotal <= originalTotal ? t.reducedBy : t.increasedBy}{" "}
                {(
                  (Math.abs(originalTotal - resizedTotal) / Math.max(originalTotal, 1)) *
                  100
                ).toFixed(1)}%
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
            onClick={resizeAll}
            disabled={images.length === 0 || processing}
            className="mt-7 flex w-full items-center justify-center gap-3 rounded-2xl bg-indigo-600 py-5 text-base font-black text-white shadow-xl shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
          >
            {processing ? (
              <>
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                {t.mainProcessing}
              </>
            ) : (
              <>
                {t.mainAction}
                <span className="text-xl">✦</span>
              </>
            )}
          </button>

          <p className="mt-5 text-center text-xs leading-6 text-slate-400">{t.privacy}</p>
        </section>

        {/* FOOTER */}
        <div className="mt-8 text-center">
          <p className="text-xs leading-6 text-slate-400">{t.footer}</p>
        </div>
      </div>
    </main>
  );
}
