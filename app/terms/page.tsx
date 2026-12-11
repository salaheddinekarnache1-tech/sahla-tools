
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Lang = "ar" | "en" | "fr";

const content = {
  ar: {
    label: "شروط الاستخدام",
    title: "شروط وأحكام استخدام Sahla",
    updated: "آخر تحديث: 11 ديسمبر 2026",
    intro:
      "مرحبًا بك في Sahla. باستخدامك لهذا الموقع وأدواته، فإنك توافق على شروط الاستخدام الموضحة في هذه الصفحة. يرجى قراءتها بعناية قبل استخدام الخدمات.",
    sections: [
      {
        title: "1. قبول الشروط",
        body:
          "باستخدامك موقع Sahla، فإنك تقر بأنك قرأت هذه الشروط وفهمتها وتوافق على الالتزام بها. إذا كنت لا توافق على أي جزء منها، يرجى التوقف عن استخدام الموقع.",
      },
      {
        title: "2. وصف الخدمات",
        body:
          "يوفر Sahla مجموعة من الأدوات عبر الإنترنت للتعامل مع ملفات PDF والصور، بما في ذلك الدمج والتقسيم والضغط والتحويل وتغيير الحجم واستخراج النصوص وإنشاء رموز QR. قد تتغير الأدوات أو ميزاتها أو تتوقف بعض الخدمات من وقت لآخر.",
      },
      {
        title: "3. الاستخدام المقبول",
        body:
          "توافق على استخدام Sahla لأغراض قانونية ومشروعة فقط. لا يجوز لك استخدام الموقع لانتهاك حقوق الآخرين، أو معالجة محتوى غير قانوني، أو محاولة تعطيل الموقع أو التأثير في أمنه أو أداء خدماته.",
      },
      {
        title: "4. الملفات والملكية الفكرية",
        body:
          "تظل ملكية الملفات التي تختار معالجتها لك أو لصاحب الحقوق المعني. أنت مسؤول عن امتلاك الحقوق أو الأذونات اللازمة لاستخدام تلك الملفات. لا يدّعي Sahla ملكية ملفاتك أو يمنح نفسه حقوقًا عليها لمجرد استخدامك للأدوات.",
      },
      {
        title: "5. الخصوصية ومعالجة الملفات",
        body:
          "تختلف طريقة معالجة الملفات بحسب الأداة المستخدمة. تعمل بعض الأدوات مباشرة داخل متصفحك، بينما قد تتطلب بعض الميزات تحميل موارد أو استخدام خدمات تقنية إضافية. يرجى مراجعة سياسة الخصوصية لمعرفة تفاصيل معالجة المعلومات والملفات.",
      },
      {
        title: "6. توفر الخدمة",
        body:
          "نسعى إلى إبقاء Sahla متاحًا ويعمل بصورة جيدة، لكننا لا نضمن أن الموقع سيكون متاحًا دون انقطاع أو أن جميع الأدوات ستعمل دائمًا دون أخطاء. قد نجري تحديثات أو تغييرات أو عمليات صيانة في أي وقت.",
      },
      {
        title: "7. إخلاء المسؤولية",
        body:
          "تُقدم الأدوات والخدمات كما هي وحسب توفرها، دون ضمانات صريحة أو ضمنية بخصوص الدقة أو الملاءمة لغرض معين أو النتائج. يرجى الاحتفاظ بنسخ احتياطية من الملفات المهمة والتحقق من نتائج المعالجة قبل الاعتماد عليها.",
      },
      {
        title: "8. تحديد المسؤولية",
        body:
          "إلى الحد الذي يسمح به القانون المعمول به، لا يتحمل Sahla المسؤولية عن الأضرار غير المباشرة أو فقدان البيانات أو النتائج الناجمة عن سوء استخدام الأدوات أو عدم القدرة على الوصول إلى الموقع. لا تستثني هذه الشروط أي مسؤولية لا يسمح القانون باستثنائها.",
      },
      {
        title: "9. التعديلات على الشروط",
        body:
          "قد نقوم بتحديث هذه الشروط من وقت لآخر. سيتم نشر النسخة المعدلة في هذه الصفحة مع تحديث تاريخ آخر تعديل. استمرارك في استخدام الموقع بعد نشر التعديلات يعني اطلاعك على الشروط الجديدة.",
      },
      {
        title: "10. التواصل معنا",
        body:
          "إذا كانت لديك أسئلة حول شروط الاستخدام، يمكنك زيارة صفحة اتصل بنا للتواصل مع فريق Sahla.",
      },
    ],
    home: "الرئيسية",
    privacy: "سياسة الخصوصية",
    contact: "اتصل بنا",
  },
  en: {
    label: "Terms of Service",
    title: "Sahla Terms and Conditions",
    updated: "Last updated: December 11, 2026",
    intro:
      "Welcome to Sahla. By accessing this website and using its tools, you agree to the terms described on this page. Please read them carefully before using our services.",
    sections: [
      {
        title: "1. Acceptance of Terms",
        body:
          "By using Sahla, you acknowledge that you have read and understood these terms and agree to follow them. If you do not agree with any part of these terms, please stop using the website.",
      },
      {
        title: "2. Description of Services",
        body:
          "Sahla provides a collection of online tools for working with PDF files and images, including merging, splitting, compressing, converting, resizing, extracting text and generating QR codes. Tools and features may change or become unavailable from time to time.",
      },
      {
        title: "3. Acceptable Use",
        body:
          "You agree to use Sahla only for lawful purposes. You must not use the website to violate the rights of others, process unlawful content, or attempt to disrupt the website or compromise its security or services.",
      },
      {
        title: "4. Files and Intellectual Property",
        body:
          "You or the relevant rights holder retain ownership of the files you choose to process. You are responsible for having the necessary rights or permissions to use those files. Sahla does not claim ownership of your files merely because you use its tools.",
      },
      {
        title: "5. Privacy and File Processing",
        body:
          "File processing methods vary by tool. Some tools work directly in your browser, while certain features may require downloading resources or using additional technical services. Please review our Privacy Policy for more information about how information and files are handled.",
      },
      {
        title: "6. Service Availability",
        body:
          "We aim to keep Sahla available and working properly, but we do not guarantee uninterrupted access or error-free operation of every tool. We may update, change, maintain or discontinue parts of the website at any time.",
      },
      {
        title: "7. Disclaimer of Warranties",
        body:
          "The tools and services are provided on an as-is and as-available basis, without express or implied warranties regarding accuracy, fitness for a particular purpose or results. Keep backup copies of important files and verify processed results before relying on them.",
      },
      {
        title: "8. Limitation of Liability",
        body:
          "To the extent permitted by applicable law, Sahla shall not be liable for indirect damages, data loss or consequences resulting from misuse of the tools or inability to access the website. Nothing in these terms excludes liability that cannot legally be excluded.",
      },
      {
        title: "9. Changes to These Terms",
        body:
          "We may update these terms from time to time. The revised version will be published on this page with an updated revision date. Continuing to use the website after changes are published means you acknowledge the updated terms.",
      },
      {
        title: "10. Contact",
        body:
          "For questions about these terms, please visit our Contact page to get in touch with the Sahla team.",
      },
    ],
    home: "Home",
    privacy: "Privacy Policy",
    contact: "Contact Us",
  },
  fr: {
    label: "Conditions d’utilisation",
    title: "Conditions générales de Sahla",
    updated: "Dernière mise à jour : 11 décembre 2026",
    intro:
      "Bienvenue sur Sahla. En accédant à ce site et en utilisant ses outils, vous acceptez les conditions présentées sur cette page. Veuillez les lire attentivement avant d’utiliser nos services.",
    sections: [
      {
        title: "1. Acceptation des conditions",
        body:
          "En utilisant Sahla, vous reconnaissez avoir lu et compris ces conditions et acceptez de les respecter. Si vous n’acceptez pas une partie de ces conditions, veuillez cesser d’utiliser le site.",
      },
      {
        title: "2. Description des services",
        body:
          "Sahla propose des outils en ligne pour traiter des fichiers PDF et des images, notamment la fusion, la division, la compression, la conversion, le redimensionnement, l’extraction de texte et la création de codes QR. Les outils et leurs fonctionnalités peuvent évoluer ou devenir indisponibles.",
      },
      {
        title: "3. Utilisation acceptable",
        body:
          "Vous acceptez d’utiliser Sahla uniquement à des fins légales. Il est interdit d’utiliser le site pour violer les droits d’autrui, traiter du contenu illégal ou tenter de perturber le site ou de compromettre sa sécurité.",
      },
      {
        title: "4. Fichiers et propriété intellectuelle",
        body:
          "Vous ou le titulaire des droits concernés conservez la propriété des fichiers que vous choisissez de traiter. Vous êtes responsable de disposer des droits et autorisations nécessaires. Sahla ne revendique aucun droit de propriété sur vos fichiers du simple fait de leur utilisation avec ses outils.",
      },
      {
        title: "5. Confidentialité et traitement des fichiers",
        body:
          "Le traitement des fichiers varie selon l’outil utilisé. Certains outils fonctionnent directement dans votre navigateur, tandis que certaines fonctionnalités peuvent nécessiter le téléchargement de ressources ou l’utilisation de services techniques supplémentaires. Consultez notre politique de confidentialité pour plus d’informations.",
      },
      {
        title: "6. Disponibilité du service",
        body:
          "Nous faisons de notre mieux pour maintenir Sahla disponible et fonctionnel, mais nous ne garantissons pas un accès ininterrompu ni un fonctionnement sans erreur de tous les outils. Certaines parties du site peuvent être modifiées, maintenues ou supprimées à tout moment.",
      },
      {
        title: "7. Exclusion de garanties",
        body:
          "Les outils et services sont fournis en l’état et selon leur disponibilité, sans garantie expresse ou implicite concernant leur exactitude, leur adéquation à un usage particulier ou les résultats obtenus. Conservez des copies de sauvegarde de vos fichiers importants et vérifiez les résultats avant de les utiliser.",
      },
      {
        title: "8. Limitation de responsabilité",
        body:
          "Dans les limites autorisées par la loi applicable, Sahla ne saurait être tenu responsable des dommages indirects, des pertes de données ou des conséquences résultant d’une mauvaise utilisation des outils ou de l’indisponibilité du site. Aucune disposition n’exclut une responsabilité qui ne peut légalement être exclue.",
      },
      {
        title: "9. Modifications des conditions",
        body:
          "Nous pouvons mettre à jour ces conditions périodiquement. La version révisée sera publiée sur cette page avec une nouvelle date de mise à jour. La poursuite de l’utilisation du site après publication vaut prise de connaissance des conditions actualisées.",
      },
      {
        title: "10. Contact",
        body:
          "Pour toute question concernant ces conditions, veuillez consulter notre page Contact afin de communiquer avec l’équipe Sahla.",
      },
    ],
    home: "Accueil",
    privacy: "Politique de confidentialité",
    contact: "Contact",
  },
};

export default function TermsPage() {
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

      <div className="mx-auto max-w-4xl px-5 py-14">
        <section className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200 sm:p-11">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">
            {t.label}
          </span>

          <h1 className="mt-6 text-3xl font-extrabold leading-tight sm:text-4xl">
            {t.title}
          </h1>

          <p className="mt-3 text-sm text-slate-500">{t.updated}</p>

          <p className="mt-7 text-base leading-8 text-slate-600">
            {t.intro}
          </p>

          <div className="mt-10 space-y-9">
            {t.sections.map((section) => (
              <section key={section.title}>
                <h2 className="text-xl font-bold text-slate-900">
                  {section.title}
                </h2>
                <p className="mt-3 leading-8 text-slate-600">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-3 border-t border-slate-100 pt-7">
            <Link
              href="/privacy-policy"
              className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold transition hover:bg-slate-50"
            >
              {t.privacy}
            </Link>
            <Link
              href="/contact"
              className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold transition hover:bg-slate-50"
            >
              {t.contact}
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
