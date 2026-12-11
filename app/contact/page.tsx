
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Lang = "ar" | "en" | "fr";

const EMAIL = "sahlatools1@gmail.com";

const content = {
  ar: {
    label: "نحن هنا لمساعدتك",
    title: "تواصل معنا",
    intro:
      "هل لديك سؤال أو اقتراح أو واجهت مشكلة أثناء استخدام أدوات Sahla؟ يسعدنا استقبال رسالتك وملاحظاتك.",
    emailTitle: "راسلنا عبر البريد الإلكتروني",
    emailDescription:
      "يمكنك التواصل معنا مباشرة عبر عنوان البريد الإلكتروني التالي:",
    button: "إرسال رسالة",
    topicsTitle: "ما الذي يمكنك التواصل معنا بشأنه؟",
    topics: [
      {
        icon: "💡",
        title: "اقتراحات وتطوير",
        description:
          "شاركنا أفكارك واقتراحاتك لتحسين أدوات Sahla وإضافة ميزات جديدة.",
      },
      {
        icon: "⚙️",
        title: "المساعدة التقنية",
        description:
          "أخبرنا عن أي مشكلة تقنية تواجهك أثناء استخدام إحدى الأدوات.",
      },
      {
        icon: "🤝",
        title: "التعاون والاستفسارات",
        description:
          "للاستفسارات العامة أو فرص التعاون المتعلقة بموقع Sahla.",
      },
    ],
    noteTitle: "ملاحظة",
    note:
      "عند الإبلاغ عن مشكلة تقنية، يُفضّل ذكر اسم الأداة والمتصفح الذي تستخدمه ووصف المشكلة بوضوح حتى نتمكن من فهمها.",
    home: "الرئيسية",
    privacy: "سياسة الخصوصية",
    terms: "شروط الاستخدام",
  },
  en: {
    label: "We're here to help",
    title: "Contact Us",
    intro:
      "Have a question, suggestion, or encountered a problem while using Sahla? We welcome your messages and feedback.",
    emailTitle: "Email Us",
    emailDescription:
      "You can contact us directly using the following email address:",
    button: "Send an Email",
    topicsTitle: "What can you contact us about?",
    topics: [
      {
        icon: "💡",
        title: "Suggestions and Feedback",
        description:
          "Share your ideas to help us improve Sahla tools and introduce new features.",
      },
      {
        icon: "⚙️",
        title: "Technical Support",
        description:
          "Tell us about any technical issue you encounter while using our tools.",
      },
      {
        icon: "🤝",
        title: "General Inquiries and Partnerships",
        description:
          "For general questions or collaboration opportunities related to Sahla.",
      },
    ],
    noteTitle: "A helpful note",
    note:
      "When reporting a technical issue, please include the tool name, your browser and a clear description of the problem.",
    home: "Home",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
  },
  fr: {
    label: "Nous sommes là pour vous aider",
    title: "Contactez-nous",
    intro:
      "Vous avez une question, une suggestion ou rencontrez un problème avec Sahla ? Nous sommes à votre écoute.",
    emailTitle: "Contactez-nous par e-mail",
    emailDescription:
      "Vous pouvez nous contacter directement à l’adresse e-mail suivante :",
    button: "Envoyer un e-mail",
    topicsTitle: "Pour quels sujets pouvez-vous nous contacter ?",
    topics: [
      {
        icon: "💡",
        title: "Suggestions et commentaires",
        description:
          "Partagez vos idées pour améliorer les outils Sahla et proposer de nouvelles fonctionnalités.",
      },
      {
        icon: "⚙️",
        title: "Assistance technique",
        description:
          "Signalez tout problème technique rencontré lors de l’utilisation de nos outils.",
      },
      {
        icon: "🤝",
        title: "Demandes générales et partenariats",
        description:
          "Pour toute question générale ou proposition de collaboration concernant Sahla.",
      },
    ],
    noteTitle: "À noter",
    note:
      "Pour signaler un problème technique, veuillez préciser le nom de l’outil, votre navigateur et décrire clairement le problème.",
    home: "Accueil",
    privacy: "Politique de confidentialité",
    terms: "Conditions d’utilisation",
  },
};

export default function ContactPage() {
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
          <Link
            href="/"
            className="text-2xl font-extrabold tracking-tight text-blue-600"
          >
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

      <div className="mx-auto max-w-5xl px-5 py-14">
        <section className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200 sm:p-12">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">
            {t.label}
          </span>

          <h1 className="mt-6 text-3xl font-extrabold sm:text-5xl">
            {t.title}
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-9 text-slate-600">
            {t.intro}
          </p>

          <div className="mt-10 rounded-2xl border border-blue-100 bg-blue-50/70 p-6 sm:p-8">
            <div className="text-3xl">✉️</div>

            <h2 className="mt-4 text-xl font-extrabold">
              {t.emailTitle}
            </h2>

            <p className="mt-3 leading-8 text-slate-600">
              {t.emailDescription}
            </p>

            <a
              href={`mailto:${EMAIL}?subject=${encodeURIComponent("Contact Sahla")}`}
              className="mt-5 inline-block break-all text-lg font-bold text-blue-700 underline decoration-blue-300 underline-offset-4 transition hover:text-blue-900"
            >
              {EMAIL}
            </a>

            <div className="mt-7">
              <a
                href={`mailto:${EMAIL}?subject=${encodeURIComponent("Contact Sahla")}`}
                className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-7 py-3 font-bold text-white transition hover:bg-blue-700"
              >
                {t.button}
              </a>
            </div>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-extrabold">
            {t.topicsTitle}
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {t.topics.map((topic) => (
              <article
                key={topic.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="text-3xl">{topic.icon}</div>

                <h3 className="mt-4 text-lg font-bold">
                  {topic.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {topic.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-bold">{t.noteTitle}</h2>
          <p className="mt-3 leading-8 text-slate-600">{t.note}</p>
        </section>

        <nav
          aria-label="Legal pages"
          className="mt-10 flex flex-wrap justify-center gap-5 text-sm font-semibold text-blue-700"
        >
          <Link href="/privacy-policy" className="hover:underline">
            {t.privacy}
          </Link>

          <Link href="/terms" className="hover:underline">
            {t.terms}
          </Link>

          <Link href="/about" className="hover:underline">
            {lang === "ar"
              ? "من نحن"
              : lang === "fr"
                ? "À propos"
                : "About Us"}
          </Link>
        </nav>
      </div>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500">
        © 2026 Sahla. All rights reserved.
      </footer>
    </main>
  );
}
