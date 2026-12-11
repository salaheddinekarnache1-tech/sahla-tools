
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Language = "ar" | "en" | "fr";

const EMAIL = "sahlatools1@gmail.com";

const content = {
  ar: {
    title: "سياسة الخصوصية",
    subtitle:
      "نحترم خصوصيتك ونعمل على توضيح كيفية التعامل مع معلوماتك وملفاتك عند استخدام Sahla.",
    updated: "آخر تحديث: 11 ديسمبر 2026",
    home: "الرئيسية",
    contact: "اتصل بنا",
    emailLabel: "البريد الإلكتروني",
    sections: [
      {
        title: "1. من نحن؟",
        paragraphs: [
          "Sahla منصة تقدم أدوات مجانية عبر الإنترنت للتعامل مع ملفات PDF والصور، مثل الدمج والتقسيم والضغط والتحويل وتغيير الحجم واستخراج النصوص وإنشاء رموز QR.",
          "للاستفسارات المتعلقة بهذه السياسة أو بخصوصيتك، يمكنك التواصل معنا عبر البريد الإلكتروني الموضح في نهاية هذه الصفحة.",
        ],
      },
      {
        title: "2. معالجة الملفات",
        paragraphs: [
          "صُممت معظم أدوات Sahla لمعالجة الملفات مباشرة داخل متصفحك. لا تتطلب هذه الأدوات إنشاء حساب، ولا نقوم عمدًا بإرسال الملفات التي تختارها إلى خوادم Sahla لمعالجتها عندما تعمل الأداة محليًا في المتصفح.",
          "قد تحتاج بعض الأدوات إلى تنزيل موارد تقنية إضافية، مثل نماذج الذكاء الاصطناعي أو ملفات التعرف على النصوص، من مزودين خارجيين. هذا يعني أن متصفحك قد يتصل بخوادم تلك الجهات لتنزيل الموارد اللازمة.",
          "قد تتلقى الجهات التي توفر هذه الموارد معلومات تقنية مرتبطة بطلب الاتصال، مثل عنوان IP ونوع المتصفح ومعلومات الجهاز. ولا يعني تنزيل هذه الموارد بالضرورة إرسال الملف الذي تعمل عليه إلى تلك الجهات.",
          "ننصحك بعدم استخدام الأدوات مع ملفات شديدة الحساسية إلا بعد التأكد من أنها مناسبة لاحتياجاتك وطريقة عمل الأداة.",
        ],
      },
      {
        title: "3. المعلومات التقنية والاستضافة",
        paragraphs: [
          "لا تتطلب الأدوات الأساسية في Sahla التسجيل أو تقديم اسمك أو رقم هاتفك أو عنوان بريدك الإلكتروني لاستخدامها.",
          "قد يعالج مزود استضافة الموقع ومقدمو البنية التقنية معلومات ضرورية لتشغيل الموقع وحمايته، مثل عنوان IP ومعلومات المتصفح والجهاز وصفحات الموقع المطلوبة وتوقيت الطلبات وبيانات الأخطاء والأمان.",
          "تتم معالجة هذه المعلومات وفقًا لسياسات الخصوصية والشروط الخاصة بمقدمي الخدمات المعنيين.",
        ],
      },
      {
        title: "4. خدمات وموارد الجهات الخارجية",
        paragraphs: [
          "قد تستخدم بعض الأدوات موارد تقنية مستضافة لدى جهات خارجية، مثل نماذج معالجة الصور وملفات اللغات وموارد التعرف الضوئي على الحروف (OCR).",
          "عند اتصال متصفحك بهذه الجهات لتنزيل الموارد، قد تتم معالجة معلومات تقنية مرتبطة بالاتصال لديها. وتخضع هذه المعلومات لسياسات الخصوصية الخاصة بمقدمي تلك الخدمات.",
          "لا تتحكم Sahla في ممارسات الخصوصية أو سياسات الاحتفاظ بالبيانات لدى الجهات الخارجية.",
        ],
      },
      {
        title: "5. التواصل عبر البريد الإلكتروني",
        paragraphs: [
          "عندما تتواصل معنا عبر البريد الإلكتروني، فإننا نتلقى عنوان بريدك الإلكتروني ومحتوى رسالتك وأي معلومات أو ملفات تختار إرفاقها بها.",
          "نستخدم هذه المعلومات للرد على استفسارك أو معالجة ملاحظتك أو طلب الدعم الذي أرسلته. وقد نحتفظ بالمراسلات للمدة اللازمة لمتابعة الطلب والرجوع إليه عند الحاجة.",
          "يرجى عدم إرسال كلمات المرور أو المعلومات المالية أو الملفات التي تحتوي على بيانات شخصية شديدة الحساسية عبر البريد الإلكتروني.",
        ],
      },
      {
        title: "6. التخزين المحلي وملفات تعريف الارتباط",
        paragraphs: [
          "يستخدم Sahla خاصية التخزين المحلي (Local Storage) في متصفحك لحفظ اللغة التي اخترتها من بين العربية والإنجليزية والفرنسية، حتى يتم تذكر تفضيلك عند زيارتك القادمة.",
          "يمكنك حذف هذا التفضيل من إعدادات المتصفح أو مسح بيانات الموقع. وقد يؤدي ذلك إلى إعادة لغة الموقع إلى الإعداد الافتراضي.",
          "التخزين المحلي المستخدم لحفظ اللغة يختلف عن ملفات تعريف الارتباط (Cookies). وقد تستخدم خدمات الجهات الخارجية تقنيات تخزين أو ملفات تعريف ارتباط خاصة بها وفقًا لطبيعة الخدمة المستخدمة.",
        ],
      },
      {
        title: "7. الإعلانات وخدمات Google",
        paragraphs: [
          "في الوقت الحالي، لا تصف هذه السياسة وجود إعلانات Google AdSense مفعّلة على Sahla. إذا تم تفعيل خدمات إعلانية مستقبلًا، فسيتم تحديث هذه السياسة بما يتوافق مع الخدمات والموردين المستخدمين فعليًا.",
          "عند استخدام خدمات إعلانية مثل Google AdSense، قد تستخدم Google وشركاؤها ملفات تعريف الارتباط أو إشارات الويب أو عناوين IP أو معرّفات أخرى لتقديم الإعلانات وقياس أدائها والحد من تكرار ظهورها.",
          "قد تعتمد الإعلانات المخصصة على زيارات المستخدم السابقة لهذا الموقع أو لمواقع أخرى. وقد تستخدم الجهات الإعلانية الخارجية تقنيات مماثلة لجمع معلومات مرتبطة بعرض الإعلانات.",
          "يمكن للمستخدمين إدارة إعدادات الإعلانات المخصصة من خلال إعدادات إعلانات Google، كما يمكنهم الاطلاع على خيارات إلغاء الإعلانات المخصصة عبر موقع AboutAds.",
        ],
      },
      {
        title: "8. الاحتفاظ بالبيانات والأمان",
        paragraphs: [
          "لا تهدف الأدوات التي تعمل محليًا في متصفحك إلى إنشاء نسخ من الملفات التي تعالجها على خوادم Sahla. وتبقى الملفات ضمن بيئة المتصفح أثناء المعالجة المحلية، ما لم تنص الأداة أو الخدمة المستخدمة على خلاف ذلك.",
          "قد يحتفظ مزودو الاستضافة والخدمات الخارجية بالمعلومات التقنية وفقًا لسياساتهم واحتياجاتهم التشغيلية والأمنية.",
          "نحرص على المحافظة على الموقع وتحديثه، لكن لا يمكن ضمان أن أي نظام إلكتروني أو اتصال بالإنترنت آمن بنسبة مطلقة.",
        ],
      },
      {
        title: "9. حقوقك وخياراتك",
        paragraphs: [
          "يمكنك حذف تفضيلات اللغة المحفوظة من إعدادات المتصفح أو مسح بيانات الموقع.",
          "يمكنك التحكم في ملفات تعريف الارتباط من إعدادات المتصفح، كما يمكنك إدارة تفضيلات الإعلانات المخصصة من خلال الأدوات التي توفرها الجهات الإعلانية.",
          "لأي استفسار أو طلب متعلق بخصوصيتك أو المعلومات التي أرسلتها إلينا، يرجى التواصل معنا عبر البريد الإلكتروني.",
        ],
      },
      {
        title: "10. التغييرات على سياسة الخصوصية",
        paragraphs: [
          "قد نقوم بتحديث سياسة الخصوصية عند إضافة أدوات أو ميزات أو خدمات جديدة، أو عند تغيير طريقة معالجة المعلومات.",
          "سيتم نشر النسخة المحدّثة في هذه الصفحة مع تغيير تاريخ آخر تحديث. ننصحك بمراجعتها من وقت لآخر.",
        ],
      },
    ],
    links: {
      google: "إعدادات إعلانات Google",
      aboutads: "خيارات الإعلانات المخصصة عبر AboutAds",
      googlePrivacy: "كيفية استخدام Google للمعلومات من المواقع التي تستخدم خدماتها",
    },
    footerNote: "جميع الحقوق محفوظة.",
  },

  en: {
    title: "Privacy Policy",
    subtitle:
      "We respect your privacy and aim to explain how your information and files are handled when you use Sahla.",
    updated: "Last updated: December 11, 2026",
    home: "Home",
    contact: "Contact us",
    emailLabel: "Email address",
    sections: [
      {
        title: "1. Who We Are",
        paragraphs: [
          "Sahla is a free online platform offering tools for working with PDF files and images, including merging, splitting, compressing, converting, resizing, text extraction and QR code generation.",
          "For questions about this policy or your privacy, you can contact us using the email address provided at the end of this page.",
        ],
      },
      {
        title: "2. File Processing",
        paragraphs: [
          "Most Sahla tools are designed to process files directly in your browser. These tools do not require an account, and we do not intentionally send files you select to Sahla servers for processing when the tool operates locally in your browser.",
          "Some tools may need to download additional technical resources, such as AI models or text-recognition language files, from external providers. Your browser may therefore connect to those providers' servers to download the required resources.",
          "Providers of these resources may receive technical information associated with the connection, such as your IP address, browser type and device information. Downloading these resources does not necessarily mean that the file you are processing is sent to those providers.",
          "We recommend avoiding the use of tools with highly sensitive files unless you have considered whether the tool's operation is appropriate for your needs.",
        ],
      },
      {
        title: "3. Technical Information and Hosting",
        paragraphs: [
          "The core tools on Sahla do not require registration or the submission of your name, phone number or email address to use them.",
          "Our website hosting provider and technical infrastructure providers may process information needed to operate and protect the website, such as IP addresses, browser and device information, requested pages, request timestamps, error reports and security-related data.",
          "Such information is handled according to the privacy policies and terms of the relevant service providers.",
        ],
      },
      {
        title: "4. Third-Party Services and Resources",
        paragraphs: [
          "Some tools may use technical resources hosted by third parties, such as image-processing models, language files and optical character recognition (OCR) resources.",
          "When your browser connects to these providers to download resources, they may process technical information related to the connection. Such information is subject to the privacy policies of those providers.",
          "Sahla does not control the privacy practices or data-retention policies of third-party providers.",
        ],
      },
      {
        title: "5. Email Communications",
        paragraphs: [
          "When you contact us by email, we receive your email address, the contents of your message and any information or files you choose to attach.",
          "We use this information to respond to your inquiry, feedback or support request. We may retain correspondence for as long as reasonably necessary to handle and refer to your request.",
          "Please do not send passwords, financial information or files containing highly sensitive personal information by email.",
        ],
      },
      {
        title: "6. Local Storage and Cookies",
        paragraphs: [
          "Sahla uses your browser's Local Storage to remember your selected interface language: Arabic, English or French. This allows your preference to be remembered on future visits.",
          "You can remove this preference through your browser settings or by clearing the website's stored data. Doing so may reset the website language to its default.",
          "Local Storage used to remember your language is different from cookies. Third-party services may use their own storage technologies or cookies depending on the service being used.",
        ],
      },
      {
        title: "7. Advertising and Google Services",
        paragraphs: [
          "At the time of this policy, Google AdSense advertising is not described as being active on Sahla. If advertising services are enabled in the future, this policy will be updated to reflect the services and providers actually used.",
          "When advertising services such as Google AdSense are used, Google and its partners may use cookies, web beacons, IP addresses or other identifiers to serve ads, measure advertising performance and limit repeated ad displays.",
          "Personalized ads may be based on a user's previous visits to this website or other websites. Third-party advertising providers may use similar technologies to collect information related to ad delivery.",
          "Users can manage personalized advertising through Google Ads Settings and learn about choices for personalized advertising through AboutAds.",
        ],
      },
      {
        title: "8. Data Retention and Security",
        paragraphs: [
          "Tools that operate locally in your browser are not designed to create copies of the files they process on Sahla servers. Files remain within the browser environment during local processing unless the tool or service states otherwise.",
          "Hosting providers and external services may retain technical information according to their own policies and operational or security requirements.",
          "We work to maintain and update the website, but no electronic system or internet connection can be guaranteed to be completely secure.",
        ],
      },
      {
        title: "9. Your Choices and Rights",
        paragraphs: [
          "You can remove your saved language preference through your browser settings or by clearing the website's stored data.",
          "You can control cookies through your browser settings and manage personalized advertising preferences through the tools offered by advertising providers.",
          "For questions or requests relating to your privacy or information you have sent to us, please contact us by email.",
        ],
      },
      {
        title: "10. Changes to This Privacy Policy",
        paragraphs: [
          "We may update this Privacy Policy when new tools, features or services are introduced, or when the way information is handled changes.",
          "The revised version will be published on this page with an updated date. We encourage you to review this page periodically.",
        ],
      },
    ],
    links: {
      google: "Google Ads Settings",
      aboutads: "Personalized advertising choices at AboutAds",
      googlePrivacy: "How Google uses information from sites that use its services",
    },
    footerNote: "All rights reserved.",
  },

  fr: {
    title: "Politique de confidentialité",
    subtitle:
      "Nous respectons votre vie privée et souhaitons expliquer comment vos informations et fichiers sont traités lorsque vous utilisez Sahla.",
    updated: "Dernière mise à jour : 11 décembre 2026",
    home: "Accueil",
    contact: "Contact",
    emailLabel: "Adresse e-mail",
    sections: [
      {
        title: "1. Qui sommes-nous ?",
        paragraphs: [
          "Sahla est une plateforme gratuite proposant des outils en ligne pour traiter des fichiers PDF et des images, notamment la fusion, la division, la compression, la conversion, le redimensionnement, l'extraction de texte et la création de codes QR.",
          "Pour toute question concernant cette politique ou votre vie privée, vous pouvez nous contacter à l'adresse e-mail indiquée à la fin de cette page.",
        ],
      },
      {
        title: "2. Traitement des fichiers",
        paragraphs: [
          "La plupart des outils Sahla sont conçus pour traiter les fichiers directement dans votre navigateur. Ces outils ne nécessitent pas de compte et nous n'envoyons pas volontairement les fichiers que vous sélectionnez aux serveurs de Sahla pour traitement lorsque l'outil fonctionne localement dans votre navigateur.",
          "Certains outils peuvent devoir télécharger des ressources techniques supplémentaires, telles que des modèles d'IA ou des fichiers linguistiques de reconnaissance de texte, depuis des fournisseurs externes. Votre navigateur peut donc se connecter aux serveurs de ces fournisseurs pour télécharger les ressources nécessaires.",
          "Les fournisseurs de ces ressources peuvent recevoir des informations techniques liées à la connexion, telles que votre adresse IP, le type de navigateur et des informations sur l'appareil. Le téléchargement de ces ressources ne signifie pas nécessairement que le fichier que vous traitez leur est envoyé.",
          "Nous vous conseillons d'éviter d'utiliser les outils avec des fichiers très sensibles sans avoir évalué si leur fonctionnement convient à vos besoins.",
        ],
      },
      {
        title: "3. Informations techniques et hébergement",
        paragraphs: [
          "Les outils essentiels de Sahla ne nécessitent aucune inscription ni communication de votre nom, numéro de téléphone ou adresse e-mail pour être utilisés.",
          "Notre fournisseur d'hébergement et les prestataires de notre infrastructure technique peuvent traiter les informations nécessaires au fonctionnement et à la protection du site, telles que les adresses IP, les informations sur le navigateur et l'appareil, les pages demandées, les horaires des requêtes, les rapports d'erreur et les données de sécurité.",
          "Ces informations sont traitées conformément aux politiques de confidentialité et aux conditions des prestataires concernés.",
        ],
      },
      {
        title: "4. Services et ressources tiers",
        paragraphs: [
          "Certains outils peuvent utiliser des ressources techniques hébergées par des tiers, telles que des modèles de traitement d'images, des fichiers linguistiques et des ressources de reconnaissance optique de caractères (OCR).",
          "Lorsque votre navigateur se connecte à ces fournisseurs pour télécharger des ressources, ils peuvent traiter des informations techniques liées à cette connexion. Ces informations sont soumises aux politiques de confidentialité de ces fournisseurs.",
          "Sahla ne contrôle pas les pratiques de confidentialité ni les politiques de conservation des données des fournisseurs tiers.",
        ],
      },
      {
        title: "5. Communications par e-mail",
        paragraphs: [
          "Lorsque vous nous contactez par e-mail, nous recevons votre adresse e-mail, le contenu de votre message ainsi que les informations ou fichiers que vous choisissez de joindre.",
          "Nous utilisons ces informations pour répondre à votre demande, à vos commentaires ou à votre demande d'assistance. Nous pouvons conserver les échanges aussi longtemps que raisonnablement nécessaire pour traiter votre demande et nous y référer.",
          "Veuillez ne pas envoyer de mots de passe, d'informations financières ou de fichiers contenant des données personnelles très sensibles par e-mail.",
        ],
      },
      {
        title: "6. Stockage local et cookies",
        paragraphs: [
          "Sahla utilise le stockage local (Local Storage) de votre navigateur pour mémoriser la langue de l'interface choisie : arabe, anglais ou français. Votre préférence est ainsi conservée lors de vos prochaines visites.",
          "Vous pouvez supprimer cette préférence dans les paramètres de votre navigateur ou en effaçant les données du site. Cela peut rétablir la langue par défaut.",
          "Le stockage local utilisé pour mémoriser votre langue est différent des cookies. Les services tiers peuvent utiliser leurs propres technologies de stockage ou cookies selon le service utilisé.",
        ],
      },
      {
        title: "7. Publicité et services Google",
        paragraphs: [
          "À la date de cette politique, les publicités Google AdSense ne sont pas décrites comme étant actives sur Sahla. Si des services publicitaires sont activés à l'avenir, cette politique sera mise à jour pour refléter les services et fournisseurs réellement utilisés.",
          "Lorsque des services publicitaires tels que Google AdSense sont utilisés, Google et ses partenaires peuvent utiliser des cookies, des balises web, des adresses IP ou d'autres identifiants pour diffuser des annonces, mesurer leurs performances et limiter leur répétition.",
          "Les annonces personnalisées peuvent être basées sur les visites précédentes d'un utilisateur sur ce site ou sur d'autres sites. Les fournisseurs publicitaires tiers peuvent utiliser des technologies similaires pour recueillir des informations liées à la diffusion des annonces.",
          "Les utilisateurs peuvent gérer la personnalisation des annonces dans les paramètres Google Ads et consulter les choix disponibles concernant la publicité personnalisée sur AboutAds.",
        ],
      },
      {
        title: "8. Conservation et sécurité des données",
        paragraphs: [
          "Les outils qui fonctionnent localement dans votre navigateur ne sont pas conçus pour créer des copies des fichiers traités sur les serveurs de Sahla. Les fichiers restent dans l'environnement du navigateur pendant le traitement local, sauf indication contraire de l'outil ou du service utilisé.",
          "Les fournisseurs d'hébergement et les services externes peuvent conserver des informations techniques conformément à leurs propres politiques et exigences opérationnelles ou de sécurité.",
          "Nous nous efforçons de maintenir et de mettre à jour le site, mais aucun système électronique ni aucune connexion Internet ne peut être garanti comme totalement sécurisé.",
        ],
      },
      {
        title: "9. Vos choix et vos droits",
        paragraphs: [
          "Vous pouvez supprimer votre préférence linguistique enregistrée dans les paramètres du navigateur ou en effaçant les données du site.",
          "Vous pouvez contrôler les cookies dans les paramètres de votre navigateur et gérer vos préférences publicitaires à l'aide des outils proposés par les fournisseurs de publicité.",
          "Pour toute question ou demande concernant votre vie privée ou les informations que vous nous avez envoyées, veuillez nous contacter par e-mail.",
        ],
      },
      {
        title: "10. Modifications de cette politique",
        paragraphs: [
          "Nous pouvons mettre à jour cette politique lorsque de nouveaux outils, fonctionnalités ou services sont ajoutés, ou lorsque les méthodes de traitement des informations changent.",
          "La version mise à jour sera publiée sur cette page avec une nouvelle date. Nous vous encourageons à consulter cette page périodiquement.",
        ],
      },
    ],
    links: {
      google: "Paramètres des annonces Google",
      aboutads: "Choix concernant la publicité personnalisée sur AboutAds",
      googlePrivacy: "Comment Google utilise les informations des sites qui utilisent ses services",
    },
    footerNote: "Tous droits réservés.",
  },
};

export default function PrivacyPolicyClient() {
  const [language, setLanguage] = useState<Language>("ar");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("sahla-lang");

      if (saved === "ar" || saved === "en" || saved === "fr") {
        setLanguage(saved);
      }
    } catch {
      // Keep Arabic as the default if browser storage is unavailable.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  function changeLanguage(nextLanguage: Language) {
    setLanguage(nextLanguage);

    try {
      window.localStorage.setItem("sahla-lang", nextLanguage);
    } catch {
      // The selected language still works for the current page.
    }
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
          <Link
            href="/"
            className="text-2xl font-bold tracking-tight text-slate-900"
          >
            Sahla<span className="text-blue-600">.</span>
          </Link>

          <div
            className="flex items-center gap-2"
            role="group"
            aria-label="Language"
          >
            {(["ar", "en", "fr"] as Language[]).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => changeLanguage(item)}
                aria-pressed={language === item}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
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

          <p className="mb-3 leading-8 text-slate-600">
            {t.subtitle}
          </p>

          <p className="mb-8 text-sm text-slate-400">
            {t.updated}
          </p>

          <div className="space-y-8">
            {t.sections.map((section, index) => (
              <section key={section.title}>
                <h2 className="mb-3 text-xl font-semibold text-slate-900">
                  {section.title}
                </h2>

                <div className="space-y-3">
                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p
                      key={paragraphIndex}
                      className="leading-8 text-slate-600"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {/* Advertising preference links */}
                  {index === 6 && (
                    <div className="flex flex-col items-start gap-3 pt-2 text-sm">
                      <a
                        href="https://adssettings.google.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-blue-600 hover:text-blue-800 hover:underline"
                      >
                        {t.links.google}
                      </a>

                      <a
                        href="https://www.aboutads.info/choices/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-blue-600 hover:text-blue-800 hover:underline"
                      >
                        {t.links.aboutads}
                      </a>

                      <a
                        href="https://www.google.com/intl/en/policies/privacy/partners/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-blue-600 hover:text-blue-800 hover:underline"
                      >
                        {t.links.googlePrivacy}
                      </a>
                    </div>
                  )}

                  {/* Contact information */}
                  {index === 9 && (
                    <div className="mt-4 rounded-xl bg-blue-50 p-5">
                      <p className="mb-2 text-sm font-semibold text-slate-700">
                        {t.emailLabel}
                      </p>

                      <a
                        href={`mailto:${EMAIL}`}
                        className="break-all font-bold text-blue-700 hover:underline"
                      >
                        {EMAIL}
                      </a>

                      <div className="mt-4">
                        <Link
                          href="/contact"
                          className="inline-flex rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                        >
                          {t.contact}
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              </section>
            ))}
          </div>
        </article>

        <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 text-sm text-slate-500">
          <span>© 2026 Sahla. {t.footerNote}</span>

          <div className="flex flex-wrap gap-4">
            <Link href="/about" className="hover:text-blue-600">
              {language === "ar"
                ? "من نحن"
                : language === "fr"
                  ? "À propos"
                  : "About Us"}
            </Link>

            <Link href="/contact" className="hover:text-blue-600">
              {t.contact}
            </Link>

            <Link href="/" className="hover:text-blue-600">
              {t.home}
            </Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
