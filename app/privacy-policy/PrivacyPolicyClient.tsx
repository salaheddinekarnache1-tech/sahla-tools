
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Language = "ar" | "en" | "fr";

const content = {
  ar: {
    title: "سياسة الخصوصية",
    subtitle: "نحن نحترم خصوصيتك ونسعى إلى حماية بياناتك أثناء استخدام Sahla.",
    updated: "آخر تحديث: 11 ديسمبر 2026",
    home: "الرئيسية",
    contact: "اتصل بنا",
    sections: [
      {
        title: "1. معالجة الملفات",
        paragraphs: [
          "صُممت أدوات Sahla لمعالجة الملفات مباشرة داخل متصفحك، دون الحاجة إلى إنشاء حساب أو إرسال ملفاتك إلى خوادم Sahla في الاستخدام المعتاد.",
          "بعض الأدوات قد تحتاج إلى تنزيل موارد تقنية، مثل نماذج الذكاء الاصطناعي أو ملفات اللغات، من خدمات خارجية لكي تعمل. قد تتلقى تلك الخدمات معلومات تقنية عادية مرتبطة بطلب الاتصال، مثل عنوان IP ونوع المتصفح.",
          "ننصحك بعدم استخدام أدواتنا مع ملفات تحتوي على معلومات شديدة الحساسية إذا لم تكن متأكدًا من ملاءمة ذلك لاحتياجاتك.",
        ],
      },
      {
        title: "2. المعلومات التي نجمعها",
        paragraphs: [
          "لا تتطلب الأدوات الأساسية في Sahla التسجيل أو تقديم اسمك أو عنوان بريدك الإلكتروني.",
          "قد يعالج مزوّد استضافة الموقع معلومات تقنية ضرورية لتشغيل الموقع وحمايته، مثل بيانات الطلبات ومعلومات المتصفح وعنوان IP، وفقًا لسياساته وشروطه.",
        ],
      },
      {
        title: "3. التخزين المحلي في المتصفح",
        paragraphs: [
          "نستخدم التخزين المحلي في متصفحك لحفظ اللغة التي اخترتها، حتى لا تضطر إلى تحديدها في كل زيارة.",
          "يمكنك حذف هذه البيانات من إعدادات المتصفح. حذفها قد يؤدي إلى إعادة لغة الموقع إلى الإعداد الافتراضي.",
        ],
      },
      {
        title: "4. خدمات الجهات الخارجية",
        paragraphs: [
          "قد تعتمد بعض الأدوات على موارد أو خدمات خارجية لتوفير وظائف معينة، مثل تنزيل نماذج المعالجة أو موارد التعرف على النصوص.",
          "تخضع المعلومات التي تعالجها تلك الخدمات لسياسات الخصوصية الخاصة بمقدميها. لا تتحكم Sahla في ممارسات الخصوصية لدى هذه الجهات.",
        ],
      },
      {
        title: "5. ملفات تعريف الارتباط والإعلانات",
        paragraphs: [
          "قد يستخدم الموقع تقنيات التخزين المحلي لحفظ تفضيلاتك، مثل لغة الواجهة.",
          "إذا تم تفعيل خدمات إعلانية خارجية مثل Google AdSense مستقبلًا، فقد تستخدم Google وشركاؤها ملفات تعريف الارتباط أو تقنيات مشابهة لعرض الإعلانات وقياس أدائها، وقد تعتمد الإعلانات على زياراتك لهذا الموقع أو مواقع أخرى.",
          "يمكنك إدارة إعدادات الإعلانات المخصصة من خلال إعدادات إعلانات Google، كما يمكن الاطلاع على خيارات إلغاء الاشتراك في الإعلانات المخصصة عبر موقع aboutads.info.",
        ],
      },
      {
        title: "6. الاحتفاظ بالبيانات والأمان",
        paragraphs: [
          "لا تهدف أدوات Sahla إلى تخزين نسخ من ملفاتك على خوادم الموقع. تتم معالجة الملفات داخل المتصفح في الأدوات المصممة لذلك.",
          "نحرص على إبقاء الموقع آمنًا وتحديثه، لكن لا يمكن ضمان أمان أي اتصال أو نظام إلكتروني بنسبة مطلقة.",
        ],
      },
      {
        title: "7. التغييرات على هذه السياسة",
        paragraphs: [
          "قد نحدّث سياسة الخصوصية عند إضافة ميزات أو خدمات جديدة. سيتم نشر النسخة المحدّثة في هذه الصفحة مع تعديل تاريخ آخر تحديث.",
        ],
      },
      {
        title: "8. التواصل",
        paragraphs: [
          "للاستفسارات المتعلقة بالخصوصية، يمكنك زيارة صفحة التواصل الخاصة بنا.",
        ],
      },
    ],
  },

  en: {
    title: "Privacy Policy",
    subtitle:
      "We respect your privacy and aim to protect your information while you use Sahla.",
    updated: "Last updated: December 11, 2026",
    home: "Home",
    contact: "Contact us",
    sections: [
      {
        title: "1. File Processing",
        paragraphs: [
          "Sahla tools are designed to process files directly in your browser. You generally do not need an account, and your selected files are not intentionally sent to Sahla's servers during normal use.",
          "Some tools may need to download technical resources, such as AI models or language files, from external services. Those services may receive ordinary technical information related to the request, such as your IP address and browser type.",
          "We recommend that you avoid using our tools with highly sensitive files unless you have considered whether doing so is appropriate for your needs.",
        ],
      },
      {
        title: "2. Information We Process",
        paragraphs: [
          "The core tools on Sahla do not require you to register or provide your name or email address.",
          "The website hosting provider may process technical information needed to operate, maintain and protect the website, such as request information, browser details and IP addresses, in accordance with its own policies and terms.",
        ],
      },
      {
        title: "3. Local Browser Storage",
        paragraphs: [
          "We use your browser's local storage to remember your selected interface language, so you do not need to choose it on every visit.",
          "You can clear this information through your browser settings. Doing so may reset the website language to its default.",
        ],
      },
      {
        title: "4. Third-Party Services",
        paragraphs: [
          "Some tools may rely on external resources or services for specific features, such as downloading processing models or text-recognition resources.",
          "Information processed by those services is subject to their own privacy policies. Sahla does not control the privacy practices of third-party providers.",
        ],
      },
      {
        title: "5. Cookies and Advertising",
        paragraphs: [
          "The website may use local browser storage to remember preferences, such as your interface language.",
          "If third-party advertising services such as Google AdSense are enabled in the future, Google and its partners may use cookies or similar technologies to serve ads and measure their performance. These ads may be based on your visits to this website or other websites.",
          "You can manage personalized advertising through Google Ads Settings. You can also learn about opting out of personalized advertising through aboutads.info.",
        ],
      },
      {
        title: "6. Data Retention and Security",
        paragraphs: [
          "Sahla tools are not designed to store copies of your files on the website's servers. Files are processed in your browser in tools designed for local processing.",
          "We aim to maintain and protect the website, but no electronic system or internet connection can be guaranteed to be completely secure.",
        ],
      },
      {
        title: "7. Changes to This Policy",
        paragraphs: [
          "We may update this policy when new features or services are introduced. Any updated version will be published on this page with a revised update date.",
        ],
      },
      {
        title: "8. Contact",
        paragraphs: [
          "For privacy-related questions, please visit our Contact page.",
        ],
      },
    ],
  },

  fr: {
    title: "Politique de confidentialité",
    subtitle:
      "Nous respectons votre vie privée et cherchons à protéger vos informations lorsque vous utilisez Sahla.",
    updated: "Dernière mise à jour : 11 décembre 2026",
    home: "Accueil",
    contact: "Contact",
    sections: [
      {
        title: "1. Traitement des fichiers",
        paragraphs: [
          "Les outils Sahla sont conçus pour traiter les fichiers directement dans votre navigateur. En règle générale, aucun compte n'est nécessaire et vos fichiers ne sont pas volontairement envoyés aux serveurs de Sahla lors d'une utilisation normale.",
          "Certains outils peuvent télécharger des ressources techniques, telles que des modèles d'intelligence artificielle ou des fichiers linguistiques, depuis des services externes. Ces services peuvent recevoir des informations techniques ordinaires liées à la requête, comme votre adresse IP et le type de navigateur.",
          "Nous vous conseillons d'éviter d'utiliser nos outils avec des fichiers très sensibles si vous n'avez pas évalué si cela convient à vos besoins.",
        ],
      },
      {
        title: "2. Informations traitées",
        paragraphs: [
          "Les outils essentiels de Sahla ne nécessitent pas d'inscription ni la communication de votre nom ou de votre adresse e-mail.",
          "Le fournisseur d'hébergement du site peut traiter les informations techniques nécessaires au fonctionnement et à la sécurité du site, telles que les données de requête, les informations du navigateur et les adresses IP, conformément à ses propres politiques et conditions.",
        ],
      },
      {
        title: "3. Stockage local dans le navigateur",
        paragraphs: [
          "Nous utilisons le stockage local de votre navigateur pour mémoriser la langue de l'interface que vous avez choisie.",
          "Vous pouvez supprimer ces données dans les paramètres de votre navigateur. Cela peut rétablir la langue par défaut du site.",
        ],
      },
      {
        title: "4. Services tiers",
        paragraphs: [
          "Certains outils peuvent utiliser des ressources ou services externes pour certaines fonctionnalités, par exemple le téléchargement de modèles de traitement ou de ressources de reconnaissance de texte.",
          "Les informations traitées par ces services sont soumises à leurs propres politiques de confidentialité. Sahla ne contrôle pas les pratiques de confidentialité des fournisseurs tiers.",
        ],
      },
      {
        title: "5. Cookies et publicité",
        paragraphs: [
          "Le site peut utiliser le stockage local du navigateur pour mémoriser certaines préférences, comme la langue de l'interface.",
          "Si des services publicitaires tiers tels que Google AdSense sont activés à l'avenir, Google et ses partenaires peuvent utiliser des cookies ou des technologies similaires pour diffuser des annonces et mesurer leurs performances. Ces annonces peuvent tenir compte de vos visites sur ce site ou sur d'autres sites.",
          "Vous pouvez gérer la personnalisation des annonces dans les paramètres des annonces Google. Vous pouvez également consulter aboutads.info pour en savoir plus sur la désactivation de la publicité personnalisée.",
        ],
      },
      {
        title: "6. Conservation et sécurité des données",
        paragraphs: [
          "Les outils Sahla ne sont pas conçus pour conserver des copies de vos fichiers sur les serveurs du site. Les fichiers sont traités dans votre navigateur lorsque l'outil prend en charge le traitement local.",
          "Nous nous efforçons de maintenir la sécurité du site, mais aucun système électronique ni aucune connexion Internet ne peut être garanti comme totalement sûr.",
        ],
      },
      {
        title: "7. Modifications de cette politique",
        paragraphs: [
          "Nous pouvons mettre à jour cette politique lors de l'ajout de nouvelles fonctionnalités ou de nouveaux services. Toute nouvelle version sera publiée sur cette page avec une date de mise à jour révisée.",
        ],
      },
      {
        title: "8. Contact",
        paragraphs: [
          "Pour toute question relative à la confidentialité, veuillez consulter notre page Contact.",
        ],
      },
    ],
  },
};

export default function PrivacyPolicyClient() {
  const [language, setLanguage] = useState<Language>("ar");

  useEffect(() => {
    const saved = window.localStorage.getItem("sahla-lang");

    if (saved === "ar" || saved === "en" || saved === "fr") {
      setLanguage(saved);
    }
  }, []);

  function changeLanguage(nextLanguage: Language) {
    setLanguage(nextLanguage);
    window.localStorage.setItem("sahla-lang", nextLanguage);
    document.documentElement.lang = nextLanguage;
    document.documentElement.dir = nextLanguage === "ar" ? "rtl" : "ltr";
  }

  const t = content[language];

  return (
    <main
      dir={language === "ar" ? "rtl" : "ltr"}
      lang={language}
      className="min-h-screen bg-slate-50 px-4 py-8 text-slate-800 sm:py-12"
    >
      <div className="mx-auto max-w-4xl">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="text-2xl font-bold tracking-tight text-slate-900">
            Sahla<span className="text-blue-600">.</span>
          </Link>

          <div className="flex items-center gap-2">
            {(["ar", "en", "fr"] as Language[]).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => changeLanguage(item)}
                aria-pressed={language === item}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  language === item
                    ? "bg-blue-600 text-white"
                    : "bg-white text-slate-600 hover:bg-slate-100"
                }`}
              >
                {item.toUpperCase()}
              </button>
            ))}
          </div>
        </header>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <h1 className="mb-3 text-3xl font-bold text-slate-900">
            {t.title}
          </h1>

          <p className="mb-3 leading-8 text-slate-600">{t.subtitle}</p>

          <p className="mb-8 text-sm text-slate-400">{t.updated}</p>

          <div className="space-y-8">
            {t.sections.map((section) => (
              <section key={section.title}>
                <h2 className="mb-3 text-xl font-semibold text-slate-900">
                  {section.title}
                </h2>

                <div className="space-y-3">
                  {section.paragraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className="leading-8 text-slate-600"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.title.startsWith("8.") && (
                    <Link
                      href="/contact"
                      className="inline-flex font-semibold text-blue-600 hover:text-blue-700"
                    >
                      {t.contact}
                    </Link>
                  )}
                </div>
              </section>
            ))}
          </div>
        </article>

        <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 text-sm text-slate-500">
          <span>© 2026 Sahla.</span>
          <Link href="/" className="hover:text-blue-600">
            {t.home}
          </Link>
        </footer>
      </div>
    </main>
  );
}
