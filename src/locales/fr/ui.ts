/**
 * Interface texts — French (source language).
 * `src/locales/ar/ui.ts` and `src/locales/en/ui.ts` must have the same shape
 * (TypeScript enforces it). Placeholders like {name} are filled at runtime.
 */
import type { FaqGroup } from '../../lib/backend/types';

/** Plural forms keyed by Intl.PluralRules category; `other` is required. */
export type Plural = { other: string } & Partial<Record<'zero' | 'one' | 'two' | 'few' | 'many', string>>;

export interface FaqEntry {
  id: string;
  group: FaqGroup;
  q: string;
  a: string;
}

const ui = {
  meta: {
    siteName: 'DigiOne Agency',
    slogan: 'Un clic. Tous vos services.',
    defaultDescription:
      'DigiOne simplifie vos démarches administratives, académiques, professionnelles et numériques grâce à un accompagnement en ligne accessible et efficace.',
    organizationDescription:
      'Agence multiservice en ligne en Algérie : démarches administratives, visa et voyage, services étudiants, carrière, design graphique et solutions digitales.',
  },

  a11y: {
    skipToContent: 'Aller au contenu principal',
    mainNav: 'Navigation principale',
    footerNav: 'Liens du pied de page',
    breadcrumb: 'Fil d’Ariane',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    chooseLanguage: 'Choisir la langue',
    homeLink: 'DigiOne — accueil',
    newTab: '(s’ouvre dans un nouvel onglet)',
    whatsappFloat: 'Discuter avec DigiOne sur WhatsApp',
    heroVisual: 'Illustration : les six domaines de services DigiOne reliés à un seul point de contact',
  },

  nav: {
    home: 'Accueil',
    services: 'Services',
    about: 'À propos',
    how: 'Comment ça marche',
    faq: 'FAQ',
    contact: 'Contact',
    request: 'Demander un service',
    menuTitle: 'Nos domaines de services',
    menuText: 'Choisissez un domaine pour découvrir le détail de chaque service.',
    allServices: 'Voir tous les services',
  },

  common: {
    viewServices: 'Voir les services',
    viewDetails: 'Voir le détail',
    learnMore: 'En savoir plus',
    requestThis: 'Demander ce service',
    requestService: 'Demander un service',
    whatsapp: 'WhatsApp',
    writeWhatsApp: 'Écrire sur WhatsApp',
    priceOnRequest: 'Sur devis',
    priceFrom: 'À partir de {amount} DA',
    priceFixed: '{amount} DA',
    backToServices: 'Tous les services',
    seeAll: 'Tout voir',
    close: 'Fermer',
    copy: 'Copier',
    copied: 'Copié !',
    optional: 'facultatif',
    comingSoon: 'Bientôt disponible',
    servicesCount: { one: '{n} service', other: '{n} services' } as Plural,
    error: 'Une erreur est survenue.',
    or: 'ou',
  },

  whatsapp: {
    unavailable: 'Le numéro WhatsApp de DigiOne sera bientôt disponible. En attendant, utilisez le formulaire de demande.',
    general: 'Bonjour DigiOne, je souhaite avoir des informations sur vos services.',
    service: 'Bonjour DigiOne, je souhaite une assistance pour : {service} ({category}).\n\nVoici les détails de ma demande :\n',
    category: 'Bonjour DigiOne, je souhaite une assistance dans le domaine : {category}.\n\nVoici les détails de ma demande :\n',
    feedback: 'Bonjour DigiOne, je souhaite partager mon avis sur le service dont j’ai bénéficié.',
    custom: 'Bonjour DigiOne, je souhaite une assistance pour un besoin qui ne figure pas sur le site :\n',
    followUp: 'Bonjour DigiOne, je viens d’envoyer une demande sur votre site (référence {reference}).',
    floatLabel: 'Discutons sur WhatsApp',
  },

  home: {
    seo: {
      title: 'DigiOne — Vos démarches et services en ligne en Algérie',
      description:
        'Assistance administrative en ligne, aide au visa, inscription universitaire, création de CV, design graphique et sites web : vos démarches simplifiées.',
    },
    hero: {
      eyebrow: 'Agence de services numériques · Algérie',
      titleLine1: 'Tous vos services.',
      titleLine2: 'À portée de clic.',
      text: 'DigiOne simplifie vos démarches administratives, académiques, professionnelles et numériques grâce à un accompagnement en ligne accessible et efficace.',
      primaryCta: 'Explorer nos services',
      secondaryCta: 'Demander un service',
      points: ['Accompagnement en ligne', 'Tarif annoncé avant de commencer', 'Aucun mot de passe demandé'],
      visualCaption: 'Un seul point de contact',
      clickLabel: 'Un clic',
    },
    categories: {
      eyebrow: 'Nos domaines',
      title: 'Six domaines, un seul interlocuteur',
      text: 'Des démarches administratives à la création de votre site web, DigiOne vous accompagne avec méthode, clarté et confidentialité.',
    },
    why: {
      eyebrow: 'Pourquoi DigiOne',
      title: 'Des démarches simplifiées, un accompagnement humain',
      text: 'Nous combinons la simplicité du numérique et l’écoute d’un vrai interlocuteur, pour que vos démarches avancent sans stress.',
      convenience: {
        title: 'Simplicité',
        text: 'Une seule adresse pour toutes vos démarches : vous décrivez votre besoin, nous avançons avec vous.',
      },
      online: {
        title: 'Accessible en ligne',
        text: 'Depuis votre téléphone ou votre ordinateur, où que vous soyez, sans déplacement inutile.',
      },
      personal: {
        title: 'Accompagnement personnalisé',
        text: 'Chaque demande est étudiée individuellement, avec des explications claires à chaque étape.',
      },
      time: {
        title: 'Gain de temps',
        text: 'Moins d’allers-retours et moins d’erreurs : nous préparons et vérifions les éléments avec vous.',
      },
      confidential: {
        title: 'Confidentialité',
        text: 'Vos informations servent uniquement à traiter votre demande. Nous ne demandons jamais vos mots de passe.',
      },
      professional: {
        title: 'Service professionnel',
        text: 'Méthode, rigueur et transparence : le tarif et les conditions sont annoncés avant de commencer.',
      },
      illustration: 'Illustration',
      chatCustomer: 'Bonjour, j’ai besoin d’aide pour préparer mon dossier d’inscription.',
      chatAgent: 'Avec plaisir. Voici la liste des éléments à préparer : nous vérifions tout avec vous avant l’envoi.',
      checklist: ['Demande reçue', 'Éléments vérifiés', 'Tarif confirmé', 'Livraison'],
      devices: ['Téléphone', 'Ordinateur'],
      noPassword: 'Aucun mot de passe demandé',
    },
    how: {
      eyebrow: 'Comment ça marche',
      title: 'Quatre étapes, zéro complication',
      text: 'Un parcours clair, du premier clic à la livraison. Vous savez toujours où en est votre demande.',
      steps: [
        { title: 'Explorer', text: 'Parcourez nos services et trouvez celui qui correspond à votre besoin.' },
        { title: 'Demander', text: 'Envoyez votre demande depuis le site ou par WhatsApp.' },
        {
          title: 'Confirmation',
          text: 'Notre équipe étudie votre demande et vous contacte pour confirmer les détails, les éléments nécessaires, la disponibilité et le tarif.',
        },
        { title: 'Livraison', text: 'Recevez votre accompagnement, vos documents préparés ou le service numérique demandé.' },
      ],
      cta: 'Voir le parcours en détail',
    },
    featured: {
      eyebrow: 'À la une',
      title: 'Une sélection de nos services',
      text: 'Un aperçu des demandes que nous traitons dans chacun de nos domaines.',
      cta: 'Voir tous les services',
    },
    trust: {
      eyebrow: 'Transparence',
      title: 'Un accompagnement clair, sans fausses promesses',
      text: 'Une relation de confiance commence par des règles simples, connues dès le départ.',
      items: [
        {
          title: 'Un service d’assistance',
          text: 'DigiOne vous accompagne et vous conseille. Nous ne sommes ni une administration, ni une ambassade, ni une université.',
        },
        {
          title: 'Les décisions restent aux institutions',
          text: 'Les décisions officielles appartiennent toujours aux organismes compétents.',
        },
        {
          title: 'Aucune garantie de résultat',
          text: 'DigiOne ne garantit pas l’obtention d’un visa, d’une décision administrative, d’une admission ou d’un emploi.',
        },
        {
          title: 'Jamais de mot de passe',
          text: 'Ne communiquez jamais vos mots de passe ni d’identifiants sensibles inutiles : nous ne vous les demanderons pas.',
        },
        {
          title: 'Tarifs annoncés à l’avance',
          text: 'Les frais et les conditions sont communiqués avant le début de tout travail.',
        },
      ],
    },
    testimonials: {
      eyebrow: 'Témoignages',
      title: 'Vos avis comptent',
      text: 'Les témoignages de nos clients seront publiés ici, avec leur accord.',
      placeholderBadge: 'Emplacement réservé',
      placeholderText: 'Cet espace accueillera de vrais avis clients après leur expérience avec DigiOne. Aucun témoignage n’est inventé.',
      shareTitle: 'Vous avez fait appel à DigiOne ?',
      shareCta: 'Partager votre avis',
      rating: 'Note : {n} sur 5',
    },
    faq: {
      eyebrow: 'Questions fréquentes',
      title: 'Vous avez des questions ?',
      text: 'Les réponses aux questions que l’on nous pose le plus souvent.',
      cta: 'Voir toutes les questions',
    },
    finalCta: {
      title: 'Prêt à simplifier vos démarches ?',
      text: 'Décrivez votre besoin en quelques lignes : nous revenons vers vous pour confirmer les détails et le tarif avant de commencer.',
      primary: 'Demander votre service',
      whatsapp: 'Écrire sur WhatsApp',
      note: 'Sans engagement : le tarif vous est communiqué avant tout travail.',
    },
  },

  servicesPage: {
    seo: {
      title: 'Catalogue de services en ligne en Algérie',
      description:
        'Assistance administrative en ligne, aide au visa, services étudiants, création de CV, design graphique et création de sites web : trouvez votre service.',
    },
    eyebrow: 'Catalogue',
    title: 'Tous nos services',
    text: 'Recherchez un service ou filtrez par domaine. Votre besoin n’apparaît pas ? Décrivez-le-nous, nous étudions aussi les demandes sur mesure.',
    searchLabel: 'Rechercher un service',
    searchPlaceholder: 'Ex. : visa, CV, inscription, logo, PDF…',
    clearSearch: 'Effacer la recherche',
    filterLabel: 'Filtrer par domaine',
    all: 'Tous',
    results: { one: '{n} service', other: '{n} services' } as Plural,
    emptyTitle: 'Aucun service ne correspond à votre recherche',
    emptyText: 'Essayez un autre mot-clé, ou décrivez-nous directement votre besoin : nous étudions aussi les demandes sur mesure.',
    customTitle: 'Un besoin qui ne figure pas dans la liste ?',
    customText: 'Décrivez-le-nous : si nous pouvons vous aider, nous vous le confirmons avec un tarif. Sinon, nous vous le disons honnêtement.',
    customCta: 'Faire une demande sur mesure',
  },

  categoryPage: {
    servicesTitle: 'Les services de ce domaine',
    highlightsTitle: 'Pourquoi passer par DigiOne',
    faqTitle: 'Questions fréquentes',
    noticeLabel: 'Important',
    ctaTitle: 'Besoin d’aide dans ce domaine ?',
    ctaText: 'Décrivez votre situation : nous vous indiquons ce dont nous avons besoin et le tarif avant de commencer.',
    otherCategories: 'Les autres domaines',
    portfolio: {
      title: 'Réalisations',
      text: 'Une sélection de projets réalisés par DigiOne.',
      emptyTitle: 'Portfolio en préparation',
      emptyText: 'Nos réalisations seront présentées ici prochainement.',
      viewProject: 'Voir le projet',
    },
  },

  servicePage: {
    overview: 'Présentation',
    audience: 'Pour qui ?',
    deliverables: 'Ce que DigiOne vous apporte',
    requirements: 'Documents et informations à préparer',
    requirementsNote: 'La liste exacte vous est confirmée après l’étude de votre demande. N’envoyez que les documents nécessaires.',
    noRequirements: 'Aucun document particulier : nous vous indiquons ce dont nous avons besoin après l’étude de votre demande.',
    process: 'Comment ça se passe',
    timing: 'Délai de traitement',
    pricing: 'Tarif',
    pricingText: 'Le tarif dépend de votre situation et de la complexité de la demande. Il vous est communiqué avant le début du travail, et rien ne commence sans votre accord.',
    faq: 'Questions fréquentes',
    notice: 'À savoir',
    related: 'Dans le même domaine',
    summaryTitle: 'En bref',
    categoryLabel: 'Domaine',
    priceLabel: 'Tarif',
    timingLabel: 'Délai',
    timingShort: 'Précisé à la confirmation',
    channelLabel: 'Demande',
    channelValue: 'Formulaire ou WhatsApp',
    safety: 'Ne transmettez jamais vos mots de passe ni vos codes de vérification.',
    unavailableTitle: 'Service momentanément indisponible',
    unavailableText: 'Ce service n’est pas proposé pour le moment. Contactez-nous pour en savoir plus ou découvrez les autres services du domaine.',
  },

  about: {
    seo: {
      title: 'À propos — Agence de services numériques',
      description:
        'DigiOne est une agence multiservice en ligne en Algérie qui simplifie les démarches administratives, académiques, professionnelles et numériques.',
    },
    eyebrow: 'À propos',
    title: 'Une assistance numérique pensée autour de vos besoins.',
    intro: [
      'DigiOne est une agence multiservice en ligne, conçue pour simplifier les démarches numériques et administratives du quotidien.',
      'Étudiants, demandeurs d’emploi, professionnels, entrepreneurs ou petites entreprises : nous vous aidons à comprendre ce qu’il faut faire, à préparer les bons éléments et à avancer sereinement, sans déplacements inutiles.',
    ],
    mission: {
      title: 'Notre mission',
      text: 'Rendre les démarches accessibles à tous grâce à un accompagnement en ligne clair, fiable et humain, du premier échange jusqu’à la livraison.',
    },
    vision: {
      title: 'Notre vision',
      text: 'Devenir le réflexe numérique de celles et ceux qui veulent faire avancer leurs projets administratifs, académiques, professionnels et digitaux — en un clic.',
    },
    valuesTitle: 'Nos valeurs',
    values: [
      { title: 'Le client au centre', text: 'Chaque demande est unique : nous prenons le temps de comprendre votre situation avant de proposer une solution.' },
      { title: 'Accessibilité en ligne', text: 'Nos services sont pensés pour être utilisés en ligne, depuis un téléphone comme depuis un ordinateur.' },
      { title: 'Professionnalisme', text: 'Rigueur, méthode et vérifications : chaque dossier est traité avec soin.' },
      { title: 'Confidentialité', text: 'Vos données servent uniquement à traiter votre demande. Nous ne demandons jamais vos mots de passe.' },
      { title: 'Transparence', text: 'Tarifs, conditions et limites de nos services sont annoncés clairement avant le début du travail.' },
      { title: 'Intégrité', text: 'Nous refusons toute demande frauduleuse : faux documents, fausses informations ou travail académique malhonnête.' },
    ],
    approachTitle: 'Notre approche',
    approach: [
      { title: 'Écouter', text: 'Vous décrivez votre besoin ; nous posons les bonnes questions.' },
      { title: 'Clarifier', text: 'Nous confirmons les éléments nécessaires, le tarif et l’estimation de délai.' },
      { title: 'Réaliser', text: 'Nous préparons, vérifions et avançons avec vous, étape par étape.' },
      { title: 'Accompagner', text: 'Nous livrons et restons disponibles pour les ajustements convenus.' },
    ],
    isTitle: 'Ce que nous sommes',
    is: [
      'Un service d’assistance indépendant',
      'Un interlocuteur unique pour vos démarches numériques',
      'Une équipe qui explique, prépare et vérifie avec vous',
    ],
    isNotTitle: 'Ce que nous ne sommes pas',
    isNot: [
      'Une administration ou un organisme officiel',
      'Une ambassade, un consulat ou un centre de visa',
      'Une université, un employeur ou un assureur',
    ],
    ctaTitle: 'Parlons de votre besoin',
    ctaText: 'Une démarche à préparer, un document à mettre en forme, un projet digital ? Nous vous répondons avec un plan clair.',
  },

  how: {
    seo: {
      title: 'Comment ça marche — demande de service en ligne',
      description:
        'Choisissez un service, envoyez votre demande en ligne ou par WhatsApp, recevez la confirmation et le tarif, puis votre livrable : le parcours DigiOne.',
    },
    eyebrow: 'Comment ça marche',
    title: 'Un parcours simple, du premier clic à la livraison',
    text: 'Que vous passiez par le site ou par WhatsApp, chaque demande suit le même parcours transparent.',
    youLabel: 'Vous',
    weLabel: 'DigiOne',
    steps: [
      {
        title: 'Choisissez votre service',
        you: 'Vous parcourez le catalogue par domaine ou utilisez la recherche.',
        we: 'Votre besoin n’y figure pas ? Nous étudions aussi les demandes sur mesure.',
      },
      {
        title: 'Envoyez votre demande',
        you: 'Vous remplissez le formulaire en ligne ou vous nous écrivez sur WhatsApp.',
        we: 'Nous recevons votre demande avec les informations utiles pour l’étudier.',
      },
      {
        title: 'Recevez confirmation et informations',
        you: 'Vous recevez nos questions éventuelles, la liste des éléments à fournir et le tarif.',
        we: 'Nous vérifions la faisabilité et confirmons les détails, la disponibilité et le tarif.',
      },
      {
        title: 'Lancement du service',
        you: 'Vous donnez votre accord et transmettez les éléments nécessaires.',
        we: 'Nous réalisons le travail et vous sollicitons si une précision est nécessaire.',
      },
      {
        title: 'Recevez votre livrable',
        you: 'Vous recevez l’assistance, les documents préparés ou le service demandé.',
        we: 'Nous restons disponibles pour les ajustements prévus dans le devis.',
      },
    ],
    pricingTitle: 'Tarifs et délais : au cas par cas',
    pricingText: [
      'Chaque situation est différente : le tarif et le délai dépendent du service choisi, de la complexité de la demande et des éléments disponibles.',
      'Vous les connaissez toujours avant le début du travail. Les délais des organismes officiels, des plateformes ou des tiers ne dépendent pas de DigiOne.',
    ],
    channelsTitle: 'Deux façons de faire votre demande',
    formChannel: {
      title: 'Formulaire en ligne',
      text: 'Idéal pour une demande détaillée : vos informations sont structurées et rien n’est oublié.',
      cta: 'Remplir le formulaire',
    },
    whatsappChannel: {
      title: 'WhatsApp',
      text: 'Idéal pour une question rapide ou pour échanger directement avec nous.',
      cta: 'Écrire sur WhatsApp',
    },
    prepareTitle: 'Pour une demande efficace',
    prepare: [
      'Décrivez votre besoin avec précision : contexte, objectif, échéance éventuelle.',
      'Préparez les documents utiles, et uniquement ceux qui sont nécessaires.',
      'Vérifiez l’exactitude des informations que vous transmettez.',
      'Ne communiquez jamais vos mots de passe ni vos codes de vérification.',
    ],
  },

  request: {
    seo: {
      title: 'Demander un service en ligne',
      description:
        'Envoyez votre demande à DigiOne en quelques minutes : nous l’étudions puis vous contactons pour confirmer les détails, les pièces utiles et le tarif.',
    },
    eyebrow: 'Demande de service',
    title: 'Demander un service',
    text: 'Quelques informations suffisent : nous étudions votre demande puis vous contactons pour confirmer les détails, les éléments nécessaires et le tarif.',
    sections: {
      contact: 'Vos coordonnées',
      request: 'Votre demande',
      finalize: 'Pièce jointe et accord',
    },
    fields: {
      fullName: { label: 'Nom complet', placeholder: 'Prénom et nom' },
      phone: { label: 'Numéro de téléphone', placeholder: 'Ex. : 0550 12 34 56', hint: 'Numéro algérien ou international.' },
      email: { label: 'Adresse e-mail', placeholder: 'vous@exemple.com' },
      wilaya: { label: 'Wilaya', placeholder: 'Sélectionnez votre wilaya', abroad: 'Hors d’Algérie' },
      category: { label: 'Domaine', placeholder: 'Sélectionnez un domaine', other: 'Autre / je ne sais pas' },
      service: {
        label: 'Service',
        placeholder: 'Sélectionnez un service',
        pickCategoryFirst: 'Choisissez d’abord un domaine',
        other: 'Autre / service non listé',
      },
      description: {
        label: 'Description de votre demande',
        placeholder: 'Décrivez votre besoin : contexte, objectif, échéance éventuelle…',
        hint: 'Ne communiquez jamais de mots de passe ni de codes.',
      },
      contactMethod: {
        label: 'Comment préférez-vous être contacté ?',
        whatsapp: 'WhatsApp',
        phone: 'Appel téléphonique',
        email: 'E-mail',
      },
      attachment: {
        label: 'Pièce jointe',
        hint: 'PDF, image ou Word, 10 Mo maximum. N’envoyez que les documents nécessaires.',
        choose: 'Choisir un fichier',
        drop: 'ou glissez-le ici',
        remove: 'Retirer le fichier',
        unavailable: 'Vous pourrez nous transmettre vos documents par WhatsApp une fois votre demande confirmée.',
      },
      consent: {
        before: 'J’accepte que DigiOne utilise ces informations pour traiter ma demande, conformément à la ',
        link: 'politique de confidentialité',
        after: '.',
      },
    },
    errors: {
      fullName: 'Indiquez votre nom complet.',
      phone: 'Indiquez un numéro de téléphone valide.',
      email: 'Indiquez une adresse e-mail valide.',
      emailRequired: 'Indiquez une adresse e-mail pour être contacté par e-mail.',
      wilaya: 'Sélectionnez votre wilaya.',
      category: 'Sélectionnez un domaine.',
      service: 'Sélectionnez un service.',
      description: 'Décrivez votre demande en quelques mots (10 caractères minimum).',
      consent: 'Votre accord est nécessaire pour envoyer la demande.',
      fileSize: 'Le fichier dépasse 10 Mo.',
      fileType: 'Format non accepté. Formats acceptés : PDF, JPG, PNG, WEBP, DOC, DOCX.',
      summary: { one: 'Veuillez corriger {n} champ.', other: 'Veuillez corriger {n} champs.' } as Plural,
      submit: 'L’envoi a échoué. Vérifiez votre connexion et réessayez, ou envoyez votre demande par WhatsApp.',
      rateLimit: 'Plusieurs demandes ont déjà été envoyées récemment. Réessayez un peu plus tard, ou écrivez-nous sur WhatsApp.',
    },
    submit: 'Envoyer ma demande',
    submitting: 'Envoi en cours…',
    submitWhatsApp: 'Préparer ma demande sur WhatsApp',
    whatsappModeNote: 'Votre demande sera préparée dans WhatsApp : il vous suffira d’appuyer sur le bouton d’envoi pour nous la transmettre.',
    noChannelNote: 'L’envoi en ligne n’est pas encore activé. Copiez votre demande pour la conserver ; nos canaux de contact seront bientôt disponibles.',
    copyRequest: 'Copier ma demande',
    success: {
      title: 'Demande envoyée',
      text: 'Merci {name}. Votre demande a bien été enregistrée : nous l’étudions et vous contactons par le moyen choisi pour confirmer les détails et le tarif.',
      reference: 'Référence de votre demande',
      referenceHint: 'Conservez cette référence pour le suivi de votre demande.',
      whatsappFollow: 'Suivre sur WhatsApp',
      another: 'Faire une autre demande',
      home: 'Retour à l’accueil',
    },
    whatsappReady: {
      title: 'Votre demande est prête dans WhatsApp',
      text: 'WhatsApp s’est ouvert avec votre demande pré-remplie. Appuyez sur le bouton d’envoi de WhatsApp pour nous la transmettre : elle ne nous parvient qu’à ce moment-là.',
      reopen: 'Rouvrir WhatsApp',
      edit: 'Modifier ma demande',
    },
    aside: {
      nextTitle: 'Et ensuite ?',
      next: [
        'Nous étudions votre demande.',
        'Nous vous contactons pour confirmer les détails, les éléments à fournir, la disponibilité et le tarif.',
        'Le travail commence uniquement après votre accord.',
      ],
      whatsappTitle: 'Vous préférez WhatsApp ?',
      whatsappText: 'Écrivez-nous directement en précisant le service souhaité.',
      safetyTitle: 'Votre sécurité',
      safetyText: 'DigiOne ne vous demandera jamais vos mots de passe, codes PIN, codes bancaires ou codes de vérification.',
    },
    message: {
      intro: 'Bonjour DigiOne, je souhaite une assistance pour : {service}.',
      introOther: 'Bonjour DigiOne, je souhaite une assistance pour un besoin qui ne figure pas sur le site.',
      details: 'Voici les détails de ma demande :',
      name: 'Nom',
      phone: 'Téléphone',
      email: 'E-mail',
      wilaya: 'Wilaya',
      category: 'Domaine',
      service: 'Service',
      contact: 'Contact préféré',
      reference: 'Référence',
    },
  },

  faq: {
    seo: {
      title: 'Questions fréquentes (FAQ)',
      description:
        'Tarifs, délais, paiement, confidentialité, WhatsApp, garanties : toutes les réponses à vos questions sur les services en ligne de DigiOne.',
    },
    eyebrow: 'FAQ',
    title: 'Questions fréquentes',
    text: 'Tout ce qu’il faut savoir avant de faire appel à DigiOne.',
    searchLabel: 'Rechercher une question',
    searchPlaceholder: 'Rechercher : tarif, délai, visa, WhatsApp…',
    all: 'Toutes',
    groups: {
      general: 'Général',
      requests: 'Demandes',
      pricing: 'Tarifs et délais',
      privacy: 'Confidentialité',
      guarantees: 'Garanties et limites',
    } satisfies Record<FaqGroup, string>,
    empty: 'Aucune question ne correspond à votre recherche.',
    stillTitle: 'Vous ne trouvez pas votre réponse ?',
    stillText: 'Posez-nous votre question directement : nous vous répondrons dès que possible.',
    stillCta: 'Nous contacter',
    items: [
      {
        id: 'services',
        group: 'general',
        q: 'Quels services propose DigiOne ?',
        a: 'DigiOne vous accompagne dans six domaines : démarches administratives, visa et voyage, services étudiants et académiques, carrière et emploi, design graphique et identité visuelle, et solutions digitales pour les particuliers et les entreprises. Le catalogue présente le détail de chaque service.',
      },
      {
        id: 'request',
        group: 'requests',
        q: 'Comment faire une demande de service ?',
        a: 'Choisissez un service dans le catalogue puis remplissez le formulaire de demande, ou écrivez-nous directement sur WhatsApp. Nous étudions votre demande et vous recontactons pour confirmer les détails, les éléments nécessaires et le tarif.',
      },
      {
        id: 'office',
        group: 'general',
        q: 'Dois-je me déplacer dans vos locaux ?',
        a: 'Non. DigiOne fonctionne en ligne : nos services se traitent à distance, par WhatsApp, par téléphone ou par e-mail. Si une démarche exige votre présence physique (auprès d’une administration ou d’un centre de visa, par exemple), nous vous l’indiquons à l’avance.',
      },
      {
        id: 'contact',
        group: 'general',
        q: 'Comment contacter DigiOne ?',
        a: 'Par WhatsApp, avec le formulaire de demande ou avec le formulaire de contact du site. Tous nos canaux de contact sont réunis sur la page Contact.',
      },
      {
        id: 'prices',
        group: 'pricing',
        q: 'Comment sont fixés les tarifs ?',
        a: 'Le tarif dépend du service, de votre situation et de la complexité de la demande. Il vous est communiqué clairement avant le début du travail, et rien ne commence sans votre accord.',
      },
      {
        id: 'timing',
        group: 'pricing',
        q: 'Combien de temps faut-il ?',
        a: 'Cela dépend du service et de sa complexité. Nous vous donnons une estimation lors de la confirmation de votre demande. Les délais des organismes officiels et des tiers ne dépendent pas de nous.',
      },
      {
        id: 'payment',
        group: 'pricing',
        q: 'Comment puis-je payer ?',
        a: 'Les moyens et les conditions de paiement vous sont précisés avec le tarif, avant le début du travail. Nous ne vous demanderons jamais vos codes bancaires.',
      },
      {
        id: 'whatsapp',
        group: 'requests',
        q: 'Puis-je demander un service par WhatsApp ?',
        a: 'Oui. Écrivez-nous sur WhatsApp en précisant le service souhaité et votre besoin. Chaque page de service propose aussi un bouton WhatsApp qui pré-remplit votre message.',
      },
      {
        id: 'confidential',
        group: 'privacy',
        q: 'Mes documents restent-ils confidentiels ?',
        a: 'Oui. Vos informations et documents servent uniquement à traiter votre demande et ne sont jamais revendus. Envoyez seulement les documents nécessaires et ne communiquez jamais vos mots de passe. Notre politique de confidentialité détaille nos engagements.',
      },
      {
        id: 'visa',
        group: 'guarantees',
        q: 'DigiOne garantit-il l’obtention du visa ?',
        a: 'Non. DigiOne est un service d’assistance : nous vous aidons à préparer un dossier complet et cohérent, mais la décision appartient exclusivement aux autorités consulaires. Méfiez-vous de toute personne qui promet un visa garanti.',
      },
      {
        id: 'custom',
        group: 'requests',
        q: 'Puis-je demander un service qui ne figure pas sur le site ?',
        a: 'Oui. Décrivez votre besoin dans le formulaire en choisissant « Autre ». Si nous pouvons vous aider, nous vous le confirmons avec un tarif ; sinon, nous vous le disons honnêtement.',
      },
      {
        id: 'follow-up',
        group: 'requests',
        q: 'Comment suivre ma demande ?',
        a: 'Nous vous contactons par le moyen que vous avez choisi. Vous pouvez aussi nous écrire sur WhatsApp en indiquant la référence de votre demande, si vous l’avez envoyée depuis le site.',
      },
      {
        id: 'not-completed',
        group: 'guarantees',
        q: 'Que se passe-t-il si ma demande ne peut pas aboutir ?',
        a: 'Nous vous prévenons dès que possible, nous vous expliquons pourquoi et nous vous proposons des alternatives lorsque c’est possible. Les conditions applicables, notamment en cas d’annulation, sont précisées avant le début du travail.',
      },
    ] as FaqEntry[],
    /** Questions shown in the homepage preview. */
    homeIds: ['services', 'request', 'office', 'prices', 'visa'],
  },

  contact: {
    seo: {
      title: 'Contact — WhatsApp et formulaire',
      description:
        'Contactez DigiOne par WhatsApp ou via le formulaire en ligne pour vos démarches administratives, études, visa, CV, design graphique et projets web.',
    },
    eyebrow: 'Contact',
    title: 'Parlons de votre besoin',
    text: 'Une question, un besoin particulier ? Choisissez le canal qui vous convient : nous vous répondrons dès que possible.',
    channelsTitle: 'Nos canaux',
    whatsapp: { title: 'WhatsApp', text: 'Le moyen le plus direct pour échanger avec nous.', cta: 'Ouvrir WhatsApp' },
    phone: { title: 'Téléphone', cta: 'Appeler' },
    email: { title: 'E-mail', cta: 'Écrire un e-mail' },
    social: { title: 'Réseaux sociaux', instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok', linkedin: 'LinkedIn' },
    area: { title: 'Zone de service', fallback: 'Services en ligne, partout en Algérie' },
    hours: { title: 'Disponibilité' },
    form: {
      title: 'Envoyer un message',
      text: 'Pour une demande de service détaillée, utilisez plutôt le formulaire de demande.',
      requestLink: 'Formulaire de demande',
      name: 'Nom complet',
      phone: 'Numéro de téléphone',
      email: 'Adresse e-mail',
      subject: 'Sujet',
      subjectPlaceholder: 'Ex. : question sur un service',
      message: 'Message',
      messagePlaceholder: 'Votre message…',
      submit: 'Envoyer le message',
      submitWhatsApp: 'Préparer le message sur WhatsApp',
      successTitle: 'Message envoyé',
      successText: 'Merci {name}, votre message a bien été enregistré. Nous vous répondrons dès que possible.',
      another: 'Envoyer un autre message',
      errors: {
        subject: 'Indiquez le sujet de votre message.',
        message: 'Écrivez votre message (10 caractères minimum).',
      },
      whatsappIntro: 'Bonjour DigiOne, je vous contacte depuis votre site.',
    },
  },

  legal: {
    updated: 'Dernière mise à jour : {date}',
    toc: 'Sommaire',
    privacy: 'Politique de confidentialité',
    terms: 'Conditions générales',
  },

  footer: {
    description: 'Agence multiservice en ligne : démarches administratives, visa et voyage, études, carrière, design graphique et solutions digitales.',
    tagline: 'Un clic. Tous vos services.',
    servicesTitle: 'Services',
    agencyTitle: 'DigiOne',
    contactTitle: 'Contact',
    legalTitle: 'Informations légales',
    languagesTitle: 'Langue',
    independent: 'DigiOne est un service d’assistance indépendant, sans lien avec les administrations, ambassades ou universités.',
    rights: '© {year} DigiOne Agency. Tous droits réservés.',
  },

  notFound: {
    title: 'Page introuvable',
    text: 'La page que vous cherchez n’existe pas ou a été déplacée.',
    home: 'Retour à l’accueil',
    services: 'Voir les services',
  },
};

export type UiStrings = typeof ui;
export default ui;
