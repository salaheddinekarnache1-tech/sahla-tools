
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Lang = "ar" | "en" | "fr";

const content = {
  ar: {
    label: "تعرف على Sahla",
    title: "نجعل التعامل مع ملفاتك أسهل.",
    intro:
      "Sahla منصة مجانية تضم مجموعة من الأدوات عبر الإنترنت لمساعدتك على إنجاز مهامك اليومية المتعلقة بملفات PDF والصور بسهولة وسرعة.",
    missionTitle: "مهمتنا",
    mission:
      "نؤمن بأن الأدوات الرقمية المفيدة يجب أن تكون بسيطة ومتاحة للجميع. لذلك نعمل على تقديم أدوات سهلة الاستخدام تساعدك على إنجاز مهامك دون تعقيد.",
    featuresTitle: "ماذا يقدم Sahla؟",
    features: [
      {
        icon: "📄",
        title: "أدوات PDF",
        description:
          "دمج ملفات PDF وتقسيمها وضغطها وتدوير صفحاتها وتحويل الصور إلى PDF.",
      },
      {
        icon: "🖼️",
        title: "أدوات الصور",
        description:
          "ضغط الصور وتحويل صيغها وتغيير أبعادها وإزالة الخلفيات.",
      },
      {
        icon: "✨",
        title: "أدوات إضافية",
        description:
          "استخراج النصوص من الصور باستخدام OCR وإنشاء رموز QR.",
      },
    ],
    privacyTitle: "نحن نهتم بخصوصيتك",
    privacy:
      "تعمل العديد من أدوات Sahla مباشرة داخل متصفحك، دون الحاجة إلى رفع ملفاتك إلى خوادمنا. وقد تحتاج بعض الأدوات إلى تنزيل موارد إضافية حتى تعمل.",
    closing: "شكرًا لاستخدامك Sahla.",
    home: "الصفحة الرئيسية",
    tools: "اكتشف الأدوات",
    privacyLink: "سياسة الخصوصية",
  },
  en: {
    label: "About Sahla",
    title: "Making your file tasks easier.",
    intro:
      "Sahla is a free collection of online tools designed to help you complete everyday tasks involving PDF files and images with ease.",
    missionTitle: "Our Mission",
    mission:
      "We believe useful digital tools should be simple and accessible. Our goal is to provide straightforward tools that help people get things done without unnecessary complexity.",
    featuresTitle: "What does Sahla offer?",
    features: [
      {
        icon: "📄",
        title: "PDF Tools",
        description:
          "Merge, split, compress and rotate PDF files, and convert images into PDF documents.",
      },
      {
        icon: "🖼️",
        title: "Image Tools",
        description:
          "Compress images, convert formats, resize dimensions and remove backgrounds.",
      },
      {
        icon: "✨",
        title: "More Tools",
        description:
          "Extract text from images with OCR and create QR codes.",
      },
    ],
    privacyTitle: "Your Privacy Matters",
    privacy:
      "Many Sahla tools work directly in your browser without requiring you to upload your files to our servers. Some tools may download additional resources to function.",
    closing: "Thank you for using Sahla.",
    home: "Home",
    tools: "Explore Tools",
    privacyLink: "Privacy Policy",
  },
  fr: {
    label: "À propos de Sahla",
    title: "Vos fichiers, plus faciles à gérer.",
    intro:
      "Sahla est une plateforme gratuite proposant des outils en ligne pour vous aider à effectuer facilement vos tâches quotidiennes liées aux fichiers PDF et aux images.",
    missionTitle: "Notre mission",
    mission:
      "Nous pensons que les outils numériques utiles doivent être simples et accessibles. Notre objectif est de proposer des outils faciles à utiliser pour simplifier vos tâches.",
    featuresTitle: "Que propose Sahla ?",
    features: [
      {
        icon: "📄",
        title: "Outils PDF",
        description:
          "Fusionner, diviser, compresser et faire pivoter des fichiers PDF, ainsi que convertir des images en PDF.",
      },
      {
        icon: "🖼️",
        title: "Outils d’image",
        description:
          "Compresser les images, convertir leurs formats, modifier leurs dimensions et supprimer les arrière-plans.",
      },
      {
        icon: "✨",
        title: "Autres outils",
        description:
          "Extraire du texte des images avec l’OCR et créer des codes QR.",
      },
    ],
    privacyTitle: "Votre confidentialité compte",
    privacy:
      "De nombreux outils Sahla fonctionnent directement dans votre navigateur sans nécessiter l’envoi de vos fichiers vers nos serveurs. Certains outils peuvent télécharger des ressources supplémentaires pour fonctionner.",
    closing: "Merci d’utiliser Sahla.",
    home: "Accueil",
    tools: "Découvrir les outils",
    privacyLink: "Politique de confidentialité",
  },
};

export default function AboutPage() {
  const [lang, setLang] = useState<Lang>("ar");

  useEffect(() => {
    const saved = localStorage.getItem("sahla-lang");
    if (saved === "ar" || saved === "en" || saved === "fr") {
      setLang(saved);
    }
  }, []);

  const t = content[lang];
  const rtl = lang === "ar";

  return (
    <main
      dir={rtl ? "rtl" : "ltr"}
      lang={lang}
      className="min-h-screen bg-slate-50 text-slate-900"
    >
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <Link href="/" className="text-2xl font-extrabold tracking-tight text-blue-600">
            Sahla
          </Link>

          <Link
            href="/"
            className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold transition hover:bg-slate-100"
          >
            {t.home}
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-16">
        <section className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200 sm:p-12">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">
            {t.label}
          </span>

          <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            {t.title}
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-9 text-slate-600">
            {t.intro}
          </p>

          <div className="mt-12 border-t border-slate-100 pt-8">
            <h2 className="text-2xl font-bold">{t.missionTitle}</h2>
            <p className="mt-4 text-base leading-8 text-slate-600">
              {t.mission}
            </p>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-extrabold">{t.featuresTitle}</h2>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {t.features.map((feature) => (
              <article
                key={feature.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="text-3xl">{feature.icon}</div>
                <h3 className="mt-4 text-lg font-bold">{feature.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-3xl bg-blue-600 p-8 text-white sm:p-10">
          <h2 className="text-2xl font-extrabold">{t.privacyTitle}</h2>
          <p className="mt-4 leading-8 text-blue-50">{t.privacy}</p>
        </section>

        <section className="py-12 text-center">
          <p className="text-lg font-semibold">{t.closing}</p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="rounded-xl bg-blue-600 px-6 py-3 font-bold text-white transition hover:bg-blue-700"
            >
              {t.tools}
            </Link>

            <Link
              href="/privacy-policy"
              className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-bold transition hover:bg-slate-100"
            >
              {t.privacyLink}
            </Link>
          </div>
        </section>
      </div>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500">
        © 2026 Sahla. All rights reserved.
      </footer>
    </main>
  );
}
