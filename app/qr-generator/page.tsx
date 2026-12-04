"use client";

import { useEffect, useRef, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

type ContentType = "url" | "text";
type ErrorLevel = "L" | "M" | "Q" | "H";
type SiteLanguage = "ar" | "en" | "fr";

const translations: Record<SiteLanguage, {
  dir: "rtl" | "ltr";
  home: string;
  title: string;
  description: string;
  contentTypeTitle: string;
  urlType: string;
  textType: string;
  enterUrl: string;
  enterText: string;
  textPlaceholder: string;
  invalidUrl: string;
  validUrl: string;
  colorsTitle: string;
  foreground: string;
  background: string;
  size: string;
  errorCorrection: string;
  levelLow: string;
  levelMedium: string;
  levelGood: string;
  levelHigh: string;
  levelHelp: string;
  reset: string;
  previewTitle: string;
  previewDescription: string;
  enterValidContent: string;
  contentInside: string;
  noContent: string;
  download: string;
  copy: string;
  downloaded: string;
  copied: string;
  errors: {
    invalidContent: string;
    createImage: string;
    download: string;
    copy: string;
    copyFailed: string;
  };
  info: {
    fast: string;
    fastDescription: string;
    customizable: string;
    customizableDescription: string;
    privacy: string;
    privacyDescription: string;
  };
  footer: string;
}> = {
  ar: {
    dir: "rtl",
    home: "الصفحة الرئيسية",
    title: "مولّد رموز QR",
    description: "أنشئ رمز QR خاصاً بك لأي رابط أو نص. خصّص الألوان والحجم وحمّل الرمز مجاناً.",
    contentTypeTitle: "ماذا تريد أن يحتوي رمز QR؟",
    urlType: "رابط Website",
    textType: "نص Text",
    enterUrl: "أدخل الرابط",
    enterText: "أدخل النص",
    textPlaceholder: "اكتب النص الذي تريد تحويله إلى QR...",
    invalidUrl: "الرجاء إدخال رابط صحيح.",
    validUrl: "الرابط جاهز لإنشاء رمز QR",
    colorsTitle: "تخصيص الألوان",
    foreground: "لون الرمز",
    background: "لون الخلفية",
    size: "حجم رمز QR",
    errorCorrection: "مستوى تصحيح الأخطاء",
    levelLow: "منخفض L",
    levelMedium: "متوسط M",
    levelGood: "جيد Q",
    levelHigh: "مرتفع H",
    levelHelp: "المستوى المرتفع يساعد على قراءة الرمز عند تلف جزء منه، لكنه قد يجعل نمطه أكثر كثافة.",
    reset: "إعادة الإعدادات الافتراضية",
    previewTitle: "معاينة رمز QR",
    previewDescription: "يتم تحديث الرمز تلقائياً عند تعديل المحتوى.",
    enterValidContent: "أدخل محتوى صحيحاً لعرض رمز QR",
    contentInside: "المحتوى داخل الرمز",
    noContent: "لا يوجد محتوى بعد",
    download: "تحميل QR بصيغة PNG",
    copy: "نسخ المحتوى",
    downloaded: "تم تحميل رمز QR بنجاح!",
    copied: "تم نسخ المحتوى بنجاح!",
    errors: {
      invalidContent: "أدخل محتوى صحيحاً أولاً.",
      createImage: "تعذر إنشاء صورة QR.",
      download: "حدث خطأ أثناء تحميل رمز QR.",
      copy: "تعذر نسخ المحتوى من المتصفح.",
      copyFailed: "لا يوجد محتوى لنسخه.",
    },
    info: {
      fast: "سريع",
      fastDescription: "إنشاء الرمز مباشرة أثناء الكتابة.",
      customizable: "قابل للتخصيص",
      customizableDescription: "اختر اللون والحجم المناسبين.",
      privacy: "خصوصية",
      privacyDescription: "يتم إنشاء الرمز داخل متصفحك.",
    },
    footer: "Sahla — أدواتك الرقمية، بكل سهولة.",
  },
  en: {
    dir: "ltr",
    home: "Home",
    title: "QR Code Generator",
    description: "Create your own QR code for any link or text. Customize its colors and size, then download it for free.",
    contentTypeTitle: "What should your QR code contain?",
    urlType: "Website URL",
    textType: "Text",
    enterUrl: "Enter a URL",
    enterText: "Enter text",
    textPlaceholder: "Write the text you want to turn into a QR code...",
    invalidUrl: "Please enter a valid URL.",
    validUrl: "Your URL is ready for QR code generation",
    colorsTitle: "Customize colors",
    foreground: "Code color",
    background: "Background color",
    size: "QR code size",
    errorCorrection: "Error correction level",
    levelLow: "Low L",
    levelMedium: "Medium M",
    levelGood: "Quartile Q",
    levelHigh: "High H",
    levelHelp: "A higher level helps the code remain readable if part of it is damaged, but makes its pattern denser.",
    reset: "Reset to defaults",
    previewTitle: "QR code preview",
    previewDescription: "The code updates automatically when you change the content.",
    enterValidContent: "Enter valid content to preview your QR code",
    contentInside: "Content in the code",
    noContent: "No content yet",
    download: "Download QR as PNG",
    copy: "Copy content",
    downloaded: "QR code downloaded successfully!",
    copied: "Content copied successfully!",
    errors: {
      invalidContent: "Please enter valid content first.",
      createImage: "Could not create the QR image.",
      download: "An error occurred while downloading the QR code.",
      copy: "Could not copy the content from your browser.",
      copyFailed: "There is no content to copy.",
    },
    info: {
      fast: "Fast",
      fastDescription: "Generate your code as you type.",
      customizable: "Customizable",
      customizableDescription: "Choose the colors and size you prefer.",
      privacy: "Private",
      privacyDescription: "Your QR code is generated in your browser.",
    },
    footer: "Sahla — Your digital tools, made simple.",
  },
  fr: {
    dir: "ltr",
    home: "Accueil",
    title: "Générateur de code QR",
    description: "Créez votre propre code QR pour un lien ou un texte. Personnalisez ses couleurs et sa taille, puis téléchargez-le gratuitement.",
    contentTypeTitle: "Que doit contenir votre code QR ?",
    urlType: "Lien de site web",
    textType: "Texte",
    enterUrl: "Saisissez un lien",
    enterText: "Saisissez le texte",
    textPlaceholder: "Écrivez le texte que vous souhaitez convertir en code QR...",
    invalidUrl: "Veuillez saisir un lien valide.",
    validUrl: "Votre lien est prêt pour la création du code QR",
    colorsTitle: "Personnaliser les couleurs",
    foreground: "Couleur du code",
    background: "Couleur de fond",
    size: "Taille du code QR",
    errorCorrection: "Niveau de correction d'erreur",
    levelLow: "Faible L",
    levelMedium: "Moyen M",
    levelGood: "Bon Q",
    levelHigh: "Élevé H",
    levelHelp: "Un niveau élevé permet de lire le code même si une partie est endommagée, mais rend son motif plus dense.",
    reset: "Rétablir les paramètres par défaut",
    previewTitle: "Aperçu du code QR",
    previewDescription: "Le code se met à jour automatiquement lorsque vous modifiez le contenu.",
    enterValidContent: "Saisissez un contenu valide pour afficher votre code QR",
    contentInside: "Contenu du code",
    noContent: "Aucun contenu pour le moment",
    download: "Télécharger le QR en PNG",
    copy: "Copier le contenu",
    downloaded: "Code QR téléchargé avec succès !",
    copied: "Contenu copié avec succès !",
    errors: {
      invalidContent: "Veuillez d'abord saisir un contenu valide.",
      createImage: "Impossible de créer l'image du code QR.",
      download: "Une erreur est survenue lors du téléchargement du code QR.",
      copy: "Impossible de copier le contenu depuis votre navigateur.",
      copyFailed: "Il n'y a aucun contenu à copier.",
    },
    info: {
      fast: "Rapide",
      fastDescription: "Le code est généré au fur et à mesure de la saisie.",
      customizable: "Personnalisable",
      customizableDescription: "Choisissez les couleurs et la taille souhaitées.",
      privacy: "Confidentialité",
      privacyDescription: "Le code est généré directement dans votre navigateur.",
    },
    footer: "Sahla — Vos outils numériques en toute simplicité.",
  },
};

export default function QRGeneratorPage() {
  const [siteLanguage, setSiteLanguage] = useState<SiteLanguage>("ar");
  const [languageReady, setLanguageReady] = useState(false);
  const [contentType, setContentType] = useState<ContentType>("url");
  const [value, setValue] = useState("https://example.com");
  const [foreground, setForeground] = useState("#171a2b");
  const [background, setBackground] = useState("#ffffff");
  const [size, setSize] = useState(320);
  const [level, setLevel] = useState<ErrorLevel>("M");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const qrRef = useRef<HTMLCanvasElement>(null);

  // Read the language selected on the Sahla homepage before showing the tool.
  useEffect(() => {
    let savedLanguage: SiteLanguage = "ar";

    try {
      const saved = localStorage.getItem("sahla-lang");
      if (saved === "ar" || saved === "en" || saved === "fr") {
        savedLanguage = saved;
      }
    } catch {
      // Use Arabic as the default if localStorage is unavailable.
    }

    setSiteLanguage(savedLanguage);
    document.documentElement.lang = savedLanguage;
    document.documentElement.dir = translations[savedLanguage].dir;
    setLanguageReady(true);
  }, []);

  const t = translations[siteLanguage];
  const dir = t.dir;

  const trimmedValue = value.trim();

  // Prepare and validate the QR content.
  const qrValue = (() => {
    if (!trimmedValue) return "";

    if (contentType === "text") {
      return trimmedValue;
    }

    const normalized = /^https?:\/\//i.test(trimmedValue)
      ? trimmedValue
      : `https://${trimmedValue}`;

    try {
      const parsed = new URL(normalized);

      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
        return "";
      }

      return normalized;
    } catch {
      return "";
    }
  })();

  const isValid = qrValue.length > 0;

  // Download QR code as PNG.
  const downloadQRCode = async () => {
    const canvas = qrRef.current;

    if (!canvas || !isValid) {
      setError(t.errors.invalidContent);
      return;
    }

    setError("");
    setSuccess("");

    try {
      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (result) => {
            if (result) resolve(result);
            else reject(new Error(t.errors.createImage));
          },
          "image/png"
        );
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "sahla-qr-code.png";

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.setTimeout(() => URL.revokeObjectURL(url), 1000);

      setSuccess(t.downloaded);
    } catch (err) {
      console.error(err);
      setError(t.errors.download);
    }
  };

  const copyContent = async () => {
    if (!isValid) {
      setError(t.errors.copyFailed);
      setSuccess("");
      return;
    }

    try {
      await navigator.clipboard.writeText(qrValue);
      setSuccess(t.copied);
      setError("");
    } catch {
      setError(t.errors.copy);
      setSuccess("");
    }
  };

  const resetSettings = () => {
    setForeground("#171a2b");
    setBackground("#ffffff");
    setSize(320);
    setLevel("M");
    setError("");
    setSuccess("");
  };

  if (!languageReady) {
    return <main className="min-h-screen bg-[#f7f8fc]" aria-busy="true" />;
  }

  return (
    <main
      dir={dir}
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
            {dir === "rtl" ? "←" : "→"} {t.home}
          </a>
        </header>

        {/* TITLE */}
        <section className="mb-9 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-3xl">
            ▦
          </div>
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
            {t.title}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
            {t.description}
          </p>
        </section>

        {/* MAIN CARD */}
        <section className="grid gap-7 rounded-[2rem] border border-slate-100 bg-white p-5 shadow-xl shadow-slate-200/60 lg:grid-cols-[1.1fr_.9fr] lg:p-9">
          {/* SETTINGS SIDE */}
          <div>
            {/* TYPE SELECTOR */}
            <h3 className="text-base font-black text-slate-800">
              {t.contentTypeTitle}
            </h3>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                onClick={() => {
                  setContentType("url");
                  setSuccess("");
                  setError("");
                }}
                className={`rounded-xl border-2 py-4 text-sm font-black transition ${
                  contentType === "url"
                    ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                    : "border-slate-200 bg-white text-slate-500 hover:border-indigo-200"
                }`}
              >
                <span className="block text-xl">🔗</span>
                <span className="mt-2 block">{t.urlType}</span>
              </button>

              <button
                onClick={() => {
                  setContentType("text");
                  setSuccess("");
                  setError("");
                }}
                className={`rounded-xl border-2 py-4 text-sm font-black transition ${
                  contentType === "text"
                    ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                    : "border-slate-200 bg-white text-slate-500 hover:border-indigo-200"
                }`}
              >
                <span className="block text-xl">📝</span>
                <span className="mt-2 block">{t.textType}</span>
              </button>
            </div>

            {/* CONTENT INPUT */}
            <div className="mt-7">
              <label className="mb-3 block text-sm font-bold text-slate-600">
                {contentType === "url" ? t.enterUrl : t.enterText}
              </label>

              {contentType === "url" ? (
                <input
                  type="url"
                  value={value}
                  onChange={(event) => {
                    setValue(event.target.value);
                    setSuccess("");
                    setError("");
                  }}
                  placeholder="example.com"
                  dir="ltr"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-left text-sm font-medium text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                />
              ) : (
                <textarea
                  value={value}
                  onChange={(event) => {
                    setValue(event.target.value);
                    setSuccess("");
                    setError("");
                  }}
                  rows={4}
                  dir="auto"
                  placeholder={t.textPlaceholder}
                  className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-start text-sm leading-7 text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                />
              )}

              {contentType === "url" && trimmedValue && !isValid && (
                <p className="mt-2 text-xs font-semibold text-red-500">
                  {t.invalidUrl}
                </p>
              )}
              {contentType === "url" && isValid && (
                <p className="mt-2 text-xs text-emerald-600">
                  ✓ {t.validUrl}
                </p>
              )}
            </div>

            {/* COLOR SETTINGS */}
            <div className="mt-8">
              <h3 className="text-sm font-black text-slate-700">
                {t.colorsTitle}
              </h3>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <label className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <span className="mb-3 block text-xs font-bold text-slate-600">
                    {t.foreground}
                  </span>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={foreground}
                      onChange={(event) => setForeground(event.target.value)}
                      className="h-10 w-12 cursor-pointer rounded-lg border-0 bg-transparent"
                    />
                    <span className="text-xs font-bold text-slate-500" dir="ltr">
                      {foreground}
                    </span>
                  </div>
                </label>

                <label className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <span className="mb-3 block text-xs font-bold text-slate-600">
                    {t.background}
                  </span>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={background}
                      onChange={(event) => setBackground(event.target.value)}
                      className="h-10 w-12 cursor-pointer rounded-lg border-0 bg-transparent"
                    />
                    <span className="text-xs font-bold text-slate-500" dir="ltr">
                      {background}
                    </span>
                  </div>
                </label>
              </div>
            </div>

            {/* SIZE */}
            <div className="mt-7">
              <div className="mb-3 flex items-center justify-between gap-3">
                <label className="text-sm font-bold text-slate-600">
                  {t.size}
                </label>
                <span className="rounded-lg bg-indigo-50 px-3 py-2 text-xs font-black text-indigo-600" dir="ltr">
                  {size}px
                </span>
              </div>
              <input
                type="range"
                min="160"
                max="600"
                step="40"
                value={size}
                onChange={(event) => setSize(Number(event.target.value))}
                className="w-full cursor-pointer accent-indigo-600"
              />
            </div>

            {/* ERROR CORRECTION */}
            <div className="mt-7">
              <label className="mb-3 block text-sm font-bold text-slate-600">
                {t.errorCorrection}
              </label>
              <select
                value={level}
                onChange={(event) => setLevel(event.target.value as ErrorLevel)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-700 outline-none focus:border-indigo-400"
              >
                <option value="L">{t.levelLow}</option>
                <option value="M">{t.levelMedium}</option>
                <option value="Q">{t.levelGood}</option>
                <option value="H">{t.levelHigh}</option>
              </select>
              <p className="mt-2 text-xs leading-6 text-slate-400">
                {t.levelHelp}
              </p>
            </div>

            {/* RESET */}
            <button
              onClick={resetSettings}
              className="mt-6 w-full rounded-xl border border-slate-200 bg-white py-3 text-xs font-bold text-slate-500 transition hover:border-indigo-300 hover:text-indigo-600"
            >
              ↺ {t.reset}
            </button>
          </div>

          {/* PREVIEW SIDE */}
          <div className="flex flex-col">
            <div className="flex-1 rounded-3xl border border-slate-100 bg-slate-50 p-5 sm:p-7">
              <div className="mb-5 text-center">
                <h3 className="text-base font-black text-slate-800">
                  {t.previewTitle}
                </h3>
                <p className="mt-2 text-xs text-slate-400">
                  {t.previewDescription}
                </p>
              </div>

              <div className="flex min-h-[330px] items-center justify-center rounded-2xl bg-white p-5 shadow-sm">
                {isValid ? (
                  <div
                    className="max-w-full overflow-hidden rounded-xl p-2"
                    style={{ backgroundColor: background }}
                  >
                    <QRCodeCanvas
                      ref={qrRef}
                      value={qrValue}
                      size={size}
                      level={level}
                      fgColor={foreground}
                      bgColor={background}
                      marginSize={4}
                      title="Sahla QR Code"
                      style={{
                        display: "block",
                        width: "min(100%, 320px)",
                        height: "auto",
                      }}
                    />
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="text-6xl text-slate-200">▦</div>
                    <p className="mt-4 text-sm font-bold text-slate-400">
                      {t.enterValidContent}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-5 rounded-xl bg-white p-4">
                <p className="text-xs font-bold text-slate-400">
                  {t.contentInside}
                </p>
                <p className="mt-2 break-all text-sm font-semibold text-slate-700" dir="auto">
                  {isValid ? qrValue : t.noContent}
                </p>
              </div>
            </div>

            {/* DOWNLOAD */}
            <button
              onClick={downloadQRCode}
              disabled={!isValid}
              className="mt-5 flex w-full items-center justify-center gap-3 rounded-2xl bg-indigo-600 py-5 text-base font-black text-white shadow-xl shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
            >
              {t.download}
              <span className="text-xl">↓</span>
            </button>

            <button
              onClick={copyContent}
              disabled={!isValid}
              className="mt-3 w-full rounded-xl border border-slate-200 bg-white py-3.5 text-xs font-bold text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600 disabled:opacity-40"
            >
              {t.copy}
            </button>

            {success && (
              <div
                role="status"
                className="mt-4 rounded-xl bg-emerald-50 p-4 text-center text-sm font-bold text-emerald-700"
              >
                ✓ {success}
              </div>
            )}
            {error && (
              <div
                role="alert"
                className="mt-4 rounded-xl bg-red-50 p-4 text-center text-sm font-semibold text-red-600"
              >
                {error}
              </div>
            )}
          </div>
        </section>

        {/* INFO */}
        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-100 bg-white p-5 text-center">
            <div className="text-2xl">⚡</div>
            <h3 className="mt-3 text-sm font-black">{t.info.fast}</h3>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              {t.info.fastDescription}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-white p-5 text-center">
            <div className="text-2xl">🎨</div>
            <h3 className="mt-3 text-sm font-black">{t.info.customizable}</h3>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              {t.info.customizableDescription}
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
        <div className="mt-8 text-center">
          <p className="text-xs leading-6 text-slate-400">{t.footer}</p>
        </div>
      </div>
    </main>
  );
}
