import type { Language } from '../i18n/translations';

export type CategoryId = 'langues' | 'soutien' | 'preparation' | 'arabe' | 'creatifs';

export type ProgramId =
  | 'francais'
  | 'anglais'
  | 'accompagnement-scolaire'
  | 'renforcement-apprentissages'
  | 'programme-preparatoire'
  | 'initiation-fondamentales'
  | 'activites-montessori'
  | 'grammaire-expression'
  | 'ateliers-application'
  | 'activites-manuelles'
  | 'ateliers-artistiques'
  | 'creation-decoration';

export interface CategoryInfo {
  id: CategoryId;
  title: string;
  shortSubtitle: string;
  stripDescription: string;
  badge: string;
  badgeClass: string;
  borderHoverClass: string;
  iconColorClass: string;
  heroBgClass: string;
  image: string;
  description: string;
}

export interface ProgramItem {
  id: ProgramId;
  category: CategoryId;
  categoryLabel: string;
  badgeClass: string;
  title: string;
  fullTitle: string;
  image: string;
  age: string;
  ageDetail: string;
  schedule: string;
  scheduleDetail: string;
  availability: string;
  regInfo: string;
  shortDescription: string;
  detailDescription: string;
  objectives: string[];
  content: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  tag: string;
  tagClass: string;
  image: string;
  alt: string;
  category: CategoryId;
}

export interface RegistrationRecord {
  id: string;
  parentName: string;
  childName: string;
  childAge: number;
  phone: string;
  email: string;
  programId?: ProgramId;
  program: string;
  message: string;
  createdAt: string;
}

export const ACADEMY_IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrBWheWizsLDfs5F_vDsyAsNksPlRf4iiAfxIu2o7syJzpRitkxHok1044ZwLrcuy1PUtF1vTfY0zdFyhjeRy2lypXp4fXSYzFWXdpPX_C8bHMSG4EYzo_5vsj9Pu9c-gI1XLbNA2nv_Mv2a8kL0YYUr8el9qvFtOypJsyXEjvzvARd6mkzx4LM7EoSArVQq0C3yirdTLugu_4SQABXI0LEhEv9F_oujx0-HoYsKvQeC5dJHHr2DS2cF0jI',
  hero: 'https://lh3.googleusercontent.com/aida/ALJJyrBtO0MDZA0owdTENrHyOTSr64pgQPKzqqG9Cn4NdtsKt4akSVpudv8OysCJHwwmsrg5sOh9FpTTxURh7-R2WbEQiQVIZcm6Xo1beQ0moZpCxp-WuyVwYB9VLQjhO16ppSvkRQkX3pfUz9kFtIWo96K-ZZirFT739mC4ZsXIEX5Vi475GT9SUmP8FzDZNNF28jSVizSDuvOVtepfp2TQwBEmo9Tm_OWLUiUweXOcZPwQSpMi9do',
  langues: 'https://lh3.googleusercontent.com/aida/ALJJyrBiuHSVeCHYcJLEFrSDmPROj8-YsgMTJIisLE8EKzfFW-mJgIWomeYH4ec82nIPjvvjlVqkS_EwVvBEXltQm0x45T4eNYO5Ezanj2cKiRFAo1PkFg1CJq7cf3Ozi9T85kWjdQ3T4lDtdMS72LVhBRaiZNN4kmwGsuRlYIyhh_uaYaD7gpQ9q-pVzbOKt56sp4DwqH5e2To0fMd1sllx5d59PqqJNU4wbprT146OJigFhQChUsc',
  soutien: 'https://lh3.googleusercontent.com/aida/ALJJyrBoZ1T-35yfsMQriFJrFsFO6pi0oobjg-xrn3HGY1DUuDgzvcIWTBsr-ts_i_rcfYxoatrCF7uRcIPGfs-z6gi56NTTIXsJo-JtFlRr84b7UeDh6VAqXbkNpzbICHZ8Jz8R6ETHp4Qsfbks4pBbp8E6AGkXD3OSgkBqlFugNQSjg27y7j1jUnXNMcjNgdM6XCPZonFcbgqzuMDLaT3TStrKlfA21DVn1WvybiULMbeaq5eAlzQ',
  creatifs: 'https://lh3.googleusercontent.com/aida/ALJJyrAeyM_Prp7HYL7hv69gr7HOn_XbfvRQASkI2mDS3VDdJGXO_avgqS_u75khPMs7kEsz1H7dLToIIRiwmQAD17JSkqEH-ws8TIyhK6BwOtWDFuGbVRryci-jUCW3kDiZiZancLyNmMsAf_EOzYSghrttrHyhuuy56pyhgyGoQrtL7OprxEDSqwEAQrMGH_zBtGOV408ZSGfhhlJiEenQ7d0VKBvdCqgT1lfs7g10U8xYQWZES3g',
  preparation: 'https://lh3.googleusercontent.com/aida/ALJJyrD755kPGb7gowcyDRPM4B4DURGqSLAK-y9TIAVH5og05K34fnZS_bQ4xaIdvwKB2gbXb3klH8NTigNKMuWUM9_7oKyvrr14G2RO1B8FdObxPIYkZi2aDvxvRAo-8gwPaTdc28WtMxQmzg_WwOofcOI5qNdUA_C2rMEBlLFTJRO3uxvR8_oFOZ7LnSs2qy7ptwY0AhR91wb7Doh0vILH8Oj0-dL3JQ2NbiAynSz4y3qijmY',
  teenWorkshop: 'https://lh3.googleusercontent.com/aida/ALJJyrCaraKz8Sjmd3X9UbFv-iWvC1xLpSozcbfI7iReK00LS-VKVn0XMQjm1ES_OyBWRttRL0-mk4plI2uaxuQTliQguKnVsKl7Kwyi329YwCDbdL_37cffQjHOfjzS7203YR4JsnTtdCp-lL4FU3I4B1nPIHDkoSBIl7DNW3Y3pCI1HCnhSdGk1qFDlNNCpcin3qyvRm1Ti3gbcTuhQKg1ua9yTIlGMv3SVyobVVttVEIBVF8MllHePyo-Vd7lDEGbQA',
  arabe: 'https://lh3.googleusercontent.com/aida/ALJJyrBomcW3kIVG6XMUDTXhM0Aj8SmyQ79giBtRlJs4At1H8gidmDBR48n3aUW7lWWQJnKWBRG48M1qylOgqpFlQoHfysyvMC8oNPgJUPic91HWe6116VkHwtmL2P8n5ReFcdYLxoyZzdC3a5ZbiJ3d98wzkNoMcXz0ln0r22xnk0nQ13iHiPiTAS_nRPyKeyOBguJyUzyKCs0ja-d1Gvf8TiFSW32CRvOQABft12cMEdVmfMhD',
} as const;

const CATEGORIES_BY_LANG: Record<Language, Record<CategoryId, CategoryInfo>> = {
  fr: {
    langues: {
      id: 'langues',
      title: 'Langues',
      shortSubtitle: 'Français & Anglais',
      stripDescription: 'Expression orale, compréhension et aisance linguistique.',
      badge: 'Pôle Langues · Français & Anglais',
      badgeClass: 'bg-cat-langues-bg text-cat-langues',
      borderHoverClass: 'hover:border-cat-langues',
      iconColorClass: 'text-cat-langues',
      heroBgClass: 'bg-cat-langues-bg',
      image: ACADEMY_IMAGES.langues,
      description:
        "Des ateliers vivants pour développer l'aisance à l'oral, la compréhension et la confiance en français et en anglais.",
    },
    soutien: {
      id: 'soutien',
      title: 'Soutien scolaire',
      shortSubtitle: 'Accompagnement & Renforcement',
      stripDescription: 'Méthodologie, consolidation des acquis et confiance scolaire.',
      badge: 'Pôle Soutien scolaire',
      badgeClass: 'bg-cat-soutien-bg text-cat-soutien',
      borderHoverClass: 'hover:border-cat-soutien',
      iconColorClass: 'text-cat-soutien',
      heroBgClass: 'bg-cat-soutien-bg',
      image: ACADEMY_IMAGES.soutien,
      description:
        'Un encadrement structuré pour consolider les acquis, acquérir de bonnes méthodes de travail et reprendre confiance.',
    },
    preparation: {
      id: 'preparation',
      title: 'Préparation scolaire',
      shortSubtitle: 'Préparatoire & Montessori',
      stripDescription: 'Éveil aux matières fondamentales et autonomie progressive.',
      badge: 'Pôle Préparation scolaire',
      badgeClass: 'bg-cat-prep-bg text-cat-prep',
      borderHoverClass: 'hover:border-cat-prep',
      iconColorClass: 'text-cat-prep',
      heroBgClass: 'bg-cat-prep-bg',
      image: ACADEMY_IMAGES.preparation,
      description:
        'Préparer les plus jeunes aux apprentissages fondamentaux dans un environnement rassurant, stimulant et structuré.',
    },
    arabe: {
      id: 'arabe',
      title: 'Langue arabe',
      shortSubtitle: 'Grammaire & Ateliers',
      stripDescription: 'Maîtrise de la langue, rédaction et exercices pratiques.',
      badge: 'Pôle Langue arabe',
      badgeClass: 'bg-cat-arabe-bg text-cat-arabe',
      borderHoverClass: 'hover:border-cat-arabe',
      iconColorClass: 'text-cat-arabe',
      heroBgClass: 'bg-cat-arabe-bg',
      image: ACADEMY_IMAGES.arabe,
      description:
        "Maîtriser la grammaire, l'expression et la pratique écrite de la langue arabe grâce à des ateliers d'application concrets.",
    },
    creatifs: {
      id: 'creatifs',
      title: 'Ateliers créatifs',
      shortSubtitle: 'Arts & Création',
      stripDescription: 'Activités manuelles, expression artistique et décoration.',
      badge: 'Pôle Ateliers créatifs',
      badgeClass: 'bg-cat-creatif-bg text-cat-creatif',
      borderHoverClass: 'hover:border-cat-creatif',
      iconColorClass: 'text-cat-creatif',
      heroBgClass: 'bg-cat-creatif-bg',
      image: ACADEMY_IMAGES.creatifs,
      description:
        "Encourager l'imagination, l'expression artistique et le savoir-faire manuel à travers des créations concrètes.",
    },
  },
  ar: {
    langues: {
      id: 'langues',
      title: 'اللغات',
      shortSubtitle: 'الفرنسية والإنجليزية',
      stripDescription: 'التعبير الشفهي، الفهم والطلاقة اللغوية.',
      badge: 'قطب اللغات · الفرنسية والإنجليزية',
      badgeClass: 'bg-cat-langues-bg text-cat-langues',
      borderHoverClass: 'hover:border-cat-langues',
      iconColorClass: 'text-cat-langues',
      heroBgClass: 'bg-cat-langues-bg',
      image: ACADEMY_IMAGES.langues,
      description:
        'ورشات تفاعلية لتنمية الطلاقة الشفهية، الفهم وبناء الثقة باللغتين الفرنسية والإنجليزية.',
    },
    soutien: {
      id: 'soutien',
      title: 'الدعم المدرسي',
      shortSubtitle: 'المرافقة والتقوية',
      stripDescription: 'المنهجية، ترسيخ المكتسبات والثقة المدرسية.',
      badge: 'قطب الدعم المدرسي',
      badgeClass: 'bg-cat-soutien-bg text-cat-soutien',
      borderHoverClass: 'hover:border-cat-soutien',
      iconColorClass: 'text-cat-soutien',
      heroBgClass: 'bg-cat-soutien-bg',
      image: ACADEMY_IMAGES.soutien,
      description:
        'تأطير منظم لترسيخ المكتسبات الدراسية، واكتساب منهجية عمل فعالة واستعادة الثقة بالنفس.',
    },
    preparation: {
      id: 'preparation',
      title: 'التحضير المدرسي',
      shortSubtitle: 'التحضيري ومونتيسوري',
      stripDescription: 'التفتح على المواد الأساسية والاستقلالية التدريجية.',
      badge: 'قطب التحضير المدرسي',
      badgeClass: 'bg-cat-prep-bg text-cat-prep',
      borderHoverClass: 'hover:border-cat-prep',
      iconColorClass: 'text-cat-prep',
      heroBgClass: 'bg-cat-prep-bg',
      image: ACADEMY_IMAGES.preparation,
      description:
        'إعداد الصغار للتعلمات الأساسية في بيئة مطمئنة ومحفزة ومنظمة.',
    },
    arabe: {
      id: 'arabe',
      title: 'اللغة العربية',
      shortSubtitle: 'القواعد والورشات',
      stripDescription: 'إتقان اللغة، التعبير الكتابي والتمارين التطبيقية.',
      badge: 'قطب اللغة العربية',
      badgeClass: 'bg-cat-arabe-bg text-cat-arabe',
      borderHoverClass: 'hover:border-cat-arabe',
      iconColorClass: 'text-cat-arabe',
      heroBgClass: 'bg-cat-arabe-bg',
      image: ACADEMY_IMAGES.arabe,
      description:
        'إتقان قواعد اللغة العربية والتعبير والممارسة الكتابية من خلال ورشات تطبيقية ملموسة.',
    },
    creatifs: {
      id: 'creatifs',
      title: 'الورشات الإبداعية',
      shortSubtitle: 'الفنون والإبداع',
      stripDescription: 'الأشغال اليدوية، التعبير الفني والزخرفة.',
      badge: 'قطب الورشات الإبداعية',
      badgeClass: 'bg-cat-creatif-bg text-cat-creatif',
      borderHoverClass: 'hover:border-cat-creatif',
      iconColorClass: 'text-cat-creatif',
      heroBgClass: 'bg-cat-creatif-bg',
      image: ACADEMY_IMAGES.creatifs,
      description:
        'تشجيع الخيال والتعبير الفني والمهارات اليدوية عبر إنجاز مشاريع إبداعية ملموسة.',
    },
  },
};

const PROGRAMS_BY_LANG: Record<Language, ProgramItem[]> = {
  fr: [
    {
      id: 'francais',
      category: 'langues',
      categoryLabel: 'Langues',
      badgeClass: 'bg-cat-langues-bg text-cat-langues',
      title: 'Français',
      fullTitle: 'Langues — Français',
      image: ACADEMY_IMAGES.langues,
      age: "Tranche d'âge : Enfants & Adolescents (à confirmer)",
      ageDetail: 'Enfants & Adolescents (groupes par niveau à confirmer)',
      schedule: 'Horaires : Selon le groupe confirmé',
      scheduleDetail: 'Horaires et durée confirmés lors de la constitution du groupe',
      availability: 'Inscriptions ouvertes (sur demande)',
      regInfo: 'Inscriptions ouvertes sur demande',
      shortDescription:
        "Développer l'aisance à l'oral, la compréhension de lecture et la qualité de l'expression écrite à travers des ateliers interactifs.",
      detailDescription:
        "Un programme structuré pour développer la maîtrise du français à l'oral comme à l'écrit, enrichir le vocabulaire et renforcer la confiance des enfants et adolescents.",
      objectives: [
        'Améliorer la compréhension écrite et orale.',
        "Structurer l'expression écrite avec clarté et précision.",
        "Prendre la parole avec aisance lors d'échanges guidés.",
      ],
      content: [
        'Ateliers de lecture active et analyse de textes adaptés.',
        'Jeux de rôle, dialogues et présentations orales.',
        "Exercices pratiques d'orthographe, syntaxe et rédaction.",
      ],
    },
    {
      id: 'anglais',
      category: 'langues',
      categoryLabel: 'Langues',
      badgeClass: 'bg-cat-langues-bg text-cat-langues',
      title: 'Anglais',
      fullTitle: 'Langues — Anglais',
      image: ACADEMY_IMAGES.langues,
      age: "Tranche d'âge : Enfants & Adolescents (à confirmer)",
      ageDetail: 'Enfants & Adolescents (groupes par niveau à confirmer)',
      schedule: 'Horaires : Selon le groupe confirmé',
      scheduleDetail: 'Horaires et durée confirmés lors de la constitution du groupe',
      availability: 'Inscriptions ouvertes (sur demande)',
      regInfo: 'Inscriptions ouvertes sur demande',
      shortDescription:
        "Pratique vivante de l'anglais par le dialogue, les mises en situation et l'enrichissement progressif du vocabulaire.",
      detailDescription:
        "Des séances dynamiques centrées sur la pratique orale, l'écoute et l'acquisition naturelle du vocabulaire anglais.",
      objectives: [
        'Développer la compréhension auditive et la prononciation.',
        "Oser s'exprimer spontanément en anglais.",
        'Acquérir les structures grammaticales essentielles.',
      ],
      content: [
        'Mises en situation du quotidien et dialogues interactifs.',
        "Activités ludiques de vocabulaire et d'écoute.",
        'Ateliers de lecture et rédaction progressive.',
      ],
    },
    {
      id: 'accompagnement-scolaire',
      category: 'soutien',
      categoryLabel: 'Soutien scolaire',
      badgeClass: 'bg-cat-soutien-bg text-cat-soutien',
      title: 'Accompagnement scolaire',
      fullTitle: 'Soutien scolaire — Accompagnement scolaire',
      image: ACADEMY_IMAGES.soutien,
      age: "Tranche d'âge : Primaire & Collège (à confirmer)",
      ageDetail: 'Enfants & Adolescents (à confirmer selon le niveau)',
      schedule: 'Horaires : À confirmer selon le niveau',
      scheduleDetail: 'Horaires adaptés au calendrier scolaire (à confirmer)',
      availability: 'Inscriptions ouvertes (sur demande)',
      regInfo: 'Inscriptions ouvertes sur demande',
      shortDescription:
        "Un suivi régulier pour aider l'élève à organiser son travail, comprendre ses leçons et gagner en autonomie.",
      detailDescription:
        'Un accompagnement bienveillant pour aider chaque élève à organiser son travail, assimiler ses leçons et gagner en autonomie.',
      objectives: [
        'Acquérir une méthodologie de travail efficace.',
        'Lever les blocages sur les notions vues en classe.',
        "Favoriser la régularité et l'autonomie.",
      ],
      content: [
        'Suivi des devoirs et révision des leçons.',
        'Exercices guidés et explications personnalisées.',
        "Conseils d'organisation et préparation aux évaluations.",
      ],
    },
    {
      id: 'renforcement-apprentissages',
      category: 'soutien',
      categoryLabel: 'Soutien scolaire',
      badgeClass: 'bg-cat-soutien-bg text-cat-soutien',
      title: 'Renforcement des apprentissages',
      fullTitle: 'Soutien scolaire — Renforcement des apprentissages',
      image: ACADEMY_IMAGES.soutien,
      age: "Tranche d'âge : À confirmer selon les besoins",
      ageDetail: 'Enfants & Adolescents (à confirmer selon les besoins)',
      schedule: 'Horaires : Sessions ciblées (à confirmer)',
      scheduleDetail: 'Sessions ciblées (horaires à confirmer)',
      availability: 'Inscriptions ouvertes (sur demande)',
      regInfo: 'Inscriptions ouvertes sur demande',
      shortDescription:
        'Consolidation ciblée des notions essentielles avec des exercices adaptés au rythme de chaque apprenant.',
      detailDescription:
        'Des séances ciblées pour consolider les bases essentielles et progresser sereinement dans les matières clés.',
      objectives: [
        'Combler les lacunes identifiées de manière progressive.',
        'Consolider la compréhension des notions fondamentales.',
        'Renforcer la confiance face aux exercices.',
      ],
      content: [
        "Évaluation initiale des besoins avec l'encadrant.",
        "Séquences d'exercices gradués et ciblés.",
        'Bilans réguliers sur les progrès réalisés.',
      ],
    },
    {
      id: 'programme-preparatoire',
      category: 'preparation',
      categoryLabel: 'Préparation scolaire',
      badgeClass: 'bg-cat-prep-bg text-cat-prep',
      title: 'Programme préparatoire',
      fullTitle: 'Préparation scolaire — Programme préparatoire',
      image: ACADEMY_IMAGES.preparation,
      age: "Tranche d'âge : Préscolaire (à confirmer)",
      ageDetail: "Jeunes enfants (tranche d'âge à confirmer)",
      schedule: "Horaires : À confirmer par l'académie",
      scheduleDetail: "Horaires et durée à confirmer par l'académie",
      availability: 'Inscriptions ouvertes (sur demande)',
      regInfo: 'Inscriptions ouvertes sur demande',
      shortDescription:
        "Préparer sereinement l'entrée dans les apprentissages structurés grâce à des activités d'éveil progressives.",
      detailDescription:
        "Un parcours d'éveil conçu pour préparer les jeunes enfants aux premiers apprentissages scolaires dans un cadre rassurant.",
      objectives: [
        "Développer la curiosité et le plaisir d'apprendre.",
        "Stimuler l'attention, le langage et la motricité.",
        "Préparer l'enfant aux repères de la vie en groupe.",
      ],
      content: [
        "Activités d'éveil sensoriel et langagier.",
        'Jeux éducatifs structurés et repères spatio-temporels.',
        'Ateliers de graphisme et pré-lecture.',
      ],
    },
    {
      id: 'initiation-fondamentales',
      category: 'preparation',
      categoryLabel: 'Préparation scolaire',
      badgeClass: 'bg-cat-prep-bg text-cat-prep',
      title: 'Initiation aux matières fondamentales',
      fullTitle: 'Préparation scolaire — Initiation aux matières fondamentales',
      image: ACADEMY_IMAGES.preparation,
      age: "Tranche d'âge : Jeunes apprenants (à confirmer)",
      ageDetail: "Jeunes apprenants (tranche d'âge à confirmer)",
      schedule: "Horaires : À confirmer par l'académie",
      scheduleDetail: "Horaires et durée à confirmer par l'académie",
      availability: 'Inscriptions ouvertes (sur demande)',
      regInfo: 'Inscriptions ouvertes sur demande',
      shortDescription:
        'Découverte structurée des bases de la lecture, du calcul et de la logique dans un cadre bienveillant.',
      detailDescription:
        'Une découverte douce et structurée des bases de la lecture, du calcul et du raisonnement logique.',
      objectives: [
        'Poser les premiers repères en lecture et écriture.',
        'Découvrir les nombres et les opérations simples.',
        "Encourager l'observation et la logique.",
      ],
      content: [
        'Ateliers phonologiques et reconnaissance des lettres.',
        'Manipulation numérique et jeux de logique.',
        "Petits exercices pratiques adaptés au rythme de l'enfant.",
      ],
    },
    {
      id: 'activites-montessori',
      category: 'preparation',
      categoryLabel: 'Préparation scolaire',
      badgeClass: 'bg-cat-prep-bg text-cat-prep',
      title: 'Activités Montessori',
      fullTitle: 'Préparation scolaire — Activités Montessori',
      image: ACADEMY_IMAGES.preparation,
      age: "Tranche d'âge : Selon disponibilité du groupe",
      ageDetail: 'Jeunes enfants (selon disponibilité)',
      schedule: 'Horaires : Selon disponibilité',
      scheduleDetail: 'Horaires : Selon disponibilité du créneau',
      availability: 'Selon disponibilité — demande ouverte',
      regInfo: 'Disponible selon ouverture des groupes — demande ouverte',
      shortDescription:
        "Ateliers sensoriels et manipulation de matériel pédagogique favorisant l'autonomie, la concentration et la curiosité.",
      detailDescription:
        "Des ateliers basés sur la manipulation concrète et l'autonomie, proposés selon la disponibilité des groupes.",
      objectives: [
        "Encourager l'autonomie et la confiance en soi.",
        'Développer la concentration par la manipulation.',
        'Respecter le rythme individuel de découverte.',
      ],
      content: [
        'Ateliers de vie pratique et coordination motrice.',
        'Matériel sensoriel pour les formes, grandeurs et couleurs.',
        'Découverte tactile des lettres et des quantités.',
      ],
    },
    {
      id: 'grammaire-expression',
      category: 'arabe',
      categoryLabel: 'Langue arabe',
      badgeClass: 'bg-cat-arabe-bg text-cat-arabe',
      title: 'Grammaire et expression',
      fullTitle: 'Langue arabe — Grammaire et expression',
      image: ACADEMY_IMAGES.arabe,
      age: "Tranche d'âge : Enfants & Adolescents (à confirmer)",
      ageDetail: 'Enfants & Adolescents (à confirmer selon le niveau)',
      schedule: 'Horaires : À confirmer selon le niveau',
      scheduleDetail: "Horaires et durée à confirmer par l'académie",
      availability: 'Inscriptions ouvertes (sur demande)',
      regInfo: 'Inscriptions ouvertes sur demande',
      shortDescription:
        "Maîtrise des règles grammaticales, enrichissement du lexique et structuration de l'expression écrite et orale en arabe.",
      detailDescription:
        "Un programme dédié à la compréhension des règles grammaticales et à la fluidité de l'expression écrite et orale en langue arabe.",
      objectives: [
        'Maîtriser les structures grammaticales fondamentales.',
        'Enrichir le vocabulaire et la compréhension de texte.',
        'Rédiger des phrases et paragraphes structurés.',
      ],
      content: [
        'Leçons claires de grammaire et conjugaison.',
        'Lecture commentée et analyse de textes.',
        'Production écrite et expression orale guidée.',
      ],
    },
    {
      id: 'ateliers-application',
      category: 'arabe',
      categoryLabel: 'Langue arabe',
      badgeClass: 'bg-cat-arabe-bg text-cat-arabe',
      title: "Ateliers d'application et exercices",
      fullTitle: "Langue arabe — Ateliers d'application et exercices",
      image: ACADEMY_IMAGES.arabe,
      age: "Tranche d'âge : Enfants & Adolescents (à confirmer)",
      ageDetail: 'Enfants & Adolescents (à confirmer selon le niveau)',
      schedule: "Horaires : À confirmer par l'académie",
      scheduleDetail: "Horaires et durée à confirmer par l'académie",
      availability: 'Inscriptions ouvertes (sur demande)',
      regInfo: 'Inscriptions ouvertes sur demande',
      shortDescription:
        'Mise en pratique concrète des notions de langue arabe à travers des exercices guidés et des ateliers de rédaction.',
      detailDescription:
        'Des séances pratiques pour mettre en œuvre les notions apprises à travers des exercices variés et accompagnés.',
      objectives: [
        'Ancrer les règles de langue par la pratique régulière.',
        "Corriger les erreurs fréquentes à l'écrit.",
        'Gagner en rapidité et en précision.',
      ],
      content: [
        "Séries d'exercices progressifs corrigés en direct.",
        "Ateliers d'écriture et dictées adaptées.",
        'Jeux linguistiques et révisions thématiques.',
      ],
    },
    {
      id: 'activites-manuelles',
      category: 'creatifs',
      categoryLabel: 'Ateliers créatifs',
      badgeClass: 'bg-cat-creatif-bg text-cat-creatif',
      title: 'Activités manuelles',
      fullTitle: 'Ateliers créatifs — Activités manuelles',
      image: ACADEMY_IMAGES.creatifs,
      age: "Tranche d'âge : Enfants & Adolescents (à confirmer)",
      ageDetail: 'Enfants & Adolescents (à confirmer)',
      schedule: 'Horaires : Ateliers hebdomadaires (à confirmer)',
      scheduleDetail: 'Ateliers hebdomadaires (horaires à confirmer)',
      availability: 'Inscriptions ouvertes (sur demande)',
      regInfo: 'Inscriptions ouvertes sur demande',
      shortDescription:
        "Stimuler la motricité fine, l'imagination et le plaisir de réaliser des objets concrets étape par étape.",
      detailDescription:
        'Des ateliers pratiques où enfants et adolescents conçoivent et réalisent des projets concrets tout en développant leur habileté.',
      objectives: [
        'Développer la précision du geste et la motricité fine.',
        "Apprendre à suivre les étapes d'une réalisation.",
        'Valoriser la créativité et le travail de ses mains.',
      ],
      content: [
        'Travail du papier, carton, textile et matériaux variés.',
        'Assemblage, pliage et techniques de modelage.',
        "Réalisation d'un projet personnel à emporter.",
      ],
    },
    {
      id: 'ateliers-artistiques',
      category: 'creatifs',
      categoryLabel: 'Ateliers créatifs',
      badgeClass: 'bg-cat-creatif-bg text-cat-creatif',
      title: 'Ateliers artistiques',
      fullTitle: 'Ateliers créatifs — Ateliers artistiques',
      image: ACADEMY_IMAGES.creatifs,
      age: "Tranche d'âge : Enfants & Adolescents (à confirmer)",
      ageDetail: 'Enfants & Adolescents (à confirmer)',
      schedule: 'Horaires : Ateliers hebdomadaires (à confirmer)',
      scheduleDetail: 'Ateliers hebdomadaires (horaires à confirmer)',
      availability: 'Inscriptions ouvertes (sur demande)',
      regInfo: 'Inscriptions ouvertes sur demande',
      shortDescription:
        "Exploration du dessin, de la couleur et des techniques d'expression plastique dans un environnement inspirant.",
      detailDescription:
        "Un espace d'expression visuelle pour découvrir le dessin, la couleur et différentes techniques artistiques.",
      objectives: [
        'Explorer les bases du dessin, des proportions et des couleurs.',
        'Exprimer sa sensibilité artistique en toute liberté.',
        'Découvrir plusieurs médiums et techniques.',
      ],
      content: [
        "Croquis d'observation et dessin d'imagination.",
        'Peinture, pastel, aquarelle et compositions mixtes.',
        'Projets thématiques individuels et collectifs.',
      ],
    },
    {
      id: 'creation-decoration',
      category: 'creatifs',
      categoryLabel: 'Ateliers créatifs',
      badgeClass: 'bg-cat-creatif-bg text-cat-creatif',
      title: 'Création et décoration',
      fullTitle: 'Ateliers créatifs — Création et décoration',
      image: ACADEMY_IMAGES.creatifs,
      age: "Tranche d'âge : Enfants & Adolescents (à confirmer)",
      ageDetail: 'Enfants & Adolescents (à confirmer)',
      schedule: 'Horaires : Selon le calendrier des ateliers',
      scheduleDetail: 'Selon le calendrier des ateliers (à confirmer)',
      availability: 'Inscriptions ouvertes (sur demande)',
      regInfo: 'Inscriptions ouvertes sur demande',
      shortDescription:
        "Conception d'objets décoratifs originaux alliant sens esthétique, créativité et savoir-faire manuel.",
      detailDescription:
        'Imaginer et fabriquer des objets décoratifs originaux en associant sens esthétique et techniques créatives.',
      objectives: [
        'Associer harmonieusement couleurs, textures et formes.',
        "Concevoir un objet décoratif de l'idée à la finition.",
        'Développer le goût du détail et du soin.',
      ],
      content: [
        "Customisation d'objets et création d'accessoires.",
        'Compositions décoratives saisonnières.',
        'Techniques de finition et mise en valeur.',
      ],
    },
  ],
  ar: [
    {
      id: 'francais',
      category: 'langues',
      categoryLabel: 'اللغات',
      badgeClass: 'bg-cat-langues-bg text-cat-langues',
      title: 'اللغة الفرنسية',
      fullTitle: 'اللغات — اللغة الفرنسية',
      image: ACADEMY_IMAGES.langues,
      age: 'الفئة العمرية: الأطفال والمراهقون (تؤكد لاحقاً)',
      ageDetail: 'الأطفال والمراهقون (مجموعات حسب المستوى تؤكد لاحقاً)',
      schedule: 'الأوقات: حسب المجموعة المؤكدة',
      scheduleDetail: 'تؤكد الأوقات والمدة عند تشكيل المجموعة',
      availability: 'التسجيل مفتوح (عند الطلب)',
      regInfo: 'التسجيل مفتوح عند الطلب',
      shortDescription:
        'تطوير الطلاقة الشفهية، الفهم القرائي وجودة التعبير الكتابي من خلال ورشات تفاعلية.',
      detailDescription:
        'برنامج منظم لتطوير إتقان اللغة الفرنسية شفهياً وكتابياً، وإثراء الرصيد اللغوي وتعزيز ثقة الأطفال والمراهقين.',
      objectives: [
        'تحسين الفهم الكتابي والشفهي.',
        'تنظيم التعبير الكتابي بوضوح ودقة.',
        'التحدث بطلاقة أثناء النقاشات الموجهة.',
      ],
      content: [
        'ورشات قراءة نشطة وتحليل نصوص مناسبة.',
        'تمثيل أدوار، حوارات وعروض شفهية.',
        'تمارين تطبيقية في الإملاء، والتركيب والتحرير.',
      ],
    },
    {
      id: 'anglais',
      category: 'langues',
      categoryLabel: 'اللغات',
      badgeClass: 'bg-cat-langues-bg text-cat-langues',
      title: 'اللغة الإنجليزية',
      fullTitle: 'اللغات — اللغة الإنجليزية',
      image: ACADEMY_IMAGES.langues,
      age: 'الفئة العمرية: الأطفال والمراهقون (تؤكد لاحقاً)',
      ageDetail: 'الأطفال والمراهقون (مجموعات حسب المستوى تؤكد لاحقاً)',
      schedule: 'الأوقات: حسب المجموعة المؤكدة',
      scheduleDetail: 'تؤكد الأوقات والمدة عند تشكيل المجموعة',
      availability: 'التسجيل مفتوح (عند الطلب)',
      regInfo: 'التسجيل مفتوح عند الطلب',
      shortDescription:
        'ممارسة حيوية للغة الإنجليزية عبر الحوار، ومواقف التواصل اليومية وإثراء المفردات تدريجياً.',
      detailDescription:
        'جلسات تفاعلية تركز على الممارسة الشفهية، والاستماع واكتساب مفردات اللغة الإنجليزية بشكل طبيعي.',
      objectives: [
        'تطوير الفهم السمعي والنطق السليم.',
        'الجرأة على التعبير التلقائي بالإنجليزية.',
        'اكتساب التراكيب النحوية الأساسية.',
      ],
      content: [
        'مواقف من الحياة اليومية وحوارات تفاعلية.',
        'أنشطة ممتعة للمفردات والاستماع.',
        'ورشات قراءة وتعبير كتابي متدرج.',
      ],
    },
    {
      id: 'accompagnement-scolaire',
      category: 'soutien',
      categoryLabel: 'الدعم المدرسي',
      badgeClass: 'bg-cat-soutien-bg text-cat-soutien',
      title: 'المرافقة المدرسية',
      fullTitle: 'الدعم المدرسي — المرافقة المدرسية',
      image: ACADEMY_IMAGES.soutien,
      age: 'الفئة العمرية: الابتدائي والإعدادي (تؤكد لاحقاً)',
      ageDetail: 'الأطفال والمراهقون (تؤكد حسب المستوى)',
      schedule: 'الأوقات: تؤكد حسب المستوى',
      scheduleDetail: 'أوقات مكيّفة مع التقويم الدراسي (تؤكد لاحقاً)',
      availability: 'التسجيل مفتوح (عند الطلب)',
      regInfo: 'التسجيل مفتوح عند الطلب',
      shortDescription:
        'متابعة منتظمة لمساعدة التلميذ على تنظيم عمله، وفهم دروسه واكتساب الاستقلالية.',
      detailDescription:
        'مرافقة تربوية مشجعة لمساعدة كل تلميذ على تنظيم واجباته، واستيعاب دروسه والاعتماد على نفسه.',
      objectives: [
        'اكتساب منهجية عمل فعالة.',
        'تجاوز الصعوبات في المفاهيم المدروسة في القسم.',
        'تعزيز الانتظام والاستقلالية الدراسية.',
      ],
      content: [
        'متابعة الواجبات ومراجعة الدروس.',
        'تمارين موجهة وشروحات مخصصة.',
        'نصائح للتنظيم والتحضير للاختبارات.',
      ],
    },
    {
      id: 'renforcement-apprentissages',
      category: 'soutien',
      categoryLabel: 'الدعم المدرسي',
      badgeClass: 'bg-cat-soutien-bg text-cat-soutien',
      title: 'تقوية التعلمات',
      fullTitle: 'الدعم المدرسي — تقوية التعلمات',
      image: ACADEMY_IMAGES.soutien,
      age: 'الفئة العمرية: تؤكد حسب الاحتياجات',
      ageDetail: 'الأطفال والمراهقون (تؤكد حسب الاحتياجات)',
      schedule: 'الأوقات: جلسات موجهة (تؤكد لاحقاً)',
      scheduleDetail: 'جلسات موجهة (تؤكد الأوقات لاحقاً)',
      availability: 'التسجيل مفتوح (عند الطلب)',
      regInfo: 'التسجيل مفتوح عند الطلب',
      shortDescription:
        'ترسيخ موجه للمفاهيم الأساسية عبر تمارين متدرجة تلائم وتيرة كل متعلم.',
      detailDescription:
        'حصص مركزة لترسيخ الأساسيات الضرورية والتقدم بثبات واطمئنان في المواد الرئيسية.',
      objectives: [
        'معالجة الثغرات المحددة بشكل تدريجي.',
        'ترسيخ فهم المفاهيم الأساسية.',
        'تعزيز الثقة أثناء حل التمارين.',
      ],
      content: [
        'تقييم أولي للاحتياجات مع المؤطر.',
        'سلاسل تمارين متدرجة وموجهة.',
        'تقارير دورية حول التقدم المحرز.',
      ],
    },
    {
      id: 'programme-preparatoire',
      category: 'preparation',
      categoryLabel: 'التحضير المدرسي',
      badgeClass: 'bg-cat-prep-bg text-cat-prep',
      title: 'البرنامج التحضيري',
      fullTitle: 'التحضير المدرسي — البرنامج التحضيري',
      image: ACADEMY_IMAGES.preparation,
      age: 'الفئة العمرية: التعليم الأولي (تؤكد لاحقاً)',
      ageDetail: 'الأطفال الصغار (الفئة العمرية تؤكد لاحقاً)',
      schedule: 'الأوقات: تؤكد من طرف الأكاديمية',
      scheduleDetail: 'الأوقات والمدة تؤكد من طرف الأكاديمية',
      availability: 'التسجيل مفتوح (عند الطلب)',
      regInfo: 'التسجيل مفتوح عند الطلب',
      shortDescription:
        'تهيئة سلسة لدخول مسار التعلمات المنظمة عبر أنشطة إيقاظ وتفتح متدرجة.',
      detailDescription:
        'مسار إيقاظ مصمم لتهيئة الأطفال الصغار للتعلمات المدرسية الأولى في إطار مريح ومشجع.',
      objectives: [
        'تنمية الفضول ومتعة التعلم.',
        'تحفيز الانتباه، اللغة والحركية الدقيقة.',
        'إعداد الطفل لقواعد الحياة الجماعية.',
      ],
      content: [
        'أنشطة إيقاظ حسي ولغوي.',
        'ألعاب تربوية منظمة ومعالم الزمان والمكان.',
        'ورشات التخطيط والتهيئة للقراءة.',
      ],
    },
    {
      id: 'initiation-fondamentales',
      category: 'preparation',
      categoryLabel: 'التحضير المدرسي',
      badgeClass: 'bg-cat-prep-bg text-cat-prep',
      title: 'التهيئة للمواد الأساسية',
      fullTitle: 'التحضير المدرسي — التهيئة للمواد الأساسية',
      image: ACADEMY_IMAGES.preparation,
      age: 'الفئة العمرية: المتعلمون الصغار (تؤكد لاحقاً)',
      ageDetail: 'المتعلمون الصغار (الفئة العمرية تؤكد لاحقاً)',
      schedule: 'الأوقات: تؤكد من طرف الأكاديمية',
      scheduleDetail: 'الأوقات والمدة تؤكد من طرف الأكاديمية',
      availability: 'التسجيل مفتوح (عند الطلب)',
      regInfo: 'التسجيل مفتوح عند الطلب',
      shortDescription:
        'اكتشاف منظم لأساسيات القراءة، والحساب والمنطق في بيئة تربوية حاضنة.',
      detailDescription:
        'اكتشاف لطيف ومنظم لمبادئ القراءة، والعدّ والتفكير المنطقي.',
      objectives: [
        'وضع المعالم الأولى للقراءة والكتابة.',
        'التعرف على الأعداد والعمليات البسيطة.',
        'تشجيع الملاحظة والتفكير المنطقي.',
      ],
      content: [
        'ورشات الوعي الصوتي والتعرف على الحروف.',
        'أنشطة التعداد اليدوي وألعاب المنطق.',
        'تمارين تطبيقية مبسطة تراعي وتيرة الطفل.',
      ],
    },
    {
      id: 'activites-montessori',
      category: 'preparation',
      categoryLabel: 'التحضير المدرسي',
      badgeClass: 'bg-cat-prep-bg text-cat-prep',
      title: 'أنشطة مونتيسوري',
      fullTitle: 'التحضير المدرسي — أنشطة مونتيسوري',
      image: ACADEMY_IMAGES.preparation,
      age: 'الفئة العمرية: حسب توفر المجموعة',
      ageDetail: 'الأطفال الصغار (حسب التوفر)',
      schedule: 'الأوقات: حسب توفر الحصص',
      scheduleDetail: 'الأوقات: حسب توفر الحصة الزمنية',
      availability: 'حسب التوفر — الطلب مفتوح',
      regInfo: 'متاح حسب فتح المجموعات — الطلب مفتوح',
      shortDescription:
        'ورشات حسية والتعامل مع وسائل تربوية تعزز الاستقلالية، والتركيز وحب الاستطلاع.',
      detailDescription:
        'ورشات تعتمد على الممارسة الحسية الملموسة والاستقلالية، تُقدم حسب توفر المجموعات.',
      objectives: [
        'تشجيع الاستقلالية والثقة بالنفس.',
        'تنمية التركيز من خلال المناولة العملية.',
        'احترام وتيرة الاكتشاف الفردية لكل طفل.',
      ],
      content: [
        'ورشات الحياة العملية والتناسق الحركي.',
        'وسائل حسية للأشكال والأحجام والألوان.',
        'اكتشاف لمسي للحروف والكميات.',
      ],
    },
    {
      id: 'grammaire-expression',
      category: 'arabe',
      categoryLabel: 'اللغة العربية',
      badgeClass: 'bg-cat-arabe-bg text-cat-arabe',
      title: 'القواعد والتعبير',
      fullTitle: 'اللغة العربية — القواعد والتعبير',
      image: ACADEMY_IMAGES.arabe,
      age: 'الفئة العمرية: الأطفال والمراهقون (تؤكد لاحقاً)',
      ageDetail: 'الأطفال والمراهقون (تؤكد حسب المستوى)',
      schedule: 'الأوقات: تؤكد حسب المستوى',
      scheduleDetail: 'الأوقات والمدة تؤكد من طرف الأكاديمية',
      availability: 'التسجيل مفتوح (عند الطلب)',
      regInfo: 'التسجيل مفتوح عند الطلب',
      shortDescription:
        'إتقان القواعد النحوية، إثراء المعجم وبناء التعبير الكتابي والشفهي باللغة العربية.',
      detailDescription:
        'برنامج مخصص لفهم القواعد النحوية وتنمية سلاسة التعبير الكتابي والشفهي باللغة العربية.',
      objectives: [
        'إتقان التراكيب النحوية الأساسية.',
        'إثراء الرصيد اللغوي وفهم المقروء.',
        'تحرير جمل وفقرات متماسكة المعنى.',
      ],
      content: [
        'دروس واضحة في النحو والصرف.',
        'قراءة مشروحة وتحليل نصوص مختارة.',
        'إنتاج كتابي وتعبير شفهي موجه.',
      ],
    },
    {
      id: 'ateliers-application',
      category: 'arabe',
      categoryLabel: 'اللغة العربية',
      badgeClass: 'bg-cat-arabe-bg text-cat-arabe',
      title: 'ورشات التطبيق والتمارين',
      fullTitle: 'اللغة العربية — ورشات التطبيق والتمارين',
      image: ACADEMY_IMAGES.arabe,
      age: 'الفئة العمرية: الأطفال والمراهقون (تؤكد لاحقاً)',
      ageDetail: 'الأطفال والمراهقون (تؤكد حسب المستوى)',
      schedule: 'الأوقات: تؤكد من طرف الأكاديمية',
      scheduleDetail: 'الأوقات والمدة تؤكد من طرف الأكاديمية',
      availability: 'التسجيل مفتوح (عند الطلب)',
      regInfo: 'التسجيل مفتوح عند الطلب',
      shortDescription:
        'تطبيق عملي لمفاهيم اللغة العربية عبر تمارين موجهة وورشات للتحرير والكتابة.',
      detailDescription:
        'حصص تطبيقية لتثبيت القواعد والمكتسبات اللغوية من خلال تمارين متنوعة ومصححة.',
      objectives: [
        'ترسيخ قواعد اللغة بالممارسة المنتظمة.',
        'تصحيح الأخطاء الإملائية والكتابية الشائعة.',
        'اكتساب السرعة والدقة في الإنجاز.',
      ],
      content: [
        'سلاسل تمارين متدرجة تُصحح مباشرة.',
        'ورشات كتابة وإملاء مكيّفة.',
        'ألعاب لغوية ومراجعات موضوعاتية.',
      ],
    },
    {
      id: 'activites-manuelles',
      category: 'creatifs',
      categoryLabel: 'الورشات الإبداعية',
      badgeClass: 'bg-cat-creatif-bg text-cat-creatif',
      title: 'الأشغال اليدوية',
      fullTitle: 'الورشات الإبداعية — الأشغال اليدوية',
      image: ACADEMY_IMAGES.creatifs,
      age: 'الفئة العمرية: الأطفال والمراهقون (تؤكد لاحقاً)',
      ageDetail: 'الأطفال والمراهقون (تؤكد لاحقاً)',
      schedule: 'الأوقات: ورشات أسبوعية (تؤكد لاحقاً)',
      scheduleDetail: 'ورشات أسبوعية (تؤكد الأوقات لاحقاً)',
      availability: 'التسجيل مفتوح (عند الطلب)',
      regInfo: 'التسجيل مفتوح عند الطلب',
      shortDescription:
        'تنمية المهارات الحركية الدقيقة، والخيال ومتعة إنجاز أعمال ملموسة خطوة بخطوة.',
      detailDescription:
        'ورشات عملية يصمم فيها الأطفال والمراهقون مشاريع يدوية ملموسة مع تطوير مهارتهم الحركية.',
      objectives: [
        'تطوير دقة الحركة والتناسق اليدوي.',
        'تعلم اتباع مراحل إنجاز مشروع متكامل.',
        'تثمين الإبداع والعمل اليدوي المتقن.',
      ],
      content: [
        'العمل بالورق، والكرتون، والنسيج وخامات متنوعة.',
        'تقنيات التجميع، والطي والتشكيل.',
        'إنجاز مشروع شخصي يأخذه المتعلم معه.',
      ],
    },
    {
      id: 'ateliers-artistiques',
      category: 'creatifs',
      categoryLabel: 'الورشات الإبداعية',
      badgeClass: 'bg-cat-creatif-bg text-cat-creatif',
      title: 'الورشات الفنية',
      fullTitle: 'الورشات الإبداعية — الورشات الفنية',
      image: ACADEMY_IMAGES.creatifs,
      age: 'الفئة العمرية: الأطفال والمراهقون (تؤكد لاحقاً)',
      ageDetail: 'الأطفال والمراهقون (تؤكد لاحقاً)',
      schedule: 'الأوقات: ورشات أسبوعية (تؤكد لاحقاً)',
      scheduleDetail: 'ورشات أسبوعية (تؤكد الأوقات لاحقاً)',
      availability: 'التسجيل مفتوح (عند الطلب)',
      regInfo: 'التسجيل مفتوح عند الطلب',
      shortDescription:
        'استكشاف الرسم، والألوان وتقنيات التعبير التشكيلي في بيئة ملهمة ومشجعة.',
      detailDescription:
        'فضاء للتعبير البصري لاكتشاف أساسيات الرسم، وتناغم الألوان ومختلف التقنيات الفنية.',
      objectives: [
        'استكشاف مبادئ الرسم والنسب والألوان.',
        'التعبير عن الحس الفني بكل حرية.',
        'التعرف على خامات وتقنيات تشكيلية متعددة.',
      ],
      content: [
        'تخطيطات الملاحظة والرسم الإبداعي.',
        'التلوين، الباستيل، الألوان المائية والتراكيب المختلطة.',
        'مشاريع فنية موضوعاتية فردية وجماعية.',
      ],
    },
    {
      id: 'creation-decoration',
      category: 'creatifs',
      categoryLabel: 'الورشات الإبداعية',
      badgeClass: 'bg-cat-creatif-bg text-cat-creatif',
      title: 'الإبداع والزخرفة',
      fullTitle: 'الورشات الإبداعية — الإبداع والزخرفة',
      image: ACADEMY_IMAGES.creatifs,
      age: 'الفئة العمرية: الأطفال والمراهقون (تؤكد لاحقاً)',
      ageDetail: 'الأطفال والمراهقون (تؤكد لاحقاً)',
      schedule: 'الأوقات: حسب جدول الورشات',
      scheduleDetail: 'حسب جدول الورشات (يؤكد لاحقاً)',
      availability: 'التسجيل مفتوح (عند الطلب)',
      regInfo: 'التسجيل مفتوح عند الطلب',
      shortDescription:
        'ابتكار قطع زخرفية فريدة تجمع بين الذوق الجمالي، والإبداع والمهارة اليدوية.',
      detailDescription:
        'تخيل وصناعة قطع زخرفية مبتكرة بالجمع بين الحس الجمالي والتقنيات الإبداعية.',
      objectives: [
        'التنسيق المتناغم للألوان والمواد والأشكال.',
        'تصميم قطعة زخرفية من الفكرة حتى اللمسة النهائية.',
        'تنمية الاهتمام بالتفاصيل والإتقان.',
      ],
      content: [
        'تزيين القطع وصناعة الإكسسوارات.',
        'تراكيب زخرفية موسمية متنوعة.',
        'تقنيات التشطيب وإبراز الجمالية.',
      ],
    },
  ],
};

const GALLERY_BY_LANG: Record<Language, GalleryItem[]> = {
  fr: [
    {
      id: 'langues',
      title: 'Apprentissage des langues',
      tag: 'Français & Anglais',
      tagClass: 'text-cat-langues bg-cat-langues-bg',
      image: ACADEMY_IMAGES.langues,
      alt: "Illustration d'apprentissage des langues",
      category: 'langues',
    },
    {
      id: 'soutien',
      title: 'Ateliers éducatifs',
      tag: 'Soutien scolaire',
      tagClass: 'text-cat-soutien bg-cat-soutien-bg',
      image: ACADEMY_IMAGES.soutien,
      alt: "Illustration d'ateliers éducatifs et soutien",
      category: 'soutien',
    },
    {
      id: 'creatifs',
      title: 'Activités créatives',
      tag: 'Arts & Décoration',
      tagClass: 'text-cat-creatif bg-cat-creatif-bg',
      image: ACADEMY_IMAGES.creatifs,
      alt: "Illustration d'activités créatives et artistiques",
      category: 'creatifs',
    },
    {
      id: 'preparation',
      title: 'Parcours enfants',
      tag: 'Éveil & Montessori',
      tagClass: 'text-cat-prep bg-cat-prep-bg',
      image: ACADEMY_IMAGES.preparation,
      alt: "Illustration d'activités d'éveil pour enfants",
      category: 'preparation',
    },
    {
      id: 'adolescents',
      title: 'Ateliers adolescents',
      tag: 'Projets & Méthode',
      tagClass: 'text-primary bg-primary-container',
      image: ACADEMY_IMAGES.teenWorkshop,
      alt: "Illustration d'ateliers pour adolescents",
      category: 'soutien',
    },
    {
      id: 'arabe',
      title: 'Ateliers de langue arabe',
      tag: 'Grammaire & Pratique',
      tagClass: 'text-cat-arabe bg-cat-arabe-bg',
      image: ACADEMY_IMAGES.arabe,
      alt: "Illustration d'ateliers de langue arabe",
      category: 'arabe',
    },
  ],
  ar: [
    {
      id: 'langues',
      title: 'تعلم اللغات',
      tag: 'الفرنسية والإنجليزية',
      tagClass: 'text-cat-langues bg-cat-langues-bg',
      image: ACADEMY_IMAGES.langues,
      alt: 'صورة توضيحية لتعلم اللغات',
      category: 'langues',
    },
    {
      id: 'soutien',
      title: 'الورشات التعليمية',
      tag: 'الدعم المدرسي',
      tagClass: 'text-cat-soutien bg-cat-soutien-bg',
      image: ACADEMY_IMAGES.soutien,
      alt: 'صورة توضيحية للورشات التعليمية والدعم',
      category: 'soutien',
    },
    {
      id: 'creatifs',
      title: 'الأنشطة الإبداعية',
      tag: 'الفنون والزخرفة',
      tagClass: 'text-cat-creatif bg-cat-creatif-bg',
      image: ACADEMY_IMAGES.creatifs,
      alt: 'صورة توضيحية للأنشطة الإبداعية والفنية',
      category: 'creatifs',
    },
    {
      id: 'preparation',
      title: 'مسارات الأطفال',
      tag: 'الإيقاظ ومونتيسوري',
      tagClass: 'text-cat-prep bg-cat-prep-bg',
      image: ACADEMY_IMAGES.preparation,
      alt: 'صورة توضيحية لأنشطة الإيقاظ للأطفال',
      category: 'preparation',
    },
    {
      id: 'adolescents',
      title: 'ورشات المراهقين',
      tag: 'مشاريع ومنهجية',
      tagClass: 'text-primary bg-primary-container',
      image: ACADEMY_IMAGES.teenWorkshop,
      alt: 'صورة توضيحية لورشات المراهقين',
      category: 'soutien',
    },
    {
      id: 'arabe',
      title: 'ورشات اللغة العربية',
      tag: 'القواعد والتطبيق',
      tagClass: 'text-cat-arabe bg-cat-arabe-bg',
      image: ACADEMY_IMAGES.arabe,
      alt: 'صورة توضيحية لورشات اللغة العربية',
      category: 'arabe',
    },
  ],
};

export const CATEGORY_IDS: CategoryId[] = [
  'langues',
  'soutien',
  'preparation',
  'arabe',
  'creatifs',
];

export function getCategories(lang: Language): Record<CategoryId, CategoryInfo> {
  return CATEGORIES_BY_LANG[lang];
}

export function getCategoryList(lang: Language): CategoryInfo[] {
  const map = CATEGORIES_BY_LANG[lang];
  return CATEGORY_IDS.map((id) => map[id]);
}

export function getPrograms(lang: Language): ProgramItem[] {
  return PROGRAMS_BY_LANG[lang];
}

export function getGalleryItems(lang: Language): GalleryItem[] {
  return GALLERY_BY_LANG[lang];
}

export function findProgramIdByAnyTitle(value: string): ProgramId | '' {
  if (!value) return '';
  for (const lang of ['fr', 'ar'] as Language[]) {
    const match = PROGRAMS_BY_LANG[lang].find(
      (p) => p.id === value || p.fullTitle === value || p.title === value
    );
    if (match) return match.id;
  }
  return '';
}

export const REGISTRATIONS_STORAGE_KEY = 'jupiter_academy_registrations_v1';
export const LANGUAGE_STORAGE_KEY = 'jupiter_academy_lang_v1';

export function loadSavedLanguage(): Language {
  try {
    const raw = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (raw === 'ar' || raw === 'fr') return raw;
  } catch {
    // Ignore storage access errors
  }
  return 'fr';
}

export function saveLanguagePreference(lang: Language): void {
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    // Ignore storage access errors
  }
}

export function loadSavedRegistrations(): RegistrationRecord[] {
  try {
    const raw = window.localStorage.getItem(REGISTRATIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveRegistrationRecord(
  record: Omit<RegistrationRecord, 'id' | 'createdAt'>
): RegistrationRecord {
  const randomCode = Math.floor(1000 + Math.random() * 9000);
  const newRecord: RegistrationRecord = {
    ...record,
    id: `JA-${new Date().getFullYear()}-${randomCode}`,
    createdAt: new Date().toISOString(),
  };
  try {
    const existing = loadSavedRegistrations();
    window.localStorage.setItem(
      REGISTRATIONS_STORAGE_KEY,
      JSON.stringify([newRecord, ...existing])
    );
  } catch {
    // Ignore storage quota errors gracefully
  }
  return newRecord;
}
