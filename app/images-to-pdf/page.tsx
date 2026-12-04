"use client";

import { useEffect, useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";

type Lang = "ar" | "en" | "fr";

type ImageItem = {
  id: string;
  file: File;
  preview: string;
};

const translations = {
  ar: {
    dir: "rtl",
    home: "الصفحة الرئيسية",
    title: "تحويل الصور إلى PDF",
    description:
      "حوّل صورك إلى ملف PDF واحد. أضف الصور، رتّبها كما تريد، ثم حمّل ملفك الجديد.",
    uploadTitle: "اسحب صورك إلى هنا",
    uploadDescription: "أو اضغط لاختيار الصور من جهازك",
    chooseImages: "اختيار الصور",
    selectedImages: "الصور المختارة",
    clearAll: "حذف الكل",
    noImages: "لم تختر أي صور بعد",
    removeImage: "حذف الصورة",
    moveUp: "↑ السابق",
    moveDown: "↓ التالي",
    totalSize: "الحجم الإجمالي للصور",
    originalFormat: "الصيغة الأصلية:",
    image: "صورة",
    chooseAtLeastOne: "اختر صورة واحدة على الأقل.",
    invalidSelection: "الرجاء اختيار صور JPG أو PNG أو WebP.",
    skippedFiles: "تم تجاهل بعض الملفات لأنها ليست صوراً مدعومة.",
    cannotReadImage: "تعذرت قراءة الصورة",
    prepareImageError: "تعذر تجهيز الصورة للتحويل.",
    convertImageError: "تعذر تحويل الصورة.",
    createImageError: "تعذر إنشاء الصورة داخل ملف PDF.",
    conversionError: "حدث خطأ أثناء تحويل الصور.",
    success: (count: number) =>
      `تم تحويل ${count} صورة إلى PDF بنجاح وتحميل الملف.`,
    loading: "جاري تحويل الصور...",
    convertButton: "تحويل الصور إلى PDF",
    privacy: "تتم معالجة صورك داخل متصفحك ولا يتم رفعها إلى خادم الموقع.",
    footer: "أدواتك الرقمية، بكل سهولة.",
  },
  en: {
    dir: "ltr",
    home: "Home",
    title: "Images to PDF",
    description:
      "Turn your images into a single PDF file. Add your images, arrange them as you like, then download your new PDF.",
    uploadTitle: "Drop your images here",
    uploadDescription: "Or click to choose images from your device",
    chooseImages: "Choose images",
    selectedImages: "Selected images",
    clearAll: "Remove all",
    noImages: "You haven't selected any images yet",
    removeImage: "Remove image",
    moveUp: "↑ Move up",
    moveDown: "↓ Move down",
    totalSize: "Total image size",
    originalFormat: "Original format:",
    image: "Image",
    chooseAtLeastOne: "Choose at least one image.",
    invalidSelection: "Please choose JPG, PNG, or WebP images.",
    skippedFiles: "Some files were skipped because they are not supported images.",
    cannotReadImage: "Could not read image",
    prepareImageError: "Could not prepare the image for conversion.",
    convertImageError: "Could not convert the image.",
    createImageError: "Could not create the image in the PDF.",
    conversionError: "An error occurred while converting the images.",
    success: (count: number) =>
      `Successfully converted ${count} image(s) to PDF. Your file has been downloaded.`,
    loading: "Converting images...",
    convertButton: "Convert images to PDF",
    privacy: "Your images are processed in your browser and are never uploaded to our server.",
    footer: "Your digital tools, made simple.",
  },
  fr: {
    dir: "ltr",
    home: "Accueil",
    title: "Convertir des images en PDF",
    description:
      "Convertissez vos images dans un seul fichier PDF. Ajoutez-les, organisez-les comme vous le souhaitez, puis téléchargez votre nouveau PDF.",
    uploadTitle: "Déposez vos images ici",
    uploadDescription: "Ou cliquez pour choisir des images sur votre appareil",
    chooseImages: "Choisir des images",
    selectedImages: "Images sélectionnées",
    clearAll: "Tout supprimer",
    noImages: "Vous n'avez pas encore sélectionné d'images",
    removeImage: "Supprimer l'image",
    moveUp: "↑ Monter",
    moveDown: "↓ Descendre",
    totalSize: "Taille totale des images",
    originalFormat: "Format d'origine :",
    image: "Image",
    chooseAtLeastOne: "Choisissez au moins une image.",
    invalidSelection: "Veuillez choisir des images JPG, PNG ou WebP.",
    skippedFiles: "Certains fichiers ont été ignorés car leur format d'image n'est pas pris en charge.",
    cannotReadImage: "Impossible de lire l'image",
    prepareImageError: "Impossible de préparer l'image pour la conversion.",
    convertImageError: "Impossible de convertir l'image.",
    createImageError: "Impossible de créer l'image dans le PDF.",
    conversionError: "Une erreur est survenue lors de la conversion des images.",
    success: (count: number) =>
      `${count} image(s) convertie(s) en PDF avec succès. Votre fichier a été téléchargé.`,
    loading: "Conversion des images...",
    convertButton: "Convertir les images en PDF",
    privacy: "Vos images sont traitées dans votre navigateur et ne sont jamais envoyées à notre serveur.",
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

export default function ImagesToPdfPage() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [dragging, setDragging] = useState(false);
  const [lang, setLang] = useState<Lang>("ar");
  const [languageReady, setLanguageReady] = useState(false);

  const previewUrls = useRef<string[]>([]);

  // Read the language saved by the homepage before rendering translated content.
  // This avoids overwriting a saved EN/FR choice with the initial Arabic state.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("sahla-lang");
      if (saved === "ar" || saved === "en" || saved === "fr") {
        setLang(saved);
      }
    } catch {
      // Keep Arabic as the fallback when localStorage is unavailable.
    } finally {
      setLanguageReady(true);
    }
  }, []);

  // Keep the document language and direction in sync with the selected language.
  useEffect(() => {
    if (!languageReady) return;

    document.documentElement.lang = lang;
    document.documentElement.dir = translations[lang].dir;

    try {
      window.localStorage.setItem("sahla-lang", lang);
    } catch {
      // The page remains usable when localStorage is unavailable.
    }
  }, [lang, languageReady]);

  // Clean up all preview URLs when the page is closed.
  useEffect(() => {
    return () => {
      previewUrls.current.forEach((url) => URL.revokeObjectURL(url));
      previewUrls.current = [];
    };
  }, []);

  const t = translations[lang];

  // Add selected images.
  const addImages = (incoming: FileList | File[]) => {
    const selected = Array.from(incoming);
    const valid = selected.filter(isSupportedImage);

    if (valid.length === 0) {
      setError(t.invalidSelection);
      return;
    }

    setError("");
    setSuccess("");

    const newItems: ImageItem[] = valid.map((file) => {
      const preview = URL.createObjectURL(file);

      return {
        id: `${file.name}-${file.size}-${file.lastModified}-${Math.random()}`,
        file,
        preview,
      };
    });

    // Remember preview URLs for safe cleanup.
    previewUrls.current.push(...newItems.map((item) => item.preview));

    setImages((current) => [...current, ...newItems]);

    if (valid.length < selected.length) {
      setError(t.skippedFiles);
    }
  };

  // Remove one image.
  const removeImage = (id: string) => {
    const removed = images.find((item) => item.id === id);

    if (removed) {
      URL.revokeObjectURL(removed.preview);
      previewUrls.current = previewUrls.current.filter(
        (url) => url !== removed.preview
      );
    }

    setImages((current) => current.filter((item) => item.id !== id));
    setError("");
    setSuccess("");
  };

  // Remove all images.
  const clearImages = () => {
    images.forEach((item) => URL.revokeObjectURL(item.preview));
    previewUrls.current = [];
    setImages([]);
    setError("");
    setSuccess("");
  };

  // Move image up or down.
  const moveImage = (index: number, direction: number) => {
    setImages((current) => {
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

  // Format file size.
  const formatSize = (bytes: number) => {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  // Convert image to JPEG bytes for embedding in the PDF.
  const convertImage = async (file: File): Promise<Uint8Array> => {
    const imageUrl = URL.createObjectURL(file);

    try {
      const image = await new Promise<HTMLImageElement>((resolve, reject) => {
        const element = new Image();

        element.onload = () => resolve(element);
        element.onerror = () =>
          reject(new Error(`${t.cannotReadImage}: ${file.name}`));

        element.src = imageUrl;
      });

      // Limit image dimensions to reduce memory usage.
      const maxDimension = 2200;
      const scale = Math.min(
        1,
        maxDimension / Math.max(image.naturalWidth, image.naturalHeight)
      );

      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));

      const context = canvas.getContext("2d");
      if (!context) {
        throw new Error(t.prepareImageError);
      }

      // White background for transparent images.
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);

      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (result) => {
            if (result) resolve(result);
            else reject(new Error(t.convertImageError));
          },
          "image/jpeg",
          0.9
        );
      });

      return new Uint8Array(await blob.arrayBuffer());
    } finally {
      URL.revokeObjectURL(imageUrl);
    }
  };

  // Create PDF.
  const createPdf = async () => {
    if (images.length === 0) {
      setError(t.chooseAtLeastOne);
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const pdf = await PDFDocument.create();

      for (const item of images) {
        const imageBytes = await convertImage(item.file);
        const embeddedImage = await pdf.embedJpg(imageBytes);
        const isLandscape = embeddedImage.width > embeddedImage.height;

        // A4 dimensions in PDF points.
        const pageWidth = isLandscape ? 841.89 : 595.28;
        const pageHeight = isLandscape ? 595.28 : 841.89;
        const margin = 28;
        const availableWidth = pageWidth - margin * 2;
        const availableHeight = pageHeight - margin * 2;

        // Keep the original aspect ratio.
        const scale = Math.min(
          availableWidth / embeddedImage.width,
          availableHeight / embeddedImage.height
        );

        const width = embeddedImage.width * scale;
        const height = embeddedImage.height * scale;
        const page = pdf.addPage([pageWidth, pageHeight]);

        page.drawImage(embeddedImage, {
          x: (pageWidth - width) / 2,
          y: (pageHeight - height) / 2,
          width,
          height,
        });
      }

      const pdfBytes = await pdf.save();
      const outputBuffer = new ArrayBuffer(pdfBytes.byteLength);
      new Uint8Array(outputBuffer).set(pdfBytes);

      const blob = new Blob([outputBuffer], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "sahla-images.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();

      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setSuccess(t.success(images.length));
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error && err.message
          ? err.message
          : t.conversionError
      );
    } finally {
      setLoading(false);
    }
  };

  const totalSize = images.reduce(
    (total, item) => total + item.file.size,
    0
  );

  // Wait until the saved language is read to prevent an Arabic flash on EN/FR.
  if (!languageReady) {
    return <main className="min-h-screen bg-[#f7f8fc]" aria-busy="true" />;
  }

  return (
    <main
      dir={t.dir}
      lang={lang}
      className="min-h-screen bg-[#f7f8fc] px-4 py-8 text-slate-800 sm:px-6"
      style={{ fontFamily: "Arial, Tahoma, sans-serif" }}
    >
      <div className="mx-auto max-w-4xl">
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
            {t.home}
          </a>
        </header>

        {/* TITLE */}
        <section className="mb-9 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-3xl">
            🖼️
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
          {/* UPLOAD AREA */}
          <label
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              if (!loading) addImages(e.dataTransfer.files);
            }}
            className={`flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed px-5 py-12 text-center transition sm:py-16 ${
              dragging
                ? "border-indigo-500 bg-indigo-100"
                : "border-indigo-200 bg-indigo-50/50 hover:border-indigo-500 hover:bg-indigo-50"
            } ${loading ? "cursor-not-allowed opacity-60" : ""}`}
          >
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
              multiple
              disabled={loading}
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

            <p className="mt-4 text-xs text-slate-400">JPG · PNG · WebP</p>
          </label>

          {/* IMAGES LIST */}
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
                  disabled={loading}
                  className="text-xs font-bold text-red-500 hover:text-red-700 disabled:opacity-40"
                >
                  {t.clearAll}
                </button>
              )}
            </div>

            {images.length === 0 ? (
              <div className="rounded-2xl border border-slate-100 bg-slate-50 py-10 text-center">
                <div className="text-3xl">🖼️</div>
                <p className="mt-3 text-sm font-bold text-slate-400">
                  {t.noImages}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {images.map((item, index) => (
                  <div
                    key={item.id}
                    className="group overflow-hidden rounded-2xl border border-slate-100 bg-white transition hover:border-indigo-200 hover:shadow-md"
                  >
                    <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-slate-100">
                      <img
                        src={item.preview}
                        alt={item.file.name}
                        className="h-full w-full object-contain"
                      />

                      <span className="absolute end-2 top-2 rounded-lg bg-slate-900/70 px-2 py-1 text-[10px] font-bold text-white">
                        {index + 1}
                      </span>

                      <button
                        onClick={() => removeImage(item.id)}
                        disabled={loading}
                        aria-label={t.removeImage}
                        title={t.removeImage}
                        className="absolute start-2 top-2 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-red-500 shadow-md transition hover:bg-red-50 disabled:opacity-40"
                      >
                        ×
                      </button>
                    </div>

                    <div className="p-3">
                      <p className="truncate text-xs font-bold text-slate-700">
                        {item.file.name}
                      </p>
                      <p className="mt-1 text-[10px] text-slate-400">
                        {formatSize(item.file.size)}
                      </p>

                      <div className="mt-3 flex justify-between gap-2">
                        <button
                          onClick={() => moveImage(index, -1)}
                          disabled={index === 0 || loading}
                          className="flex-1 rounded-lg bg-slate-50 py-2 text-xs font-bold text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-600 disabled:opacity-30"
                        >
                          {t.moveUp}
                        </button>

                        <button
                          onClick={() => moveImage(index, 1)}
                          disabled={index === images.length - 1 || loading}
                          className="flex-1 rounded-lg bg-slate-50 py-2 text-xs font-bold text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-600 disabled:opacity-30"
                        >
                          {t.moveDown}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* SUMMARY */}
          {images.length > 0 && (
            <div className="mt-5 flex items-center justify-between rounded-2xl bg-slate-50 p-4">
              <span className="text-xs font-bold text-slate-500">
                {t.totalSize}
              </span>
              <span className="text-sm font-black text-slate-700">
                {formatSize(totalSize)}
              </span>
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

          {/* SUCCESS */}
          {success && (
            <div
              role="status"
              className="mt-5 rounded-xl bg-emerald-50 p-4 text-sm font-semibold leading-6 text-emerald-700"
            >
              ✓ {success}
            </div>
          )}

          {/* CONVERT BUTTON */}
          <button
            onClick={createPdf}
            disabled={images.length === 0 || loading}
            className="mt-7 flex w-full items-center justify-center gap-3 rounded-2xl bg-indigo-600 py-5 text-base font-black text-white shadow-xl shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
          >
            {loading ? (
              <>
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                {t.loading}
              </>
            ) : (
              <>
                {t.convertButton}
                <span className="text-xl">✦</span>
              </>
            )}
          </button>

          <p className="mt-5 text-center text-xs leading-6 text-slate-400">
            🔒 {t.privacy}
          </p>
        </section>

        {/* FOOTER */}
        <div className="mt-8 text-center">
          <p className="text-xs leading-6 text-slate-400">
            Sahla — {t.footer}
          </p>
        </div>
      </div>
    </main>
  );
}
