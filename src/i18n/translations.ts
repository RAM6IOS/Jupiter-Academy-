export type Language = 'fr' | 'ar';

export interface Translations {
  documentTitle: string;
  brand: {
    name: string;
    subtitle: string;
    logoAlt: string;
  };
  nav: {
    ariaLabel: string;
    home: string;
    activities: string;
    programs: string;
    gallery: string;
    parents: string;
    registerBtn: string;
    backToActivities: string;
    openMenu: string;
    closeMenu: string;
    switchLangLabel: string;
  };
  home: {
    heroKicker: string;
    heroTitle: string;
    heroSubtitle: string;
    heroExploreBtn: string;
    heroDiscoverBtn: string;
    heroImageAlt: string;
    heroStatsTitle: string;
    heroStatsSubtitle: string;
    heroSeeAll: string;
    categoriesTitle: string;
    categoriesSubtitle: string;
    categoriesExploreLink: string;
    catalogTitle: string;
    catalogSubtitle: string;
    catalogCount: (count: number) => string;
    filterAll: string;
    filterAriaLabel: string;
    discoverProgramBtn: string;
    registerChildBtn: string;
    parentTitle: string;
    parentSubtitle: string;
    parentCards: {
      title: string;
      description: string;
    }[];
    galleryTitle: string;
    gallerySubtitle: string;
    galleryBadge: string;
  };
  categoriesPage: {
    chooseCategoryAria: string;
    editableBadge: string;
    viewProgramsBtn: string;
    registerChildBtn: string;
    programsTitle: string;
    programsSubtitle: string;
    discoverProgramBtn: string;
  };
  programDetail: {
    breadcrumbAria: string;
    homeCrumb: string;
    switchProgramLabel: string;
    registerChildBtn: string;
    viewAllProgramsBtn: string;
    objectivesTitle: string;
    contentTitle: string;
    faqTitle: string;
    faqs: {
      question: string;
      answer: string;
    }[];
    practicalInfoTitle: string;
    ageLabel: string;
    scheduleLabel: string;
    registrationLabel: string;
  };
  registration: {
    badge: string;
    title: string;
    subtitle: string;
    modalSubtitle: string;
    nextStepsTitle: string;
    nextSteps: string[];
    savedRequestsTitle: (count: number) => string;
    yearsOld: (age: number) => string;
    deleteRequestAria: (id: string) => string;
    parentNameLabel: string;
    parentNamePlaceholder: string;
    childNameLabel: string;
    childNamePlaceholder: string;
    childAgeLabel: string;
    childAgePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    programLabel: string;
    programPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    modalMessagePlaceholder: string;
    errRequired: string;
    errAge: string;
    errPhone: string;
    errEmail: string;
    confirmedTitle: (id: string) => string;
    confirmedBody: (parent: string, child: string, age: number, program: string, phone: string) => string;
    closeBtn: string;
    submitModalBtn: string;
    submitPageBtn: string;
  };
  footer: {
    description: string;
    exploreTitle: string;
    navAriaLabel: string;
    languesLabel: string;
    directRegTitle: string;
    directRegDesc: string;
    registerBtn: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  fr: {
    documentTitle: 'Jupiter Academy — Activités éducatives et programmes pour enfants et adolescents',
    brand: {
      name: 'Jupiter Academy',
      subtitle: 'Activités & Formations',
      logoAlt: 'Logo Jupiter Academy',
    },
    nav: {
      ariaLabel: 'Navigation principale',
      home: 'Accueil',
      activities: 'Activités',
      programs: 'Programmes',
      gallery: 'Galerie',
      parents: 'Parents',
      registerBtn: 'Inscrire mon enfant',
      backToActivities: 'Activités',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      switchLangLabel: 'العربية',
    },
    home: {
      heroKicker: "Découvrir les activités · Choisir un programme · S'inscrire facilement",
      heroTitle: 'Découvrez. Apprenez. Développez votre potentiel.',
      heroSubtitle:
        'Des programmes éducatifs, des formations et des activités créatives pour accompagner les enfants, les adolescents et les apprenants dans leur développement.',
      heroExploreBtn: 'Explorer nos activités',
      heroDiscoverBtn: "Découvrir l'académie",
      heroImageAlt: 'Enfants et adolescents participant à des ateliers éducatifs',
      heroStatsTitle: "5 pôles d'activités",
      heroStatsSubtitle: '12 programmes encadrés · Enfants & Adolescents',
      heroSeeAll: 'Voir tout',
      categoriesTitle: "Nos catégories d'activités",
      categoriesSubtitle:
        'Chaque domaine dispose de son univers pédagogique et de programmes dédiés.',
      categoriesExploreLink: 'Explorer les pages par catégorie',
      catalogTitle: 'Catalogue des activités',
      catalogSubtitle:
        "Sélectionnez une catégorie pour explorer les programmes confirmés par l'académie et envoyer une demande d'inscription.",
      catalogCount: (count) =>
        `Catalogue éditable · ${count} ${count > 1 ? 'programmes répertoriés' : 'programme répertorié'}`,
      filterAll: 'Toutes les activités',
      filterAriaLabel: 'Filtrer les programmes par catégorie',
      discoverProgramBtn: 'Découvrir le programme',
      registerChildBtn: 'Inscrire mon enfant',
      parentTitle: 'Un accompagnement adapté à chaque apprenant.',
      parentSubtitle:
        "Nous facilitons chaque étape pour les parents : de la compréhension des objectifs jusqu'à la prise de contact directe avec notre équipe pédagogique.",
      parentCards: [
        {
          title: 'Informations claires sur les programmes',
          description:
            "Chaque fiche détaille les objectifs d'apprentissage, les contenus abordés et les modalités confirmées.",
        },
        {
          title: "Demandes d'inscription simplifiées",
          description:
            "Un formulaire direct pré-rempli avec le programme choisi permet de soumettre votre demande en moins d'une minute.",
        },
        {
          title: "Catégories d'activités organisées",
          description:
            'Langues, soutien scolaire, préparation scolaire, langue arabe et ateliers créatifs clairement structurés.',
        },
        {
          title: "Communication directe avec l'académie",
          description:
            "Indiquez les besoins spécifiques de votre enfant et recevez un retour personnalisé de l'équipe pédagogique.",
        },
        {
          title: 'Accès facile aux horaires et annonces',
          description:
            "Consultez la disponibilité des créneaux confirmés, les groupes ouverts et les prochaines sessions d'ateliers dès leur publication par l'académie.",
        },
      ],
      galleryTitle: 'Galerie des activités & ateliers',
      gallerySubtitle:
        "Aperçu illustratif des univers d'apprentissage : langues, ateliers éducatifs, création artistique, parcours enfants et adolescents.",
      galleryBadge: 'Photographies illustratives',
    },
    categoriesPage: {
      chooseCategoryAria: 'Choisir une catégorie',
      editableBadge: 'Catalogue éditable par catégorie',
      viewProgramsBtn: 'Voir les programmes',
      registerChildBtn: 'Inscrire mon enfant',
      programsTitle: 'Programmes de cette catégorie',
      programsSubtitle:
        'Consultez les détails pédagogiques ou inscrivez directement votre enfant.',
      discoverProgramBtn: 'Découvrir le programme',
    },
    programDetail: {
      breadcrumbAria: "Fil d'Ariane",
      homeCrumb: 'Accueil',
      switchProgramLabel: 'Changer de programme :',
      registerChildBtn: 'Inscrire mon enfant',
      viewAllProgramsBtn: 'Voir tous les programmes',
      objectivesTitle: "Objectifs d'apprentissage",
      contentTitle: 'Activités et contenu pédagogique',
      faqTitle: 'Questions fréquentes des parents',
      faqs: [
        {
          question: "Comment connaître le groupe et l'horaire adaptés à mon enfant ?",
          answer:
            "Après réception de votre demande d'inscription, l'équipe pédagogique vous contacte pour confirmer l'âge, le niveau et le créneau horaire disponible.",
        },
        {
          question:
            'La demande en ligne engage-t-elle immédiatement une inscription définitive ?',
          answer:
            "Non. Le formulaire permet d'exprimer votre intérêt et de réserver un échange avec l'académie afin de valider la place et les modalités.",
        },
        {
          question: 'Puis-je inscrire mon enfant à plusieurs activités complémentaires ?',
          answer:
            'Oui, vous pouvez préciser dans le message complémentaire si vous souhaitez combiner plusieurs programmes (par exemple langues et ateliers créatifs).',
        },
      ],
      practicalInfoTitle: 'Informations pratiques',
      ageLabel: "Public & Tranche d'âge",
      scheduleLabel: 'Horaires & Durée',
      registrationLabel: "Modalités d'inscription",
    },
    registration: {
      badge: 'Inscription directe',
      title: 'Inscrire mon enfant',
      subtitle:
        "Complétez ce formulaire pour transmettre une demande d'inscription à Jupiter Academy. Le programme choisi est automatiquement sélectionné.",
      modalSubtitle:
        "Demande d'inscription sans engagement. Notre équipe vous recontacte rapidement.",
      nextStepsTitle: 'Comment se déroule la suite ?',
      nextSteps: [
        'Vous indiquez les coordonnées et le programme souhaité.',
        "L'académie vérifie l'âge, le groupe et les horaires disponibles.",
        "Un conseiller vous contacte pour finaliser l'inscription.",
      ],
      savedRequestsTitle: (count) => `Demandes enregistrées (${count})`,
      yearsOld: (age) => `${age} ans`,
      deleteRequestAria: (id) => `Supprimer la demande ${id}`,
      parentNameLabel: 'Nom du parent *',
      parentNamePlaceholder: 'Ex. Nadia Benali',
      childNameLabel: "Nom de l'enfant *",
      childNamePlaceholder: 'Ex. Yasmine Benali',
      childAgeLabel: "Âge de l'enfant *",
      childAgePlaceholder: 'Ex. 10',
      phoneLabel: 'Numéro de téléphone *',
      phonePlaceholder: 'Ex. 06 00 00 00 00',
      emailLabel: 'Adresse e-mail (optionnel)',
      emailPlaceholder: 'parent@exemple.com',
      programLabel: 'Programme souhaité *',
      programPlaceholder: 'Choisir un programme...',
      messageLabel: 'Message complémentaire',
      messagePlaceholder:
        'Précisez vos disponibilités ou toute question sur le programme...',
      modalMessagePlaceholder:
        'Disponibilités souhaitées, niveau actuel ou questions...',
      errRequired: 'Veuillez renseigner tous les champs obligatoires.',
      errAge: "L'âge de l'enfant doit être compris entre 3 et 18 ans.",
      errPhone:
        'Veuillez saisir un numéro de téléphone valide (au moins 8 chiffres).',
      errEmail: "L'adresse e-mail saisie semble invalide.",
      confirmedTitle: (id) => `Demande d'inscription enregistrée (${id})`,
      confirmedBody: (parent, child, age, program, phone) =>
        `Merci ${parent}. Votre demande pour ${child} (${age} ans) concernant « ${program} » a bien été enregistrée. L'équipe pédagogique vous contactera au ${phone}.`,
      closeBtn: 'Fermer',
      submitModalBtn: 'Envoyer la demande',
      submitPageBtn: "Envoyer la demande d'inscription",
    },
    footer: {
      description:
        "Plateforme d'activités éducatives, de formations et d'ateliers créatifs pour enfants et adolescents.",
      exploreTitle: 'Explorer les activités',
      navAriaLabel: 'Navigation pied de page',
      languesLabel: 'Langues (Français, Anglais)',
      directRegTitle: 'Inscription directe',
      directRegDesc:
        "Une question sur un programme ou les horaires ? Envoyez une demande d'inscription en ligne.",
      registerBtn: 'Inscrire mon enfant',
    },
  },
  ar: {
    documentTitle: 'أكاديمية جوبيتر — أنشطة تعليمية وبرامج للأطفال والمراهقين',
    brand: {
      name: 'أكاديمية جوبيتر',
      subtitle: 'الأنشطة والتكوينات',
      logoAlt: 'شعار أكاديمية جوبيتر',
    },
    nav: {
      ariaLabel: 'التنقل الرئيسي',
      home: 'الرئيسية',
      activities: 'الأنشطة',
      programs: 'البرامج',
      gallery: 'المعرض',
      parents: 'الأولياء',
      registerBtn: 'تسجيل طفلي',
      backToActivities: 'الأنشطة',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
      switchLangLabel: 'FR',
    },
    home: {
      heroKicker: 'اكتشف الأنشطة · اختر برنامجاً · سجّل بسهولة',
      heroTitle: 'اكتشف. تعلّم. طوّر قدراتك.',
      heroSubtitle:
        'برامج تعليمية، دورات تدريبية وأنشطة إبداعية لمرافقة الأطفال والمراهقين والمتعلمين في مسار تطورهم.',
      heroExploreBtn: 'استكشف أنشطتنا',
      heroDiscoverBtn: 'اكتشف الأكاديمية',
      heroImageAlt: 'أطفال ومراهقون يشاركون في ورشات تعليمية',
      heroStatsTitle: '5 أقطاب للأنشطة',
      heroStatsSubtitle: '12 برنامجاً مؤطراً · الأطفال والمراهقون',
      heroSeeAll: 'عرض الكل',
      categoriesTitle: 'فئات الأنشطة',
      categoriesSubtitle: 'لكل مجال عالمه التربوي وبرامجه المخصصة.',
      categoriesExploreLink: 'استكشاف الصفحات حسب الفئة',
      catalogTitle: 'دليل الأنشطة',
      catalogSubtitle:
        'اختر فئة لاستكشاف البرامج المعتمدة من الأكاديمية وإرسال طلب تسجيل.',
      catalogCount: (count) => `دليل قابل للتعديل · ${count} برنامجاً مدرجاً`,
      filterAll: 'جميع الأنشطة',
      filterAriaLabel: 'تصفية البرامج حسب الفئة',
      discoverProgramBtn: 'اكتشف البرنامج',
      registerChildBtn: 'تسجيل طفلي',
      parentTitle: 'مرافقة مكيّفة لكل متعلم.',
      parentSubtitle:
        'نسهّل على الأولياء كل مرحلة: بدءاً من فهم الأهداف التربوية وصولاً إلى التواصل المباشر مع فريقنا التعليمي.',
      parentCards: [
        {
          title: 'معلومات واضحة حول البرامج',
          description:
            'توضح كل بطاقة أهداف التعلم، والمحتوى المقدم، والشروط المعتمدة بدقة.',
        },
        {
          title: 'طلبات تسجيل مبسطة',
          description:
            'استمارة مباشرة مملوءة مسبقاً بالبرنامج المختار تتيح إرسال طلبكم في أقل من دقيقة.',
        },
        {
          title: 'فئات أنشطة منظمة',
          description:
            'اللغات، الدعم المدرسي، التحضير المدرسي، اللغة العربية والورشات الإبداعية بهيكلة واضحة.',
        },
        {
          title: 'تواصل مباشر مع الأكاديمية',
          description:
            'حددوا الاحتياجات الخاصة لطفلكم وتلقّوا رداً مخصصاً من الفريق التربوي.',
        },
        {
          title: 'وصول سهل للأوقات والإعلانات',
          description:
            'اطلعوا على توفر المواعيد المؤكدة، والمجموعات المفتوحة وجلسات الورشات القادمة فور نشرها.',
        },
      ],
      galleryTitle: 'معرض الأنشطة والورشات',
      gallerySubtitle:
        'لمحة توضيحية عن عوالم التعلم: اللغات، الورشات التعليمية، الإبداع الفني، مسارات الأطفال والمراهقين.',
      galleryBadge: 'صور توضيحية',
    },
    categoriesPage: {
      chooseCategoryAria: 'اختر فئة',
      editableBadge: 'دليل قابل للتعديل حسب الفئة',
      viewProgramsBtn: 'عرض البرامج',
      registerChildBtn: 'تسجيل طفلي',
      programsTitle: 'برامج هذه الفئة',
      programsSubtitle:
        'اطلعوا على التفاصيل التربوية أو بادروا بتسجيل طفلكم مباشرة.',
      discoverProgramBtn: 'اكتشف البرنامج',
    },
    programDetail: {
      breadcrumbAria: 'مسار التنقل',
      homeCrumb: 'الرئيسية',
      switchProgramLabel: 'تغيير البرنامج:',
      registerChildBtn: 'تسجيل طفلي',
      viewAllProgramsBtn: 'عرض جميع البرامج',
      objectivesTitle: 'أهداف التعلم',
      contentTitle: 'الأنشطة والمحتوى التربوي',
      faqTitle: 'الأسئلة الشائعة للأولياء',
      faqs: [
        {
          question: 'كيف أعرف المجموعة والتوقيت المناسبين لطفلي؟',
          answer:
            'بعد استلام طلب التسجيل، يتواصل معكم الفريق التربوي لتأكيد العمر، والمستوى والموعد المتاح.',
        },
        {
          question: 'هل يُلزم الطلب عبر الإنترنت بتسجيل نهائي فوري؟',
          answer:
            'لا، تتيح الاستمارة التعبير عن رغبتكم وحجز تواصل مع الأكاديمية لتأكيد المقعد والتفاصيل.',
        },
        {
          question: 'هل يمكنني تسجيل طفلي في عدة أنشطة متكاملة؟',
          answer:
            'نعم، يمكنكم التوضيح في الرسالة الإضافية إذا كنتم ترغبون في الجمع بين عدة برامج (مثل اللغات والورشات الإبداعية).',
        },
      ],
      practicalInfoTitle: 'معلومات عملية',
      ageLabel: 'الفئة المستهدفة والعمر',
      scheduleLabel: 'الأوقات والمدة',
      registrationLabel: 'شروط التسجيل',
    },
    registration: {
      badge: 'تسجيل مباشر',
      title: 'تسجيل طفلي',
      subtitle:
        'أكملوا هذه الاستمارة لإرسال طلب تسجيل إلى أكاديمية جوبيتر. يتم تحديد البرنامج المختار تلقائياً.',
      modalSubtitle:
        'طلب تسجيل دون التزام مسبق. يتواصل معكم فريقنا في أقرب وقت.',
      nextStepsTitle: 'كيف تتم الخطوة التالية؟',
      nextSteps: [
        'تقومون بإدخال بيانات التواصل والبرنامج المطلوب.',
        'تتحقق الأكاديمية من العمر، والمجموعة والأوقات المتاحة.',
        'يتواصل معكم مستشار تربوي لإتمام التسجيل.',
      ],
      savedRequestsTitle: (count) => `الطلبات المسجلة (${count})`,
      yearsOld: (age) => `${age} سنوات`,
      deleteRequestAria: (id) => `حذف الطلب ${id}`,
      parentNameLabel: 'اسم الولي *',
      parentNamePlaceholder: 'مثال: نادية بن علي',
      childNameLabel: 'اسم الطفل *',
      childNamePlaceholder: 'مثال: ياسمين بن علي',
      childAgeLabel: 'عمر الطفل *',
      childAgePlaceholder: 'مثال: 10',
      phoneLabel: 'رقم الهاتف *',
      phonePlaceholder: 'مثال: 06 00 00 00 00',
      emailLabel: 'البريد الإلكتروني (اختياري)',
      emailPlaceholder: 'parent@exemple.com',
      programLabel: 'البرنامج المطلوب *',
      programPlaceholder: 'اختر برنامجاً...',
      messageLabel: 'رسالة إضافية',
      messagePlaceholder: 'اذكروا أوقاتكم المناسبة أو أي استفسار حول البرنامج...',
      modalMessagePlaceholder: 'الأوقات المناسبة، المستوى الحالي أو أي استفسار...',
      errRequired: 'يرجى ملء جميع الحقول الإلزامية.',
      errAge: 'يجب أن يكون عمر الطفل بين 3 و18 سنة.',
      errPhone: 'يرجى إدخال رقم هاتف صحيح (8 أرقام على الأقل).',
      errEmail: 'يبدو أن عنوان البريد الإلكتروني غير صالح.',
      confirmedTitle: (id) => `تم تسجيل طلب التسجيل (${id})`,
      confirmedBody: (parent, child, age, program, phone) =>
        `شكراً ${parent}. تم تسجيل طلبكم للطفل ${child} (${age} سنوات) بخصوص « ${program} ». سيتواصل معكم الفريق التربوي على الرقم ${phone}.`,
      closeBtn: 'إغلاق',
      submitModalBtn: 'إرسال الطلب',
      submitPageBtn: 'إرسال طلب التسجيل',
    },
    footer: {
      description:
        'منصة للأنشطة التعليمية، والتكوينات والورشات الإبداعية للأطفال والمراهقين.',
      exploreTitle: 'استكشاف الأنشطة',
      navAriaLabel: 'روابط التذييل',
      languesLabel: 'اللغات (الفرنسية، الإنجليزية)',
      directRegTitle: 'التسجيل المباشر',
      directRegDesc:
        'هل لديكم سؤال حول برنامج أو التوقيت؟ أرسلوا طلب تسجيل عبر الإنترنت.',
      registerBtn: 'تسجيل طفلي',
    },
  },
};
