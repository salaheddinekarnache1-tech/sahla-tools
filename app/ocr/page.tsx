"use client";

import { useEffect, useRef, useState } from "react";

type AppLanguage = "ar" | "en" | "fr";
type OCRLanguage = "ara" | "eng" | "fra" | "ara-eng" | "ara-fra" | "eng-fra" | "ara-eng-fra";
type OCRStatus = "idle" | "processing" | "done" | "error";

type OCRItem = {
  id: string;
  file: File;
  preview: string;
  text: string;
  confidence: number | null;
  status: OCRStatus;
  error?: string;
};

const translations = {
  ar: {
    direction: "rtl",
    backHome: "الصفحة الرئيسية",
    title: "استخراج النصوص من الصور",
    description:
      "حوّل الصور التي تحتوي على نصوص إلى محتوى قابل للتحرير والنسخ والتنزيل، مع دعم العربية والفرنسية والإنجليزية.",
    uploadTitle: "اسحب صورك إلى هنا",
    uploadSubtitle: "أو اضغط لاختيار الصور من جهازك",
    chooseImages: "اختيار الصور",
    supportedFiles: "JPG · PNG · WebP · BMP — حتى 15 MB للصورة",
    settingsTitle: "إعدادات استخراج النص",
    settingsDescription:
      "اختر اللغة الموجودة في الصورة. عند وجود أكثر من لغة، اختر المجموعة المناسبة لتحسين التعرّف.",
    textLanguage: "لغة النص",
    tip: "للحصول على نتائج أفضل، استخدم صورة واضحة، بإضاءة جيدة ونص غير مائل. قد تحتاج النصوص المستخرجة إلى مراجعة وتصحيح يدوي.",
    selectedImages: "الصور المختارة",
    deleteAll: "حذف الكل",
    noImages: "لم تختر أي صور بعد",
    imageSize: "حجم الصورة:",
    processingImage: "جاري استخراج النص...",
    extractionComplete: "اكتمل استخراج النص",
    noTextFound: "اكتملت المعالجة، لكن لم يتم العثور على نص واضح",
    recognitionAccuracy: "دقة التعرّف:",
    deleteImage: "حذف الصورة",
    extractedText: "النص المستخرج — قابل للتحرير",
    copyText: "نسخ النص",
    downloadTxt: "تحميل TXT ↓",
    textPlaceholder: "لم يتم العثور على نص. جرّب صورة أوضح أو لغة مختلفة.",
    preparingEngine: "جاري تجهيز محرك التعرّف...",
    readingImage: "جاري قراءة النصوص من الصورة...",
    loadingEngine: "جاري تحميل وتجهيز محرك التعرّف...",
    processingImageNumber: "جاري معالجة الصورة {current} من {total}...",
    invalidOCRLanguage: "لغة التعرّف غير صالحة.",
    chooseImageFirst: "اختر صورة أولاً.",
    noSupportedImages: "لم يتم العثور على صور مدعومة. اختر JPG أو PNG أو WebP أو BMP.",
    someImagesSkipped: "تمت إضافة {added} صورة. تم تجاهل {skipped} ملف بسبب تجاوز 15 MB أو لأنه بصيغة غير مدعومة.",
    imageProcessingError: "تعذرت معالجة هذه الصورة.",
    engineCompleted: "اكتملت عملية استخراج النصوص.",
    someImagesFailed: "تعذرت معالجة {count} صورة. يمكنك إعادة المحاولة بعد التحقق من الملفات.",
    successNotice: "تم استخراج النصوص بنجاح. يمكنك الآن تعديلها أو نسخها أو تنزيلها.",
    engineError: "تعذر تشغيل محرك OCR. تحقق من اتصال الإنترنت ثم أعد المحاولة.",
    noTextToCopy: "لا يوجد نص لنسخه بعد.",
    copied: "تم نسخ النص إلى الحافظة.",
    copyError: "تعذر النسخ تلقائياً. حدّد النص وانسخه يدوياً.",
    processedCount: "تمت معالجة {completed} من {total} صورة",
    reviewText: "راجع النصوص وعدّلها قبل استخدامها.",
    copyAll: "نسخ الكل",
    downloadAll: "تحميل الكل ↓",
    extracting: "جاري استخراج النصوص...",
    extractButton: "استخراج النصوص من الصور",
    privacy:
      "🔒 تتم معالجة الصور داخل متصفحك ولا يتم رفع ملفاتك إلى خوادم Sahla. يلزم اتصال بالإنترنت لتحميل محرك OCR وملفات اللغات عند أول استخدام.",
    footer: "Sahla — أدواتك الرقمية، بكل سهولة.",
    ocrOptions: {
      ara: "العربية",
      eng: "الإنجليزية",
      fra: "الفرنسية",
      "ara-eng": "العربية + الإنجليزية",
      "ara-fra": "العربية + الفرنسية",
      "eng-fra": "الإنجليزية + الفرنسية",
      "ara-eng-fra": "العربية + الإنجليزية + الفرنسية",
    },
  },
  en: {
    direction: "ltr",
    backHome: "Home",
    title: "Extract Text from Images",
    description:
      "Turn images containing text into editable content that you can copy or download, with support for Arabic, French and English.",
    uploadTitle: "Drop your images here",
    uploadSubtitle: "Or click to choose images from your device",
    chooseImages: "Choose images",
    supportedFiles: "JPG · PNG · WebP · BMP — up to 15 MB per image",
    settingsTitle: "Text Extraction Settings",
    settingsDescription:
      "Choose the language in the image. If it contains more than one language, select the matching combination for better recognition.",
    textLanguage: "Text language",
    tip: "For better results, use a clear, well-lit image with straight, readable text. Extracted text may need manual review and correction.",
    selectedImages: "Selected images",
    deleteAll: "Remove all",
    noImages: "No images selected yet",
    imageSize: "Image size:",
    processingImage: "Extracting text...",
    extractionComplete: "Text extraction complete",
    noTextFound: "Processing finished, but no clear text was found",
    recognitionAccuracy: "Recognition confidence:",
    deleteImage: "Remove image",
    extractedText: "Extracted text — editable",
    copyText: "Copy text",
    downloadTxt: "Download TXT ↓",
    textPlaceholder: "No text was found. Try a clearer image or a different language.",
    preparingEngine: "Preparing the recognition engine...",
    readingImage: "Reading text from the image...",
    loadingEngine: "Loading and preparing the recognition engine...",
    processingImageNumber: "Processing image {current} of {total}...",
    invalidOCRLanguage: "The recognition language is invalid.",
    chooseImageFirst: "Choose an image first.",
    noSupportedImages: "No supported images found. Choose JPG, PNG, WebP or BMP files.",
    someImagesSkipped: "Added {added} image(s). Skipped {skipped} file(s) because they exceed 15 MB or use an unsupported format.",
    imageProcessingError: "Could not process this image.",
    engineCompleted: "Text extraction is complete.",
    someImagesFailed: "Could not process {count} image(s). Check the files and try again.",
    successNotice: "Text extracted successfully. You can now edit, copy or download it.",
    engineError: "Could not start the OCR engine. Check your internet connection and try again.",
    noTextToCopy: "There is no text to copy yet.",
    copied: "Text copied to the clipboard.",
    copyError: "Automatic copying failed. Select the text and copy it manually.",
    processedCount: "Processed {completed} of {total} image(s)",
    reviewText: "Review and edit the extracted text before using it.",
    copyAll: "Copy all",
    downloadAll: "Download all ↓",
    extracting: "Extracting text...",
    extractButton: "Extract text from images",
    privacy:
      "🔒 Your images are processed in your browser and are not uploaded to Sahla servers. An internet connection is needed to download the OCR engine and language files on first use.",
    footer: "Sahla — Your digital tools, made simple.",
    ocrOptions: {
      ara: "Arabic",
      eng: "English",
      fra: "French",
      "ara-eng": "Arabic + English",
      "ara-fra": "Arabic + French",
      "eng-fra": "English + French",
      "ara-eng-fra": "Arabic + English + French",
    },
  },
  fr: {
    direction: "ltr",
    backHome: "Accueil",
    title: "Extraire le texte des images",
    description:
      "Transformez les images contenant du texte en contenu modifiable, copiable et téléchargeable, avec la prise en charge de l’arabe, du français et de l’anglais.",
    uploadTitle: "Déposez vos images ici",
    uploadSubtitle: "Ou cliquez pour choisir des images sur votre appareil",
    chooseImages: "Choisir des images",
    supportedFiles: "JPG · PNG · WebP · BMP — jusqu’à 15 Mo par image",
    settingsTitle: "Paramètres d’extraction du texte",
    settingsDescription:
      "Choisissez la langue présente dans l’image. Si plusieurs langues sont présentes, sélectionnez la combinaison correspondante pour améliorer la reconnaissance.",
    textLanguage: "Langue du texte",
    tip: "Pour de meilleurs résultats, utilisez une image nette et bien éclairée avec un texte droit et lisible. Le texte extrait peut nécessiter une vérification et des corrections manuelles.",
    selectedImages: "Images sélectionnées",
    deleteAll: "Tout supprimer",
    noImages: "Aucune image sélectionnée",
    imageSize: "Taille de l’image :",
    processingImage: "Extraction du texte...",
    extractionComplete: "Extraction du texte terminée",
    noTextFound: "Traitement terminé, mais aucun texte lisible n’a été trouvé",
    recognitionAccuracy: "Fiabilité de la reconnaissance :",
    deleteImage: "Supprimer l’image",
    extractedText: "Texte extrait — modifiable",
    copyText: "Copier le texte",
    downloadTxt: "Télécharger TXT ↓",
    textPlaceholder: "Aucun texte trouvé. Essayez une image plus nette ou une autre langue.",
    preparingEngine: "Préparation du moteur de reconnaissance...",
    readingImage: "Lecture du texte de l’image...",
    loadingEngine: "Chargement et préparation du moteur de reconnaissance...",
    processingImageNumber: "Traitement de l’image {current} sur {total}...",
    invalidOCRLanguage: "La langue de reconnaissance n’est pas valide.",
    chooseImageFirst: "Choisissez d’abord une image.",
    noSupportedImages: "Aucune image prise en charge. Choisissez des fichiers JPG, PNG, WebP ou BMP.",
    someImagesSkipped: "{added} image(s) ajoutée(s). {skipped} fichier(s) ignoré(s), car leur taille dépasse 15 Mo ou leur format n’est pas pris en charge.",
    imageProcessingError: "Impossible de traiter cette image.",
    engineCompleted: "L’extraction du texte est terminée.",
    someImagesFailed: "Impossible de traiter {count} image(s). Vérifiez les fichiers et réessayez.",
    successNotice: "Texte extrait avec succès. Vous pouvez maintenant le modifier, le copier ou le télécharger.",
    engineError: "Impossible de démarrer le moteur OCR. Vérifiez votre connexion Internet et réessayez.",
    noTextToCopy: "Aucun texte à copier pour le moment.",
    copied: "Texte copié dans le presse-papiers.",
    copyError: "La copie automatique a échoué. Sélectionnez le texte et copiez-le manuellement.",
    processedCount: "{completed} image(s) traitée(s) sur {total}",
    reviewText: "Vérifiez et modifiez le texte extrait avant de l’utiliser.",
    copyAll: "Tout copier",
    downloadAll: "Tout télécharger ↓",
    extracting: "Extraction du texte...",
    extractButton: "Extraire le texte des images",
    privacy:
      "🔒 Vos images sont traitées dans votre navigateur et ne sont pas envoyées aux serveurs de Sahla. Une connexion Internet est nécessaire pour télécharger le moteur OCR et les fichiers de langue lors de la première utilisation.",
    footer: "Sahla — Vos outils numériques, en toute simplicité.",
    ocrOptions: {
      ara: "Arabe",
      eng: "Anglais",
      fra: "Français",
      "ara-eng": "Arabe + anglais",
      "ara-fra": "Arabe + français",
      "eng-fra": "Anglais + français",
      "ara-eng-fra": "Arabe + anglais + français",
    },
  },
} as const;

const languageOptions: {
  value: OCRLanguage;
  languages: string[];
}[] = [
  { value: "ara", languages: ["ara"] },
  { value: "eng", languages: ["eng"] },
  { value: "fra", languages: ["fra"] },
  { value: "ara-eng", languages: ["ara", "eng"] },
  { value: "ara-fra", languages: ["ara", "fra"] },
  { value: "eng-fra", languages: ["eng", "fra"] },
  { value: "ara-eng-fra", languages: ["ara", "eng", "fra"] },
];

const MAX_FILE_SIZE = 15 * 1024 * 1024;

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function isSupportedImage(file: File) {
  const extension = file.name.split(".").pop()?.toLowerCase();
  return (
    ["jpg", "jpeg", "png", "webp", "bmp"].includes(extension || "") ||
    ["image/jpeg", "image/png", "image/webp", "image/bmp"].includes(file.type)
  );
}

function downloadTextFile(fileName: string, text: string) {
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function OCRPage() {
  const [appLanguage, setAppLanguage] = useState<AppLanguage>("ar");
  const [languageReady, setLanguageReady] = useState(false);
  const [images, setImages] = useState<OCRItem[]>([]);
  const [language, setLanguage] = useState<OCRLanguage>("ara-eng-fra");
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [engineStatus, setEngineStatus] = useState("");
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const objectUrls = useRef<string[]>([]);
  const workerRef = useRef<{ terminate: () => Promise<unknown> } | null>(null);
  const t = translations[appLanguage];

  // Read the language selected on the Sahla home page before showing this tool.
  useEffect(() => {
    const readSavedLanguage = () => {
      try {
        const saved = window.localStorage.getItem("sahla-lang");
        const nextLanguage: AppLanguage =
          saved === "en" || saved === "fr" || saved === "ar" ? saved : "ar";
        setAppLanguage(nextLanguage);
        document.documentElement.lang = nextLanguage;
        document.documentElement.dir = translations[nextLanguage].direction;
      } catch {
        setAppLanguage("ar");
        document.documentElement.lang = "ar";
        document.documentElement.dir = "rtl";
      } finally {
        setLanguageReady(true);
      }
    };

    readSavedLanguage();

    // Keep the tool in sync if the saved preference changes in another tab.
    const handleStorage = (event: StorageEvent) => {
      if (event.key === "sahla-lang") readSavedLanguage();
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  useEffect(() => {
    return () => {
      objectUrls.current.forEach((url) => URL.revokeObjectURL(url));
      objectUrls.current = [];
      if (workerRef.current) {
        void workerRef.current.terminate();
        workerRef.current = null;
      }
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

  const addImages = (incoming: FileList | File[]) => {
    const selected = Array.from(incoming);
    const valid = selected.filter(isSupportedImage);
    const tooLarge = valid.filter((file) => file.size > MAX_FILE_SIZE);
    const accepted = valid.filter((file) => file.size <= MAX_FILE_SIZE);

    if (accepted.length > 0) {
      const newItems: OCRItem[] = accepted.map((file) => ({
        id: `${file.name}-${file.size}-${file.lastModified}-${Math.random()}`,
        file,
        preview: createManagedUrl(file),
        text: "",
        confidence: null,
        status: "idle",
      }));
      setImages((current) => [...current, ...newItems]);
    }

    if (accepted.length === 0) {
      setError(selected.length === 0 ? t.chooseImageFirst : t.noSupportedImages);
    } else if (tooLarge.length > 0 || accepted.length < selected.length) {
      setError(
        t.someImagesSkipped
          .replace("{added}", String(accepted.length))
          .replace("{skipped}", String(selected.length - accepted.length))
      );
    } else {
      setError("");
    }
    setNotice("");
  };

  const resetResults = () => {
    setImages((current) =>
      current.map((item) => ({
        ...item,
        text: "",
        confidence: null,
        status: "idle",
        error: undefined,
      }))
    );
    setProgress(0);
    setEngineStatus("");
  };

  const changeLanguage = (value: OCRLanguage) => {
    if (processing) return;
    setLanguage(value);
    resetResults();
    setError("");
    setNotice("");
  };

  const removeImage = (id: string) => {
    if (processing) return;
    const removed = images.find((item) => item.id === id);
    if (removed) releaseUrl(removed.preview);
    setImages((current) => current.filter((item) => item.id !== id));
    setError("");
    setNotice("");
  };

  const clearImages = () => {
    if (processing) return;
    images.forEach((item) => releaseUrl(item.preview));
    setImages([]);
    setProgress(0);
    setEngineStatus("");
    setError("");
    setNotice("");
  };

  const extractText = async () => {
    if (images.length === 0 || processing) return;

    setProcessing(true);
    setProgress(0);
    setError("");
    setNotice("");
    setEngineStatus(t.preparingEngine);

    const selectedImages = [...images];
    const selectedLanguage = languageOptions.find((item) => item.value === language);

    if (!selectedLanguage) {
      setError(t.invalidOCRLanguage);
      setProcessing(false);
      return;
    }

    let worker: {
      recognize: (image: string) => Promise<{ data: { text: string; confidence: number } }>;
      terminate: () => Promise<unknown>;
    } | null = null;
    let failedCount = 0;
    let activeIndex = 0;

    try {
      const { createWorker } = await import("tesseract.js");
      worker = await createWorker(selectedLanguage.languages, 1, {
        logger: (message: { status: string; progress: number }) => {
          if (message.status === "recognizing text") {
            const currentProgress = Math.max(0, Math.min(1, message.progress || 0));
            setEngineStatus(t.readingImage);
            setProgress(
              Math.round(((activeIndex + currentProgress) / selectedImages.length) * 100)
            );
          } else if (message.status) {
            setEngineStatus(t.loadingEngine);
          }
        },
      });
      workerRef.current = worker;

      for (let index = 0; index < selectedImages.length; index++) {
        activeIndex = index;
        const item = selectedImages[index];

        setImages((current) =>
          current.map((saved) =>
            saved.id === item.id
              ? { ...saved, status: "processing", error: undefined, text: "", confidence: null }
              : saved
          )
        );
        setEngineStatus(
          t.processingImageNumber
            .replace("{current}", String(index + 1))
            .replace("{total}", String(selectedImages.length))
        );
        setProgress(Math.round((index / selectedImages.length) * 100));

        try {
          const result = await worker.recognize(item.preview);
          const extractedText = result.data.text?.trim() || "";

          setImages((current) =>
            current.map((saved) =>
              saved.id === item.id
                ? {
                    ...saved,
                    text: extractedText,
                    confidence: Number.isFinite(result.data.confidence)
                      ? Math.round(result.data.confidence)
                      : null,
                    status: "done",
                    error: undefined,
                  }
                : saved
            )
          );
        } catch (itemError) {
          console.error("OCR image processing failed:", itemError);
          failedCount++;
          setImages((current) =>
            current.map((saved) =>
              saved.id === item.id
                ? {
                    ...saved,
                    status: "error",
                    error: t.imageProcessingError,
                  }
                : saved
            )
          );
        }

        setProgress(Math.round(((index + 1) / selectedImages.length) * 100));
      }

      setEngineStatus(t.engineCompleted);
      if (failedCount > 0) {
        setError(t.someImagesFailed.replace("{count}", String(failedCount)));
      } else {
        setNotice(t.successNotice);
      }
    } catch (engineError) {
      console.error("OCR engine failed:", engineError);
      setError(t.engineError);
    } finally {
      if (worker) {
        try {
          await worker.terminate();
        } catch {
          // Ignore cleanup errors after OCR has finished.
        }
      }
      workerRef.current = null;
      setProcessing(false);
    }
  };

  const copyText = async (text: string) => {
    if (!text.trim()) {
      setError(t.noTextToCopy);
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      setNotice(t.copied);
      setError("");
    } catch {
      setError(t.copyError);
    }
  };

  const downloadOne = (item: OCRItem) => {
    if (!item.text.trim()) return;
    const originalName = item.file.name.replace(/\.[^.]+$/, "");
    downloadTextFile(`${originalName}-sahla-ocr.txt`, item.text);
  };

  const completedItems = images.filter((item) => item.status === "done");
  const completedCount = completedItems.length;
  const allText = completedItems
    .filter((item) => item.text.trim())
    .map((item) => `--- ${item.file.name} ---\n${item.text}`)
    .join("\n\n");
  const hasText = completedItems.some((item) => item.text.trim().length > 0);

  const downloadAll = () => {
    if (!allText.trim()) return;
    downloadTextFile("sahla-ocr-results.txt", allText);
  };

  // Do not briefly render Arabic before the saved site language is restored.
  if (!languageReady) {
    return <main className="min-h-screen bg-[#f7f8fc]" aria-busy="true" />;
  }

  return (
    <main
      dir={t.direction}
      lang={appLanguage}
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
            ← {t.backHome}
          </a>
        </header>

        {/* TITLE */}
        <section className="mb-9 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-3xl">
            🔎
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
            onDragOver={(event) => {
              event.preventDefault();
              if (!processing) setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => {
              event.preventDefault();
              setDragging(false);
              if (!processing) addImages(event.dataTransfer.files);
            }}
            className={`flex flex-col items-center justify-center rounded-3xl border-2 border-dashed px-5 py-12 text-center transition sm:py-16 ${
              dragging
                ? "border-indigo-500 bg-indigo-100"
                : "border-indigo-200 bg-indigo-50/50 hover:border-indigo-500 hover:bg-indigo-50"
            } ${processing ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
          >
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/bmp,.jpg,.jpeg,.png,.webp,.bmp"
              multiple
              disabled={processing}
              className="hidden"
              onChange={(event) => {
                if (event.target.files) addImages(event.target.files);
                event.target.value = "";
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
            <p className="mt-4 text-xs text-slate-400">{t.supportedFiles}</p>
          </label>

          {/* OCR SETTINGS */}
          <div className="mt-8 rounded-2xl border border-slate-100 bg-slate-50 p-5 sm:p-6">
            <h3 className="text-base font-black text-slate-800">{t.settingsTitle}</h3>
            <p className="mt-2 text-xs leading-6 text-slate-400">{t.settingsDescription}</p>

            <div className="mt-5">
              <label htmlFor="ocr-language" className="mb-2 block text-sm font-bold text-slate-600">
                {t.textLanguage}
              </label>
              <select
                id="ocr-language"
                value={language}
                disabled={processing}
                onChange={(event) => changeLanguage(event.target.value as OCRLanguage)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 disabled:opacity-40"
              >
                {languageOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {t.ocrOptions[option.value]}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5 flex items-start gap-3 rounded-xl border border-indigo-100 bg-white p-4">
              <span className="text-xl">💡</span>
              <p className="text-xs leading-6 text-slate-500">{t.tip}</p>
            </div>
          </div>

          {/* SELECTED IMAGES */}
          <div className="mt-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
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
                          {t.imageSize} {formatSize(item.file.size)}
                        </p>
                        {item.status === "processing" && (
                          <p className="mt-2 text-xs font-bold text-indigo-600">{t.processingImage}</p>
                        )}
                        {item.status === "done" && (
                          <p className="mt-2 text-xs font-bold text-emerald-600">
                            {item.text.trim() ? t.extractionComplete : t.noTextFound}
                            {item.confidence !== null ? ` · ${t.recognitionAccuracy} ${item.confidence}%` : ""}
                          </p>
                        )}
                        {item.status === "error" && (
                          <p className="mt-2 text-xs font-bold text-red-500">{item.error}</p>
                        )}
                      </div>
                      <button
                        onClick={() => removeImage(item.id)}
                        disabled={processing}
                        aria-label={t.deleteImage}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-lg text-red-500 transition hover:bg-red-100 disabled:opacity-30"
                      >
                        ×
                      </button>
                    </div>

                    {item.status === "done" && (
                      <div className="mt-5 border-t border-slate-100 pt-5">
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                          <span className="text-xs font-bold text-slate-500">{t.extractedText}</span>
                          <div className="flex flex-wrap gap-2">
                            <button
                              onClick={() => void copyText(item.text)}
                              disabled={!item.text.trim()}
                              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600 disabled:opacity-40"
                            >
                              {t.copyText}
                            </button>
                            <button
                              onClick={() => downloadOne(item)}
                              disabled={!item.text.trim()}
                              className="rounded-lg bg-indigo-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-indigo-700 disabled:opacity-40"
                            >
                              {t.downloadTxt}
                            </button>
                          </div>
                        </div>
                        <textarea
                          value={item.text}
                          onChange={(event) =>
                            setImages((current) =>
                              current.map((saved) =>
                                saved.id === item.id ? { ...saved, text: event.target.value } : saved
                              )
                            )
                          }
                          dir="auto"
                          rows={Math.min(12, Math.max(5, item.text.split("\n").length + 2))}
                          placeholder={t.textPlaceholder}
                          className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-700 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                        />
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
              <div className="mb-3 flex flex-wrap justify-between gap-2 text-xs font-bold text-indigo-700">
                <span>{engineStatus || t.extracting}</span>
                <span>{progress}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-indigo-100">
                <div
                  className="h-full rounded-full bg-indigo-600 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {/* SUMMARY */}
          {completedCount > 0 && !processing && (
            <div className="mt-7 rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-black text-emerald-800">
                    {t.processedCount
                      .replace("{completed}", String(completedCount))
                      .replace("{total}", String(images.length))}
                  </h3>
                  <p className="mt-1 text-xs leading-6 text-slate-500">{t.reviewText}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => void copyText(allText)}
                    disabled={!hasText}
                    className="rounded-xl border border-emerald-200 bg-white px-4 py-2.5 text-xs font-bold text-emerald-700 transition hover:bg-emerald-100 disabled:opacity-40"
                  >
                    {t.copyAll}
                  </button>
                  <button
                    onClick={downloadAll}
                    disabled={!hasText}
                    className="rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-700 disabled:opacity-40"
                  >
                    {t.downloadAll}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ERROR / NOTICE */}
          {error && (
            <div role="alert" className="mt-5 rounded-xl bg-red-50 p-4 text-sm font-semibold leading-6 text-red-600">
              {error}
            </div>
          )}
          {notice && (
            <div role="status" className="mt-5 rounded-xl bg-emerald-50 p-4 text-sm font-semibold leading-6 text-emerald-700">
              {notice}
            </div>
          )}

          {/* MAIN BUTTON */}
          <button
            onClick={extractText}
            disabled={images.length === 0 || processing}
            className="mt-7 flex w-full items-center justify-center gap-3 rounded-2xl bg-indigo-600 py-5 text-base font-black text-white shadow-xl shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
          >
            {processing ? (
              <>
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                {t.extracting}
              </>
            ) : (
              <>
                {t.extractButton}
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
