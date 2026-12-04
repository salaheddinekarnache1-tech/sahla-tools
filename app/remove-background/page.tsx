"use client";

import { useEffect, useRef, useState } from "react";

type SiteLanguage = "ar" | "en" | "fr";
type ImageItem = {
  id: string;
  file: File;
  preview: string;
  resultUrl: string | null;
  status: "idle" | "processing" | "done" | "error";
  error?: string;
};
type PendingJob = { id: string; resolve: () => void };

type Translation = {
  dir: "rtl" | "ltr";
  home: string;
  title: string;
  description: string;
  engineTitle: string;
  engineIdle: string;
  engineLoading: string;
  engineReady: string;
  engineError: string;
  modelDownload: string;
  uploadTitle: string;
  uploadDescription: string;
  chooseImages: string;
  supportedFormats: string;
  selectedImages: string;
  clearAll: string;
  emptyImages: string;
  imageProcessing: string;
  imageDone: string;
  downloadPng: string;
  progressTitle: string;
  completedTitle: string;
  completedDescription: (count: number) => string;
  mainProcessing: string;
  mainButton: string;
  privacy: string;
  footer: string;
  imageAlt: string;
  removeImage: string;
  sizeLabel: string;
  errors: {
    invalidImage: string;
    unsupportedSkipped: string;
    canvas: string;
    png: string;
    saveResult: string;
    worker: string;
    imageProcessing: string;
  };
};

const translations: Record<SiteLanguage, Translation> = {
  ar: {
    dir: "rtl",
    home: "الصفحة الرئيسية",
    title: "إزالة خلفية الصور",
    description: "أزل خلفية صور الأشخاص بسهولة واحصل على صورة PNG بخلفية شفافة، دون رفع صورك إلى خادم الموقع.",
    engineTitle: "محرك إزالة الخلفية بالذكاء الاصطناعي",
    engineIdle: "سيتم تحميل النموذج عند معالجة أول صورة.",
    engineLoading: "جاري تحميل وتجهيز نموذج الذكاء الاصطناعي لأول استخدام...",
    engineReady: "النموذج جاهز. يمكنك معالجة صورك مباشرة.",
    engineError: "تعذر تحميل النموذج. تحقق من اتصال الإنترنت وحاول مجدداً.",
    modelDownload: "تحميل النموذج",
    uploadTitle: "اسحب صورك إلى هنا",
    uploadDescription: "أو اضغط لاختيار الصور من جهازك",
    chooseImages: "اختيار الصور",
    supportedFormats: "JPG · PNG · WebP",
    selectedImages: "الصور المختارة",
    clearAll: "حذف الكل",
    emptyImages: "لم تختر أي صور بعد",
    imageProcessing: "جاري إزالة الخلفية...",
    imageDone: "تمت إزالة الخلفية",
    downloadPng: "تحميل PNG بخلفية شفافة ↓",
    progressTitle: "معالجة الصور",
    completedTitle: "تم الانتهاء بنجاح!",
    completedDescription: (count) => `تمت إزالة الخلفية من ${count} صورة. يمكنك تحميل كل صورة بصيغة PNG شفافة.`,
    mainProcessing: "جاري إزالة الخلفية...",
    mainButton: "إزالة خلفية جميع الصور",
    privacy: "🔒 تتم معالجة صورك داخل متصفحك ولا يتم رفعها إلى خادم لمعالجتها.",
    footer: "Sahla — أدواتك الرقمية، بكل سهولة.",
    imageAlt: "الصورة بدون خلفية",
    removeImage: "حذف الصورة",
    sizeLabel: "حجم الصورة",
    errors: {
      invalidImage: "الرجاء اختيار صورة JPG أو PNG أو WebP.",
      unsupportedSkipped: "تم تجاهل الملفات التي ليست صوراً مدعومة.",
      canvas: "تعذر تجهيز الصورة الناتجة.",
      png: "تعذر إنشاء ملف PNG.",
      saveResult: "تعذر حفظ الصورة الناتجة.",
      worker: "حدث خطأ في محرك الذكاء الاصطناعي. أعد تحميل الصفحة وحاول مجدداً.",
      imageProcessing: "تعذرت معالجة هذه الصورة. حاول مرة أخرى.",
    },
  },
  en: {
    dir: "ltr",
    home: "Home",
    title: "Remove Image Background",
    description: "Easily remove backgrounds from photos and get a transparent PNG without uploading your images to a server.",
    engineTitle: "AI Background Removal Engine",
    engineIdle: "The model will load when you process your first image.",
    engineLoading: "Loading and preparing the AI model for its first use...",
    engineReady: "The model is ready. You can process your images now.",
    engineError: "The model could not be loaded. Check your internet connection and try again.",
    modelDownload: "Model download",
    uploadTitle: "Drag your images here",
    uploadDescription: "Or click to choose images from your device",
    chooseImages: "Choose images",
    supportedFormats: "JPG · PNG · WebP",
    selectedImages: "Selected images",
    clearAll: "Remove all",
    emptyImages: "You haven't selected any images yet",
    imageProcessing: "Removing background...",
    imageDone: "Background removed",
    downloadPng: "Download transparent PNG ↓",
    progressTitle: "Processing images",
    completedTitle: "Successfully completed!",
    completedDescription: (count) => `The background was removed from ${count} image(s). You can download each image as a transparent PNG.`,
    mainProcessing: "Removing backgrounds...",
    mainButton: "Remove all image backgrounds",
    privacy: "🔒 Your images are processed in your browser and are not uploaded to a server.",
    footer: "Sahla — Your digital tools, made simple.",
    imageAlt: "Image without background",
    removeImage: "Remove image",
    sizeLabel: "Image size",
    errors: {
      invalidImage: "Please choose a JPG, PNG, or WebP image.",
      unsupportedSkipped: "Some files were skipped because they are not supported images.",
      canvas: "Could not prepare the output image.",
      png: "Could not create the PNG file.",
      saveResult: "Could not save the resulting image.",
      worker: "An error occurred in the AI engine. Reload the page and try again.",
      imageProcessing: "This image could not be processed. Please try again.",
    },
  },
  fr: {
    dir: "ltr",
    home: "Accueil",
    title: "Supprimer l’arrière-plan des images",
    description: "Supprimez facilement l’arrière-plan de vos photos et obtenez un PNG transparent, sans envoyer vos images à un serveur.",
    engineTitle: "Moteur de suppression d’arrière-plan par IA",
    engineIdle: "Le modèle sera téléchargé lors du traitement de votre première image.",
    engineLoading: "Chargement et préparation du modèle d’IA pour la première utilisation...",
    engineReady: "Le modèle est prêt. Vous pouvez traiter vos images.",
    engineError: "Impossible de charger le modèle. Vérifiez votre connexion Internet et réessayez.",
    modelDownload: "Téléchargement du modèle",
    uploadTitle: "Déposez vos images ici",
    uploadDescription: "Ou cliquez pour choisir des images sur votre appareil",
    chooseImages: "Choisir des images",
    supportedFormats: "JPG · PNG · WebP",
    selectedImages: "Images sélectionnées",
    clearAll: "Tout supprimer",
    emptyImages: "Vous n’avez encore sélectionné aucune image",
    imageProcessing: "Suppression de l’arrière-plan...",
    imageDone: "Arrière-plan supprimé",
    downloadPng: "Télécharger le PNG transparent ↓",
    progressTitle: "Traitement des images",
    completedTitle: "Opération terminée !",
    completedDescription: (count) => `L’arrière-plan a été supprimé de ${count} image(s). Vous pouvez télécharger chaque image au format PNG transparent.`,
    mainProcessing: "Suppression des arrière-plans...",
    mainButton: "Supprimer l’arrière-plan de toutes les images",
    privacy: "🔒 Vos images sont traitées dans votre navigateur et ne sont pas envoyées à un serveur.",
    footer: "Sahla — Vos outils numériques en toute simplicité.",
    imageAlt: "Image sans arrière-plan",
    removeImage: "Supprimer l’image",
    sizeLabel: "Taille de l’image",
    errors: {
      invalidImage: "Veuillez choisir une image JPG, PNG ou WebP.",
      unsupportedSkipped: "Certains fichiers ont été ignorés car leur format n’est pas pris en charge.",
      canvas: "Impossible de préparer l’image résultante.",
      png: "Impossible de créer le fichier PNG.",
      saveResult: "Impossible d’enregistrer l’image résultante.",
      worker: "Une erreur est survenue dans le moteur d’IA. Rechargez la page et réessayez.",
      imageProcessing: "Cette image n’a pas pu être traitée. Veuillez réessayer.",
    },
  },
};

export default function RemoveBackgroundPage() {
  const [siteLanguage, setSiteLanguage] = useState<SiteLanguage>("ar");
  const [languageReady, setLanguageReady] = useState(false);
  const [images, setImages] = useState<ImageItem[]>([]);
  const [processing, setProcessing] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const [modelStatus, setModelStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [modelProgress, setModelProgress] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);

  const workerRef = useRef<Worker | null>(null);
  const pendingJobRef = useRef<PendingJob | null>(null);
  const objectUrls = useRef<string[]>([]);
  const languageRef = useRef<SiteLanguage>("ar");

  // Read the language selected on the homepage before showing the tool.
  useEffect(() => {
    let savedLanguage: SiteLanguage = "ar";

    try {
      const saved = localStorage.getItem("sahla-lang");
      if (saved === "ar" || saved === "en" || saved === "fr") {
        savedLanguage = saved;
      }
    } catch {
      // Keep Arabic as the default if localStorage is unavailable.
    }

    languageRef.current = savedLanguage;
    setSiteLanguage(savedLanguage);
    document.documentElement.lang = savedLanguage;
    document.documentElement.dir = translations[savedLanguage].dir;
    setLanguageReady(true);
  }, []);

  const t = translations[siteLanguage];

  // Create and manage the browser worker.
  useEffect(() => {
    let worker: Worker;

    const getCurrentTranslation = () => translations[languageRef.current];

    const finishJob = (id: string) => {
      if (pendingJobRef.current?.id === id) {
        const resolve = pendingJobRef.current.resolve;
        pendingJobRef.current = null;
        resolve();
      }
    };

    try {
      worker = new Worker(new URL("./worker.js", import.meta.url), { type: "module" });
      workerRef.current = worker;
    } catch (workerError) {
      console.error("Could not create background-removal worker:", workerError);
      setModelStatus("error");
      setError(getCurrentTranslation().errors.worker);
      return;
    }

    worker.onmessage = async (event) => {
      const data = event.data;
      const currentT = getCurrentTranslation();

      if (data.type === "model-progress") {
        setModelStatus("loading");
        if (typeof data.info?.progress === "number") {
          setModelProgress(Math.round(data.info.progress));
        }
        return;
      }

      if (data.type === "model-ready") {
        setModelStatus("ready");
        setModelProgress(100);
        return;
      }

      if (data.type === "image-start") return;

      if (data.type === "result") {
        try {
          const canvas = document.createElement("canvas");
          canvas.width = data.width;
          canvas.height = data.height;

          const context = canvas.getContext("2d");
          if (!context) throw new Error(currentT.errors.canvas);

          const pixelData = new ImageData(
            new Uint8ClampedArray(data.pixels),
            data.width,
            data.height
          );
          context.putImageData(pixelData, 0, 0);

          const blob = await new Promise<Blob | null>((resolve) => {
            canvas.toBlob(resolve, "image/png");
          });
          if (!blob) throw new Error(currentT.errors.png);

          const resultUrl = URL.createObjectURL(blob);
          objectUrls.current.push(resultUrl);

          setImages((current) =>
            current.map((item) =>
              item.id === data.id
                ? { ...item, resultUrl, status: "done", error: undefined }
                : item
            )
          );
          setError("");
        } catch (resultError) {
          console.error("Could not save background-removal result:", resultError);
          setImages((current) =>
            current.map((item) =>
              item.id === data.id
                ? { ...item, status: "error", error: currentT.errors.saveResult }
                : item
            )
          );
          setError(currentT.errors.saveResult);
        } finally {
          finishJob(data.id);
        }
        return;
      }

      if (data.type === "error") {
        console.error("Background-removal worker error:", data.message);
        setImages((current) =>
          current.map((item) =>
            item.id === data.id
              ? { ...item, status: "error", error: currentT.errors.imageProcessing }
              : item
          )
        );
        setError(currentT.errors.imageProcessing);
        finishJob(data.id);
      }
    };

    worker.onerror = (workerError) => {
      console.error("Background-removal worker crashed:", workerError);
      setModelStatus("error");
      setError(getCurrentTranslation().errors.worker);

      if (pendingJobRef.current) {
        const resolve = pendingJobRef.current.resolve;
        pendingJobRef.current = null;
        resolve();
      }
      workerRef.current = null;
      setProcessing(false);
    };

    return () => {
      worker.terminate();
      workerRef.current = null;
      objectUrls.current.forEach((url) => URL.revokeObjectURL(url));
      objectUrls.current = [];
    };
  }, []);

  const createManagedUrl = (file: File) => {
    const url = URL.createObjectURL(file);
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
    const valid = selected.filter((file) => {
      const extension = file.name.split(".").pop()?.toLowerCase();
      return (
        ["jpg", "jpeg", "png", "webp"].includes(extension || "") ||
        ["image/jpeg", "image/png", "image/webp"].includes(file.type)
      );
    });

    if (valid.length === 0) {
      setError(t.errors.invalidImage);
      return;
    }

    setError("");
    const newItems: ImageItem[] = valid.map((file) => ({
      id: `${file.name}-${file.size}-${file.lastModified}-${Math.random()}`,
      file,
      preview: createManagedUrl(file),
      resultUrl: null,
      status: "idle",
    }));
    setImages((current) => [...current, ...newItems]);

    if (valid.length < selected.length) setError(t.errors.unsupportedSkipped);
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

  // Start background removal for each image.
  const removeBackgrounds = async () => {
    const worker = workerRef.current;
    if (!worker || images.length === 0 || processing) return;

    setProcessing(true);
    setError("");
    setProgress(0);
    setModelStatus("loading");

    const selectedImages = [...images];
    selectedImages.forEach((item) => {
      if (item.resultUrl) releaseUrl(item.resultUrl);
    });

    setImages((current) =>
      current.map((item) => ({ ...item, resultUrl: null, status: "idle", error: undefined }))
    );

    for (let index = 0; index < selectedImages.length; index++) {
      if (workerRef.current !== worker) break;
      const item = selectedImages[index];

      setImages((current) =>
        current.map((saved) =>
          saved.id === item.id ? { ...saved, status: "processing", error: undefined } : saved
        )
      );

      await new Promise<void>((resolve) => {
        pendingJobRef.current = { id: item.id, resolve };
        worker.postMessage({ type: "remove", id: item.id, file: item.file });
      });

      setProgress(index + 1);
    }

    setProcessing(false);
    if (workerRef.current === worker && selectedImages.length > 0) {
      setModelStatus((current) => (current === "error" ? "error" : "ready"));
    }
  };

  // Download a transparent PNG image.
  const downloadImage = (item: ImageItem) => {
    if (!item.resultUrl) return;
    const name = item.file.name.replace(/\.[^.]+$/, "");
    const link = document.createElement("a");
    link.href = item.resultUrl;
    link.download = `${name}-no-background.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const completedImages = images.filter((item) => item.status === "done");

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
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600 text-xl font-black text-white shadow-lg shadow-indigo-200">S</div>
            <span className="text-2xl font-black tracking-tight">Sahla<span className="text-indigo-600">.</span></span>
          </a>
          <a href="/" className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold transition hover:border-indigo-300 hover:text-indigo-600">
            {t.dir === "rtl" ? "←" : "→"} {t.home}
          </a>
        </header>

        {/* TITLE */}
        <section className="mb-9 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-3xl">✨</div>
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">{t.title}</h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">{t.description}</p>
        </section>

        {/* MAIN CARD */}
        <section className="rounded-[2rem] border border-slate-100 bg-white p-5 shadow-xl shadow-slate-200/60 sm:p-9">
          {/* MODEL STATUS */}
          <div className="mb-7 flex items-start gap-3 rounded-2xl border border-indigo-100 bg-indigo-50 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-xl">🤖</div>
            <div className="flex-1">
              <p className="text-sm font-black text-indigo-800">{t.engineTitle}</p>
              <p className="mt-1 text-xs leading-6 text-indigo-700">
                {modelStatus === "idle" && t.engineIdle}
                {modelStatus === "loading" && t.engineLoading}
                {modelStatus === "ready" && t.engineReady}
                {modelStatus === "error" && t.engineError}
              </p>
              {modelStatus === "loading" && modelProgress !== null && (
                <div className="mt-3">
                  <div className="mb-2 flex justify-between text-[10px] font-bold text-indigo-700">
                    <span>{t.modelDownload}</span>
                    <span>{modelProgress}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-indigo-100">
                    <div className="h-full rounded-full bg-indigo-600 transition-all" style={{ width: `${Math.max(0, Math.min(100, modelProgress))}%` }} />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* UPLOAD ZONE */}
          <label
            onDragOver={(event) => { event.preventDefault(); if (!processing) setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => { event.preventDefault(); setDragging(false); if (!processing) addImages(event.dataTransfer.files); }}
            className={`flex flex-col items-center justify-center rounded-3xl border-2 border-dashed px-5 py-12 text-center transition sm:py-16 ${dragging ? "border-indigo-500 bg-indigo-100" : "border-indigo-200 bg-indigo-50/50 hover:border-indigo-500 hover:bg-indigo-50"} ${processing ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
          >
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
              multiple
              disabled={processing}
              className="hidden"
              onChange={(event) => { if (event.target.files) addImages(event.target.files); event.target.value = ""; }}
            />
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl shadow-md">📤</div>
            <h2 className="text-lg font-black">{t.uploadTitle}</h2>
            <p className="mt-2 text-sm text-slate-400">{t.uploadDescription}</p>
            <span className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200">{t.chooseImages}</span>
            <p className="mt-4 text-xs text-slate-400">{t.supportedFormats}</p>
          </label>

          {/* SELECTED IMAGES */}
          <div className="mt-8">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-black">
                {t.selectedImages}
                <span className="ms-2 rounded-lg bg-indigo-50 px-2 py-1 text-xs text-indigo-600">{images.length}</span>
              </h3>
              {images.length > 0 && (
                <button onClick={clearImages} disabled={processing} className="text-xs font-bold text-red-500 transition hover:text-red-700 disabled:opacity-40">{t.clearAll}</button>
              )}
            </div>

            {images.length === 0 ? (
              <div className="rounded-2xl border border-slate-100 bg-slate-50 py-12 text-center">
                <div className="text-3xl">🖼️</div>
                <p className="mt-3 text-sm font-bold text-slate-400">{t.emptyImages}</p>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2">
                {images.map((item) => (
                  <div key={item.id} className="overflow-hidden rounded-2xl border border-slate-100 bg-white p-4 transition hover:border-indigo-200 hover:shadow-md">
                    {/* ORIGINAL IMAGE */}
                    <div className="relative">
                      <div className="flex h-48 items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-2">
                        <img src={item.preview} alt={item.file.name} className="max-h-full max-w-full object-contain" />
                      </div>
                      {!processing && (
                        <button onClick={() => removeImage(item.id)} aria-label={t.removeImage} className="absolute start-2 top-2 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-lg text-red-500 shadow-md transition hover:bg-red-50">×</button>
                      )}
                    </div>

                    <p className="mt-4 truncate text-sm font-black text-slate-700">{item.file.name}</p>
                    <p className="mt-1 text-xs text-slate-400">{t.sizeLabel}: {formatSize(item.file.size)}</p>

                    {item.status === "processing" && (
                      <div className="mt-4 flex items-center gap-2 rounded-xl bg-indigo-50 p-3 text-xs font-bold text-indigo-600">
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-600" />
                        {t.imageProcessing}
                      </div>
                    )}
                    {item.status === "error" && (
                      <div className="mt-4 rounded-xl bg-red-50 p-3 text-xs font-semibold leading-6 text-red-600">{item.error}</div>
                    )}

                    {/* RESULT */}
                    {item.status === "done" && item.resultUrl && (
                      <div className="mt-5 border-t border-slate-100 pt-5">
                        <p className="mb-3 text-xs font-black text-emerald-600">✓ {t.imageDone}</p>
                        <div
                          className="flex h-48 items-center justify-center overflow-hidden rounded-xl border border-slate-100 p-2"
                          style={{
                            backgroundColor: "#f8fafc",
                            backgroundImage: "linear-gradient(45deg,#e2e8f0 25%,transparent 25%),linear-gradient(-45deg,#e2e8f0 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#e2e8f0 75%),linear-gradient(-45deg,transparent 75%,#e2e8f0 75%)",
                            backgroundSize: "20px 20px",
                            backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0px",
                          }}
                        >
                          <img src={item.resultUrl} alt={t.imageAlt} className="max-h-full max-w-full object-contain" />
                        </div>
                        <button onClick={() => downloadImage(item)} className="mt-4 w-full rounded-xl bg-indigo-600 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-100 transition hover:bg-indigo-700">{t.downloadPng}</button>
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
                <span>{t.progressTitle}</span>
                <span>{progress} / {images.length}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-indigo-100">
                <div className="h-full rounded-full bg-indigo-600 transition-all duration-300" style={{ width: `${(progress / images.length) * 100}%` }} />
              </div>
            </div>
          )}

          {/* SUMMARY */}
          {completedImages.length > 0 && (
            <div className="mt-7 rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
              <h3 className="font-black text-emerald-800">{t.completedTitle}</h3>
              <p className="mt-2 text-sm leading-6 text-emerald-700">{t.completedDescription(completedImages.length)}</p>
            </div>
          )}

          {/* ERROR */}
          {error && (
            <div role="alert" className="mt-5 rounded-xl bg-red-50 p-4 text-sm font-semibold leading-6 text-red-600">{error}</div>
          )}

          {/* MAIN BUTTON */}
          <button
            onClick={removeBackgrounds}
            disabled={images.length === 0 || processing || workerRef.current === null}
            className="mt-7 flex w-full items-center justify-center gap-3 rounded-2xl bg-indigo-600 py-5 text-base font-black text-white shadow-xl shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
          >
            {processing ? (
              <>
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                {t.mainProcessing}
              </>
            ) : (
              <>{t.mainButton}<span className="text-xl">✦</span></>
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
