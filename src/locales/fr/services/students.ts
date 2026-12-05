import type { CategoryLocale } from '../../../data/types';

const content: CategoryLocale<'students'> = {
  category: {
    title: 'Services étudiants et académiques',
    shortTitle: 'Étudiants',
    tagline: 'Inscriptions, candidatures, bourses, mise en forme, soutenances : un accompagnement en ligne pour vos études.',
    intro: [
      "Inscription universitaire, études à l'étranger, bourse, mémoire à mettre en forme ou soutenance à préparer : DigiOne accompagne les étudiants en ligne pour simplifier leurs démarches et soigner leurs documents. Vous envoyez votre demande via le formulaire du site ou par WhatsApp ; nous l'étudions, puis nous vous contactons pour confirmer les détails, les pièces nécessaires, la disponibilité et le prix.",
      "Notre objectif : vous faire gagner du temps et vous aider à constituer des dossiers complets et soignés, dans le respect de l'intégrité académique. Le contenu de vos travaux reste le vôtre, vous gardez la main sur vos comptes en ligne, et les décisions d'admission ou de bourse appartiennent aux établissements.",
    ],
    highlights: [
      {
        title: 'Des démarches plus claires',
        text: 'Nous vous aidons à comprendre les étapes et les délais publiés par les établissements, et à préparer chaque pièce avec méthode.',
      },
      {
        title: 'Des documents soignés',
        text: 'CV académique, lettre de motivation, mémoire mis en forme ou diapositives de soutenance : des documents clairs, cohérents et bien présentés.',
      },
      {
        title: 'Vous gardez la main',
        text: 'Vous vous connectez vous-même à vos comptes et le contenu de vos travaux reste le vôtre. Nous ne demandons jamais vos mots de passe.',
      },
    ],
    notice: {
      title: 'Intégrité académique et limites',
      text: "DigiOne vous aide dans la mise en forme et la mise en page, la conception de présentations, la préparation de documents, les candidatures et les démarches administratives. Nous ne rédigeons aucun mémoire, aucune thèse, aucun rapport, aucun devoir, aucune réponse d'examen, ni aucun autre travail destiné à être remis comme le vôtre. Les décisions d'admission et d'attribution de bourses appartiennent aux établissements et aux organismes concernés : aucun résultat n'est garanti. DigiOne est un service d'assistance indépendant : nous ne sommes ni une université ni une administration, et nous n'avons aucun accès privilégié.",
    },
    faqs: [
      {
        q: 'Pouvez-vous rédiger mon mémoire ou ma thèse ?',
        a: "Non. Nous ne rédigeons aucun travail destiné à être remis en votre nom : mémoire, thèse, rapport, devoir ou examen. En revanche, nous pouvons mettre en forme votre document selon les consignes de votre établissement, le convertir en LaTeX ou en Word structuré, et concevoir les diapositives de votre soutenance à partir de votre contenu.",
      },
      {
        q: 'Garantissez-vous une admission ou une bourse ?',
        a: "Non. Nous vous aidons à préparer un dossier complet et soigné, mais la décision appartient uniquement à l'établissement ou à l'organisme de bourse.",
      },
      {
        q: 'Avez-vous besoin de mes mots de passe ?',
        a: 'Jamais. Vous vous connectez vous-même à vos comptes ; nous vous guidons et préparons les informations à saisir. Ne communiquez à personne vos mots de passe, codes PIN ou codes de vérification.',
      },
      {
        q: 'Comment se déroule une demande ?',
        a: "Vous envoyez votre demande via le formulaire du site ou par WhatsApp. Nous l'étudions, puis nous vous contactons pour confirmer les détails, les documents nécessaires, la disponibilité et le prix avant de commencer.",
      },
    ],
    seo: {
      title: 'Assistance étudiants en Algérie : inscriptions, bourses, CV',
      description: "Inscription universitaire, études à l'étranger, bourses, CV académique, mise en forme de mémoire, soutenance : DigiOne accompagne les étudiants en ligne.",
    },
  },

  services: {
    'student-university-application': {
      title: "Assistance à l'inscription universitaire",
      summary: 'Inscription ou préinscription universitaire en ligne : nous vous aidons à comprendre les étapes, à préparer vos documents et à saisir vos choix.',
      description: [
        "Les inscriptions et préinscriptions universitaires se font souvent sur des plateformes officielles en ligne, avec des étapes et des dates limites à respecter. DigiOne vous aide à comprendre la procédure publiée par l'établissement, à rassembler les informations et les documents demandés, puis à saisir vos choix avec vous, étape par étape.",
        'Vous gardez le contrôle de votre compte : vous vous connectez vous-même, et nous ne demandons jamais vos mots de passe ni vos codes de vérification. Vos choix de formation restent les vôtres ; notre rôle est de limiter les oublis et les erreurs de saisie, et de vous aider à avancer sereinement avant la date limite.',
      ],
      audience: [
        'Nouveaux bacheliers qui préparent leur préinscription',
        'Étudiants qui candidatent à un master ou à une nouvelle formation',
        "Étudiants peu à l'aise avec les plateformes en ligne",
        'Parents qui accompagnent leur enfant dans ses démarches',
      ],
      deliverables: [
        "Explication des étapes et des délais publiés par l'établissement",
        'Liste des informations et des documents à préparer, selon les consignes officielles',
        'Vérification de vos informations avant la saisie',
        'Mise au format demandé des documents à téléverser (scan, PDF, taille)',
        'Accompagnement pendant la saisie de vos choix, sur votre propre compte',
        'Récapitulatif des points à vérifier avant la validation finale',
      ],
      requirements: [
        "Vos informations personnelles et scolaires, telles qu'elles figurent sur vos documents officiels",
        "Les documents demandés par l'établissement (relevé de notes, attestation de réussite…), à confirmer selon la procédure",
        'Une adresse e-mail et un numéro de téléphone auxquels vous avez accès',
        'La liste des formations qui vous intéressent, par ordre de préférence',
        'Votre accès personnel à la plateforme : vous vous connectez vous-même',
      ],
      process: [
        {
          title: 'Votre demande',
          text: 'Vous décrivez votre situation et la formation visée via le formulaire du site ou par WhatsApp.',
        },
        {
          title: 'Étude et confirmation',
          text: 'Nous étudions votre demande, puis nous vous contactons pour confirmer les détails, les documents nécessaires, la disponibilité et le prix.',
        },
        {
          title: 'Préparation du dossier',
          text: 'Nous vérifions avec vous les informations à saisir et mettons vos documents au format demandé par la plateforme.',
        },
        {
          title: 'Saisie accompagnée',
          text: "Vous vous connectez à votre compte et nous vous guidons pendant la saisie de vos choix, jusqu'à la validation.",
        },
        {
          title: 'Prochaines étapes',
          text: "Nous vous indiquons la suite annoncée par l'établissement et répondons à vos questions sur la procédure.",
        },
      ],
      timing: "Le temps de traitement dépend du nombre de choix à saisir, des documents à préparer et de votre disponibilité ; une estimation vous est communiquée à la confirmation de la demande. Contactez-nous bien avant la date limite officielle : les délais de la plateforme et de l'établissement ne dépendent pas de DigiOne.",
      notice: "DigiOne est un service d'assistance indépendant : nous ne sommes pas une université et n'avons aucun accès privilégié aux plateformes officielles. L'admission et l'affectation relèvent uniquement des établissements, et aucun résultat ne peut être garanti.",
      faqs: [
        {
          q: 'Avez-vous besoin de mon mot de passe ?',
          a: 'Non. Vous vous connectez vous-même à votre compte et vous restez maître de vos identifiants. Nous vous guidons et préparons les informations, sans jamais demander de mot de passe ni de code de vérification.',
        },
        {
          q: 'Pouvez-vous choisir les formations à ma place ?',
          a: 'Non, vos choix restent les vôtres. Nous vous aidons à comprendre les règles publiées et à saisir correctement la liste que vous avez décidée.',
        },
        {
          q: 'La date limite approche : que faire ?',
          a: "Contactez-nous le plus tôt possible. Nous vous disons à la confirmation si nous pouvons vous accompagner à temps ; DigiOne ne peut pas prolonger les dates limites fixées par l'établissement.",
        },
      ],
      keywords: [
        'inscription universitaire',
        'préinscription universitaire',
        'pré-inscription',
        'inscription après le bac',
        'nouveau bachelier',
        'fiche de voeux',
        'choix de filière',
        'inscription master',
        'inscription université en ligne',
        'candidature université',
        'assistance étudiants',
      ],
    },

    'student-international-applications': {
      title: "Candidatures universitaires à l'étranger",
      summary: "Études à l'étranger : nous vous aidons à repérer des formations, à préparer vos candidatures et à respecter les dates limites de chaque université.",
      description: [
        "Candidater dans une université étrangère demande de l'organisation : chaque établissement et chaque pays a sa propre procédure, ses pièces demandées et son calendrier. DigiOne vous aide à rechercher des formations à partir des sources officielles des universités, à préparer vos dossiers et à suivre les étapes de chaque candidature.",
        "Nous partons de votre projet d'études et de votre parcours réel. Les informations publiées par chaque université font foi et sont revérifiées au moment de candidater. Nous vous aidons à présenter un dossier complet et soigné, mais la décision d'admission appartient uniquement à l'établissement.",
      ],
      audience: [
        "Bacheliers et étudiants qui souhaitent poursuivre leurs études à l'étranger",
        'Candidats à un master ou à un doctorat dans une université étrangère',
        'Étudiants qui postulent à plusieurs universités à la fois',
        "Familles qui accompagnent un projet d'études à l'étranger",
      ],
      deliverables: [
        'Recherche de formations sur les sites officiels des universités',
        'Tableau récapitulatif des formations, des pièces demandées et des dates limites',
        'Préparation et mise en forme des pièces du dossier',
        'Accompagnement pour remplir les formulaires en ligne, depuis votre propre compte',
        'Rappel des échéances et des étapes de chaque candidature',
      ],
      requirements: [
        "Votre projet d'études : domaine, niveau visé, pays ou villes envisagés",
        'Vos diplômes et relevés de notes',
        'Vos attestations de langue, si la formation en demande',
        'Votre CV et votre lettre de motivation, ou les éléments pour les préparer',
        "Une copie de votre passeport, uniquement si l'université la demande",
        "Toute autre pièce exigée par l'université, que nous confirmons avec vous",
      ],
      process: [
        {
          title: "Votre projet d'études",
          text: 'Vous nous présentez votre projet, votre parcours et vos contraintes via le formulaire du site ou par WhatsApp.',
        },
        {
          title: 'Étude et confirmation',
          text: 'Nous étudions votre demande, puis confirmons avec vous le nombre de candidatures, les pièces nécessaires, la disponibilité et le prix.',
        },
        {
          title: 'Recherche et sélection',
          text: 'Nous recherchons des formations sur les sources officielles et vous présentons un récapitulatif ; vous choisissez celles qui vous conviennent.',
        },
        {
          title: 'Préparation des dossiers',
          text: 'Nous préparons les pièces de chaque dossier et vous guidons pendant que vous soumettez vos candidatures depuis votre propre compte.',
        },
        {
          title: 'Suivi des échéances',
          text: 'Nous vous rappelons les dates et les étapes suivantes annoncées par chaque université.',
        },
      ],
      timing: "Le délai dépend du nombre d'universités visées, de la recherche nécessaire et de l'état de vos documents ; une estimation vous est donnée à la confirmation de la demande. Contactez-nous bien avant les dates limites publiées : les délais de traitement et de réponse des universités ne dépendent pas de DigiOne.",
      notice: 'Aucune admission ne peut être garantie : chaque université décide seule. DigiOne est un service indépendant, sans accès privilégié auprès des universités, et les informations officielles publiées par chaque établissement font foi.',
      faqs: [
        {
          q: 'Pouvez-vous garantir mon admission ?',
          a: "Non. Nous vous aidons à constituer un dossier complet et à respecter chaque procédure, mais seule l'université décide de l'admission.",
        },
        {
          q: 'Où trouvez-vous les informations sur les formations ?',
          a: 'Sur les sources officielles : sites des universités et pages officielles des procédures. Ces informations pouvant changer, nous les revérifions avant chaque candidature.',
        },
        {
          q: 'Pouvez-vous aussi préparer mon CV et ma lettre de motivation ?',
          a: 'Oui, grâce à nos services de CV académique et de lettre de motivation pour études, toujours à partir de votre parcours réel.',
        },
      ],
      keywords: [
        "études à l'étranger",
        "étudier à l'étranger",
        "etudes a l'etranger",
        'candidature université étrangère',
        'inscription université étrangère',
        "master à l'étranger",
        "doctorat à l'étranger",
        'dossier de candidature',
        'admission université',
        "études supérieures à l'étranger",
      ],
    },

    'student-scholarships': {
      title: "Candidature aux bourses d'études",
      summary: "Nous vous aidons à repérer les bourses d'études adaptées à votre profil, à vérifier les critères publiés et à préparer un dossier de candidature complet.",
      description: [
        "Chaque bourse d'études a ses conditions, ses pièces et son calendrier. DigiOne vous aide à identifier les bourses qui correspondent à votre profil à partir des sources officielles, à vérifier les critères d'éligibilité tels qu'ils sont publiés et à préparer un dossier clair et complet.",
        "Nous travaillons uniquement à partir de votre parcours réel et de documents authentiques. Les conditions publiées par l'organisme de bourse font foi, et la décision d'attribution lui appartient entièrement : nous vous aidons à présenter votre meilleur dossier, sans garantie de résultat.",
      ],
      audience: [
        'Étudiants qui cherchent un financement pour un master ou un doctorat',
        "Bacheliers et étudiants qui visent une bourse pour étudier à l'étranger",
        'Jeunes chercheurs qui préparent une candidature de mobilité',
        'Candidats qui veulent vérifier leur éligibilité avant de postuler',
      ],
      deliverables: [
        'Recherche de bourses adaptées à votre profil, sur les sources officielles',
        "Vérification de vos critères d'éligibilité selon les conditions publiées",
        'Liste des pièces demandées et des dates limites de chaque bourse',
        'Préparation et mise en forme du dossier de candidature',
        'Accompagnement pour remplir le formulaire en ligne, depuis votre propre compte',
        "Vérification finale de la cohérence du dossier avant l'envoi",
      ],
      requirements: [
        'Vos diplômes et relevés de notes',
        'Votre CV, ou les informations pour le préparer',
        "Votre projet d'études ou de recherche, expliqué avec vos propres mots",
        "Les justificatifs demandés par l'organisme de bourse, selon ses conditions",
        "Une copie de votre passeport, uniquement si la candidature l'exige",
        'Les coordonnées de vos référents si des recommandations sont demandées : les lettres sont rédigées par eux',
      ],
      process: [
        {
          title: 'Votre demande',
          text: "Vous décrivez votre profil et votre projet d'études via le formulaire du site ou par WhatsApp.",
        },
        {
          title: 'Étude et confirmation',
          text: 'Nous étudions votre demande, puis confirmons avec vous vos besoins, les pièces nécessaires, la disponibilité et le prix.',
        },
        {
          title: 'Recherche et éligibilité',
          text: 'Nous identifions les bourses pertinentes et vérifions avec vous les critères publiés pour chacune.',
        },
        {
          title: 'Préparation du dossier',
          text: "Nous préparons les pièces et vérifions avec vous la cohérence de l'ensemble avant l'envoi.",
        },
        {
          title: 'Envoi et suivi',
          text: "Vous soumettez la candidature depuis votre propre compte avec notre accompagnement, puis nous vous indiquons les étapes annoncées par l'organisme.",
        },
      ],
      timing: "Le délai dépend du nombre de bourses visées, de la recherche à mener et des pièces à préparer ; une estimation vous est donnée à la confirmation de la demande. Contactez-nous bien avant la date limite publiée : le calendrier de sélection relève uniquement de l'organisme de bourse.",
      notice: "L'attribution d'une bourse est décidée uniquement par l'organisme qui la propose : DigiOne ne peut garantir aucun résultat. Toutes les informations et pièces fournies doivent être exactes et authentiques.",
      faqs: [
        {
          q: 'Pouvez-vous me garantir une bourse ?',
          a: "Non. Nous vous aidons à trouver des bourses adaptées et à préparer un dossier soigné, mais la décision appartient uniquement à l'organisme de bourse.",
        },
        {
          q: 'Comment savoir si je suis éligible ?',
          a: "Nous comparons votre profil aux critères publiés par l'organisme. En cas de doute, sa réponse officielle fait foi.",
        },
        {
          q: 'Pouvez-vous rédiger mes lettres de recommandation ?',
          a: 'Non. Les lettres de recommandation doivent être rédigées et signées par vos référents. Nous pouvons en revanche vous aider à organiser vos demandes et à suivre les pièces attendues.',
        },
      ],
      keywords: [
        "bourse d'études",
        'bourse',
        'bourse master',
        'bourse doctorat',
        "bourse à l'étranger",
        'candidature bourse',
        'dossier de bourse',
        'financement des études',
        'bourse étudiant',
        "bourse d'étude algérie",
      ],
    },

    'student-documents': {
      title: 'Préparation de documents étudiants',
      summary: 'Relevés de notes, attestations, diplômes : nous organisons, numérisons et mettons au bon format vos documents étudiants pour vos candidatures.',
      description: [
        'Un dossier de candidature exige souvent des documents lisibles, nommés clairement et au format demandé. DigiOne organise, numérise, convertit et met en forme vos relevés de notes, attestations, certificats et justificatifs, pour que votre dossier soit prêt à être déposé ou envoyé.',
        "Nous travaillons uniquement sur des documents authentiques et n'en modifions jamais le contenu. Lorsqu'une traduction officielle ou une légalisation est exigée, nous vous le signalons : DigiOne n'est pas traducteur assermenté et ne certifie aucun document. Ces démarches se font auprès des professionnels et des autorités compétents.",
      ],
      audience: [
        "Étudiants qui préparent une candidature en Algérie ou à l'étranger",
        "Candidats à une bourse ou à une demande d'équivalence",
        'Étudiants qui doivent déposer leurs documents en ligne',
        'Diplômés qui veulent un dossier académique clair et bien organisé',
      ],
      deliverables: [
        'Numérisation lisible de vos documents papier',
        'Conversion en PDF et réduction de la taille des fichiers si nécessaire',
        'Regroupement des pièces en un seul fichier ou en fichiers séparés, selon les consignes',
        "Nommage clair des fichiers et classement dans l'ordre demandé",
        'Liste de vérification des pièces présentes et manquantes',
        'Signalement des pièces pour lesquelles une traduction officielle ou une légalisation est demandée',
      ],
      requirements: [
        'Des scans ou des photos lisibles de vos documents, ou les fichiers dont vous disposez',
        "Les consignes de l'établissement destinataire : formats, taille maximale, ordre des pièces",
        "La liste des pièces demandées pour votre dossier, si vous l'avez",
        'Uniquement les documents utiles au dossier concerné, sans autre pièce sensible',
      ],
      process: [
        {
          title: 'Votre demande',
          text: 'Vous indiquez le dossier à préparer et les consignes reçues, via le formulaire du site ou par WhatsApp.',
        },
        {
          title: 'Étude et confirmation',
          text: 'Nous vérifions avec vous les pièces concernées, le format attendu, la disponibilité et le prix.',
        },
        {
          title: 'Traitement des documents',
          text: 'Nous numérisons, convertissons, organisons et nommons vos fichiers selon les consignes, sans modifier leur contenu.',
        },
        {
          title: 'Livraison des fichiers',
          text: 'Vous recevez des fichiers prêts à déposer, avec la liste des pièces et les éventuelles démarches de traduction ou de légalisation à prévoir.',
        },
        {
          title: 'Ajustements éventuels',
          text: "Si l'établissement demande un autre format, nous adaptons les fichiers selon les modalités convenues.",
        },
      ],
      timing: 'Le délai dépend du nombre de documents, de leur état et des consignes à respecter ; il vous est précisé à la confirmation de la demande. Anticipez la date limite de votre dossier, surtout si une traduction officielle ou une légalisation est nécessaire : ces démarches ne dépendent pas de DigiOne.',
      notice: "DigiOne n'est pas traducteur assermenté et ne certifie, ne légalise ni n'authentifie aucun document. Nous ne modifions jamais le contenu d'un document officiel : tous les documents transmis doivent être authentiques.",
      faqs: [
        {
          q: 'Pouvez-vous traduire officiellement mes documents ?',
          a: "Non, DigiOne n'est pas traducteur assermenté. Si une traduction officielle est demandée, nous vous le signalons pour que vous la fassiez réaliser par un traducteur assermenté de votre choix.",
        },
        {
          q: 'Allez-vous modifier mes documents ?',
          a: "Non. Nous améliorons la lisibilité, le format et l'organisation des fichiers, jamais le contenu d'un document officiel.",
        },
        {
          q: "Mon fichier dépasse la taille autorisée : pouvez-vous m'aider ?",
          a: 'Oui. Nous compressons et convertissons vos fichiers pour respecter la taille et le format demandés, tout en gardant un document lisible.',
        },
      ],
      keywords: [
        'documents étudiants',
        'relevé de notes',
        'attestation de scolarité',
        'certificat de scolarité',
        'numérisation documents',
        'scanner documents',
        'conversion pdf',
        'compresser pdf',
        'dossier de candidature',
        'pièces justificatives',
      ],
    },

    'student-academic-cv': {
      title: 'CV académique',
      summary: 'Un CV académique clair et structuré (formation, recherche, publications, compétences), construit à partir de votre parcours réel pour vos candidatures.',
      description: [
        'Pour un master, un doctorat, une bourse ou un poste de recherche, le CV académique met en avant votre formation, vos expériences de recherche, vos publications, vos communications et vos compétences. DigiOne organise ces informations dans un format clair, lisible et adapté aux candidatures académiques.',
        "Nous travaillons uniquement à partir de votre parcours réel : nous n'ajoutons aucun diplôme, aucune expérience ni aucune publication que vous n'avez pas. Notre rôle est de bien présenter ce que vous avez accompli, et vous validez chaque information avant la version finale.",
      ],
      audience: [
        'Étudiants qui candidatent à un master ou à un doctorat',
        'Doctorants et jeunes chercheurs',
        'Candidats à une bourse ou à une mobilité',
        'Étudiants qui doivent adapter un CV classique au format académique',
      ],
      deliverables: [
        'Structure académique : formation, recherche, publications, communications, compétences',
        'Mise en forme sobre et lisible',
        'Présentation homogène de vos publications et communications',
        'Adaptation aux consignes de la candidature visée',
        'Fichier PDF prêt à envoyer et version modifiable',
        'Ajustements après votre relecture',
      ],
      requirements: [
        'Votre CV actuel, si vous en avez un',
        'Votre parcours : diplômes, établissements, années et mentions éventuelles',
        'Vos expériences de recherche, stages, projets et mémoires',
        'La liste de vos publications et communications, avec leurs références exactes',
        'Vos compétences : langues, logiciels, méthodes',
        "Les consignes de la candidature visée, s'il y en a (format, longueur, langue)",
      ],
      process: [
        {
          title: 'Votre demande',
          text: 'Vous nous indiquez la candidature visée et nous envoyez votre CV actuel ou vos informations.',
        },
        {
          title: 'Étude et confirmation',
          text: 'Nous étudions votre demande, puis confirmons avec vous les informations à fournir, le format attendu, la disponibilité et le prix.',
        },
        {
          title: 'Structuration du CV',
          text: 'Nous organisons votre parcours en rubriques académiques et le présentons de manière claire.',
        },
        {
          title: 'Relecture et validation',
          text: 'Vous vérifiez chaque information et nous apportons les ajustements convenus.',
        },
        {
          title: 'Livraison du CV',
          text: 'Vous recevez votre CV académique final, prêt à être joint à vos candidatures.',
        },
      ],
      timing: 'Le délai dépend de la richesse de votre parcours, du nombre de publications à présenter et de la disponibilité de vos informations ; il vous est précisé à la confirmation de la demande. Contactez-nous suffisamment tôt avant la date limite de votre candidature.',
      notice: "Le CV reflète uniquement votre parcours réel. DigiOne n'invente ni diplôme, ni expérience, ni publication, et vous restez responsable de l'exactitude des informations fournies.",
      faqs: [
        {
          q: 'Quelle différence avec un CV classique ?',
          a: "Le CV académique met en avant la formation, la recherche, les publications et les communications, alors qu'un CV classique se concentre surtout sur l'expérience professionnelle. Pour une recherche d'emploi, notre service de création de CV est plus adapté.",
        },
        {
          q: "Je n'ai pas encore de publications : est-ce un problème ?",
          a: "Non. Nous mettons en valeur ce que vous avez réellement réalisé : mémoire, projets, stages, compétences ou engagements. Aucune publication n'est inventée.",
        },
        {
          q: 'Mon CV doit-il tenir sur une page ?',
          a: "Cela dépend de la candidature. Nous suivons d'abord les consignes de l'établissement ou de l'organisme ; à défaut, nous adaptons la longueur à votre parcours.",
        },
      ],
      keywords: [
        'cv académique',
        'cv master',
        'cv doctorat',
        'cv de recherche',
        'cv bourse',
        'cv étudiant',
        'cv chercheur',
        'cv universitaire',
        'curriculum vitae',
        "cv études à l'étranger",
      ],
    },

    'student-motivation-letter': {
      title: 'Lettre de motivation pour études',
      summary: 'Une lettre de motivation claire et structurée pour un master, un doctorat ou un échange, construite à partir de votre projet réel et de vos idées.',
      description: [
        "Une lettre de motivation pour des études doit expliquer votre projet, votre parcours et les raisons de votre choix. DigiOne vous aide à structurer vos idées, à clarifier votre argumentation et à soigner l'expression, pour une candidature à une formation universitaire, un master, un doctorat ou un programme d'échange.",
        "La lettre part toujours de votre projet réel et de vos propres idées : nous échangeons avec vous pour bien les comprendre, puis nous les organisons et les formulons avec soin, en respectant votre voix. Nous n'inventons aucune expérience, et vous validez la version finale avant de l'envoyer.",
      ],
      audience: [
        'Candidats à une licence, un master ou un doctorat',
        "Étudiants qui postulent à un programme d'échange ou de mobilité",
        'Candidats à une bourse qui exige une lettre de motivation',
        'Étudiants qui ont des idées mais du mal à les structurer',
      ],
      deliverables: [
        'Échange pour comprendre votre projet, votre parcours et vos motivations',
        'Plan clair et argumentation structurée',
        'Formulation soignée, fidèle à vos idées et à votre voix',
        'Adaptation à la formation visée et à ses consignes',
        'Respect de la longueur et du format demandés',
        'Ajustements après votre relecture',
      ],
      requirements: [
        'La formation visée et les consignes de la candidature (longueur, langue, questions posées)',
        'Votre CV ou un résumé de votre parcours',
        'Vos idées et motivations, même en vrac : pourquoi cette formation, quel projet, quels objectifs',
        'Votre brouillon, si vous en avez déjà un',
        'Les éléments concrets à mettre en avant : projets, stages, mémoire, engagements',
      ],
      process: [
        {
          title: 'Votre demande',
          text: 'Vous nous indiquez la formation visée et partagez vos idées, votre CV ou votre brouillon.',
        },
        {
          title: 'Étude et confirmation',
          text: 'Nous étudions votre demande, puis confirmons avec vous les consignes, les informations nécessaires, la disponibilité et le prix.',
        },
        {
          title: 'Échange sur votre projet',
          text: 'Nous approfondissons avec vous vos motivations pour que la lettre reflète vraiment votre projet.',
        },
        {
          title: 'Structuration et formulation',
          text: 'Nous organisons vos idées en une lettre claire et soignée, fidèle à votre voix.',
        },
        {
          title: 'Relecture et finalisation',
          text: 'Vous relisez la lettre, demandez les ajustements convenus et validez la version finale.',
        },
      ],
      timing: 'Le délai dépend du nombre de lettres, des consignes de chaque formation et de notre échange sur votre projet ; il vous est précisé à la confirmation de la demande. Contactez-nous suffisamment tôt avant la date limite de candidature.',
      notice: "La lettre est construite à partir de votre projet réel et de vos idées, sans expérience inventée. Si l'établissement exige une lettre rédigée sans aide extérieure, il vous appartient de respecter cette règle.",
      faqs: [
        {
          q: 'Allez-vous écrire une lettre générique ?',
          a: 'Non. Chaque lettre part de votre projet, de vos idées et des attentes de la formation visée.',
        },
        {
          q: "Je ne sais pas quoi mettre en avant : pouvez-vous m'aider ?",
          a: 'Oui. Nous vous posons des questions pour faire ressortir vos motivations et les éléments clés de votre parcours. Les idées restent les vôtres ; nous vous aidons à les clarifier et à les exprimer.',
        },
        {
          q: 'Pouvez-vous adapter ma lettre à plusieurs formations ?',
          a: 'Oui. Chaque version est adaptée aux attentes et aux consignes de la formation concernée ; le nombre de versions est précisé à la confirmation de la demande.',
        },
      ],
      keywords: [
        'lettre de motivation',
        'lettre de motivation master',
        'lettre de motivation doctorat',
        'lettre de motivation études',
        'lettre de motivation université',
        'lettre de motivation bourse',
        "lettre de motivation études à l'étranger",
        'lettre de motivation étudiant',
        "projet d'études",
      ],
    },

    'student-academic-formatting': {
      title: 'Mise en forme de mémoire',
      summary: 'Mémoire, thèse ou rapport mis en forme selon les consignes de votre établissement : sommaire, titres, numérotation, légendes et bibliographie.',
      description: [
        'Un mémoire, une thèse ou un rapport bien présenté se lit plus facilement et respecte les exigences de votre établissement. DigiOne met en forme votre document selon le guide ou les consignes fournis : sommaire automatique, hiérarchie des titres, numérotation des pages et des chapitres, légendes des figures et des tableaux, citations et bibliographie.',
        "Il s'agit uniquement de mise en forme : nous ne rédigeons pas le contenu et ne modifions ni vos idées, ni vos résultats, ni votre argumentation. Vous nous transmettez votre texte final ou presque final, et vous restez l'auteur de votre travail du début à la fin.",
      ],
      audience: [
        'Étudiants en licence ou en master qui finalisent leur mémoire ou leur PFE',
        'Doctorants qui préparent le dépôt de leur thèse',
        'Étudiants qui doivent rendre un rapport de stage',
        'Étudiants qui manquent de temps pour la mise en page',
      ],
      deliverables: [
        'Application des consignes de mise en forme de votre établissement',
        'Sommaire automatique et, si besoin, listes des figures et des tableaux',
        'Hiérarchie des titres et numérotation cohérente des chapitres et des pages',
        'Légendes et numérotation des figures, tableaux et équations',
        'Présentation uniforme des citations et de la bibliographie selon le style demandé',
        'Fichier final modifiable et version PDF',
      ],
      requirements: [
        'Votre document dans sa version finale ou presque finale',
        "Le guide ou les consignes de mise en forme de votre établissement, s'ils existent",
        'Le style de citation demandé par votre encadrant ou votre établissement',
        'Vos figures, tableaux et images dans la meilleure qualité disponible',
        'La page de garde ou le modèle imposé, le cas échéant',
      ],
      process: [
        {
          title: 'Votre demande',
          text: 'Vous nous transmettez votre document et les consignes de votre établissement via le formulaire du site ou par WhatsApp.',
        },
        {
          title: 'Étude et confirmation',
          text: "Nous examinons la longueur, l'état du document et les consignes, puis confirmons avec vous les détails, la disponibilité et le prix.",
        },
        {
          title: 'Mise en forme',
          text: "Nous appliquons les consignes à l'ensemble du document, sans toucher au contenu.",
        },
        {
          title: 'Livraison du document',
          text: 'Vous recevez le fichier mis en forme et modifiable, accompagné de sa version PDF.',
        },
        {
          title: 'Vos retours',
          text: 'Après votre relecture, nous effectuons les ajustements de mise en forme convenus.',
        },
      ],
      timing: "Le délai dépend du nombre de pages, de l'état du document, du nombre de figures et de références, et de la précision des consignes ; il vous est précisé à la confirmation de la demande. Envoyez-nous votre document assez tôt avant la date de dépôt fixée par votre établissement.",
      notice: 'Ce service porte uniquement sur la mise en forme. DigiOne ne rédige ni ne réécrit le contenu, ne produit aucune analyse ni aucun résultat, et ne corrige pas le fond de votre travail.',
      faqs: [
        {
          q: 'Pouvez-vous rédiger ou compléter une partie de mon mémoire ?',
          a: 'Non. Nous intervenons uniquement sur la présentation du document. Le contenu, les analyses et les résultats doivent rester votre propre travail.',
        },
        {
          q: "Mon établissement n'a pas de guide de mise en forme : que faire ?",
          a: 'Nous appliquons alors une présentation académique claire et cohérente, que vous pouvez faire valider par votre encadrant.',
        },
        {
          q: 'Travaillez-vous sur Word ou sur LaTeX ?',
          a: 'Nous travaillons dans le format de votre document. Pour une conversion vers LaTeX ou un modèle Word réutilisable, consultez aussi nos services dédiés.',
        },
      ],
      keywords: [
        'mise en forme mémoire',
        'mise en page mémoire',
        'mise en forme thèse',
        "mémoire de fin d'études",
        'mémoire master',
        'thèse de doctorat',
        'pfe',
        'rapport de stage',
        'sommaire automatique',
        'bibliographie',
        'normes de présentation mémoire',
      ],
    },

    'student-latex': {
      title: 'Mise en forme LaTeX',
      summary: 'Conversion et mise en forme de vos documents en LaTeX : modèle, équations, figures, tableaux, bibliographie BibTeX et PDF compilé proprement.',
      description: [
        "LaTeX est souvent demandé pour les mémoires, thèses et articles scientifiques riches en équations. DigiOne convertit votre document en LaTeX ou met en forme votre projet existant : modèle de l'établissement, équations, figures et tableaux, références croisées et bibliographie avec BibTeX ou BibLaTeX.",
        'Nous compilons un PDF propre et vous livrons les fichiers sources organisés, pour que vous puissiez continuer à modifier votre document. Le contenu reste strictement le vôtre : nous reprenons votre texte, vos formules et vos résultats sans en changer le fond.',
      ],
      audience: [
        'Étudiants en sciences, mathématiques, informatique ou ingénierie',
        'Doctorants qui rédigent leur thèse en LaTeX',
        'Étudiants qui doivent utiliser un modèle LaTeX imposé',
        'Chercheurs qui préparent un article selon un modèle LaTeX',
      ],
      deliverables: [
        'Conversion de votre document Word ou texte en LaTeX',
        'Intégration ou adaptation du modèle LaTeX demandé',
        'Mise en forme propre des équations, figures et tableaux',
        'Bibliographie gérée avec BibTeX ou BibLaTeX',
        'Sommaire, numérotation et références croisées automatiques',
        'PDF compilé et fichiers sources organisés',
      ],
      requirements: [
        'Votre document source : fichier Word, texte ou projet LaTeX existant',
        "Le modèle LaTeX ou les consignes de votre établissement, s'ils existent",
        'Vos figures en bonne qualité et les données de vos tableaux',
        'Vos références bibliographiques : fichier BibTeX ou liste complète',
        'Le style de bibliographie demandé',
      ],
      process: [
        {
          title: 'Votre demande',
          text: 'Vous nous envoyez votre document, le modèle éventuel et vos consignes via le formulaire du site ou par WhatsApp.',
        },
        {
          title: 'Étude et confirmation',
          text: "Nous évaluons le volume, le nombre d'équations et de figures, puis confirmons avec vous les détails, la disponibilité et le prix.",
        },
        {
          title: 'Conversion en LaTeX',
          text: 'Nous transposons votre contenu en LaTeX en appliquant le modèle et les consignes demandés.',
        },
        {
          title: 'Compilation et livraison',
          text: "Vous recevez le PDF compilé et l'ensemble des fichiers sources, prêts à être modifiés.",
        },
        {
          title: 'Vos retours',
          text: 'Après votre relecture, nous effectuons les ajustements de mise en forme convenus.',
        },
      ],
      timing: "Le délai dépend de la longueur du document, du nombre d'équations, de figures et de références, et du modèle à respecter ; il vous est précisé à la confirmation de la demande. Prévoyez une marge avant votre date de dépôt ou de soumission.",
      notice: "Ce service porte sur la conversion et la mise en forme. DigiOne ne rédige pas le contenu et ne vérifie pas l'exactitude scientifique de vos formules ni de vos résultats.",
      faqs: [
        {
          q: 'Je ne connais pas LaTeX : pourrai-je modifier le document ensuite ?',
          a: 'Oui. Vous recevez des fichiers sources organisés, et nous vous expliquons comment modifier le texte et recompiler le PDF.',
        },
        {
          q: 'Pouvez-vous utiliser le modèle de mon université ?',
          a: 'Oui, si vous nous le transmettez. À défaut, nous utilisons une structure académique standard, que vous pouvez faire valider par votre encadrant.',
        },
        {
          q: 'Gérez-vous la bibliographie ?',
          a: 'Oui, avec BibTeX ou BibLaTeX, selon le style demandé par votre établissement ou votre encadrant.',
        },
      ],
      keywords: [
        'latex',
        'mise en forme latex',
        'mémoire latex',
        'thèse latex',
        'bibtex',
        'biblatex',
        'conversion word latex',
        'équations latex',
        'modèle latex',
        'template latex',
        'article latex',
      ],
    },

    'student-word': {
      title: 'Mise en forme Word',
      summary: 'Mise en forme de vos documents Word : styles, sommaire automatique, légendes, numérotation des pages, en-têtes et modèles réutilisables.',
      description: [
        'Un document Word bien structuré se modifie sans casser la mise en page. DigiOne applique des styles cohérents, génère le sommaire et les listes des figures et des tableaux, ajoute les légendes et gère la numérotation des pages, les sauts de section, les en-têtes et les pieds de page.',
        'Sur demande, nous créons aussi un modèle réutilisable pour vos prochains documents. Le contenu reste le vôtre : nous travaillons sur la structure et la présentation, et vous livrons un fichier propre que vous pouvez continuer à modifier facilement.',
      ],
      audience: [
        'Étudiants qui finalisent un mémoire, un PFE ou un rapport de stage',
        'Doctorants qui rédigent leur thèse sous Word',
        "Étudiants qui ont besoin d'un modèle Word réutilisable",
        'Toute personne bloquée par le sommaire ou la numérotation automatique',
      ],
      deliverables: [
        'Styles de titres et de paragraphes cohérents',
        'Sommaire automatique, listes des figures et des tableaux',
        'Légendes et renvois automatiques',
        'Numérotation des pages, sauts de section et orientation des pages',
        'En-têtes et pieds de page adaptés à chaque partie',
        'Modèle Word réutilisable, si vous le souhaitez',
      ],
      requirements: [
        'Votre document Word, ou un fichier dans un format convertible',
        "Les consignes de mise en forme de votre établissement, s'il y en a",
        'La page de garde imposée ou ses éléments',
        'Vos figures et images en bonne qualité, si elles ne sont pas encore intégrées',
      ],
      process: [
        {
          title: 'Votre demande',
          text: 'Vous nous envoyez votre document et vos consignes via le formulaire du site ou par WhatsApp.',
        },
        {
          title: 'Étude et confirmation',
          text: 'Nous évaluons le document, puis confirmons avec vous les points à traiter, la disponibilité et le prix.',
        },
        {
          title: 'Mise en forme',
          text: 'Nous appliquons les styles, les automatismes et les réglages convenus, sans modifier votre contenu.',
        },
        {
          title: 'Livraison du document',
          text: 'Vous recevez le document Word mis en forme, avec une version PDF si besoin.',
        },
        {
          title: 'Vos retours',
          text: 'Après votre relecture, nous effectuons les ajustements de mise en forme convenus.',
        },
      ],
      timing: 'Le délai dépend de la longueur du document, de son état de départ et des éléments à automatiser ; il vous est précisé à la confirmation de la demande. Contactez-nous suffisamment tôt avant la date de dépôt fixée par votre établissement.',
      notice: 'Ce service porte uniquement sur la structure et la présentation du document : DigiOne ne rédige ni ne modifie son contenu.',
      faqs: [
        {
          q: 'Mon sommaire ne se met pas à jour : pouvez-vous le corriger ?',
          a: 'Oui. Nous appliquons des styles de titres cohérents pour que le sommaire automatique se mette à jour correctement, même après vos modifications.',
        },
        {
          q: 'Peut-on numéroter les pages différemment selon les parties ?',
          a: "Oui, grâce à des sauts de section bien placés. Nous les configurons pour que chaque partie ait la numérotation, l'orientation et les en-têtes souhaités.",
        },
        {
          q: 'Pourrai-je réutiliser cette mise en forme ?',
          a: 'Oui. Sur demande, nous créons un modèle Word avec vos styles, que vous pourrez utiliser pour vos prochains documents.',
        },
      ],
      keywords: [
        'mise en forme word',
        'word',
        'microsoft word',
        'sommaire automatique',
        'table des matières word',
        'numérotation des pages',
        'styles word',
        'modèle word',
        'mise en page mémoire word',
        'sauts de section',
        'légendes figures',
      ],
    },

    'student-powerpoint': {
      title: 'Présentations PowerPoint',
      summary: 'Des diapositives PowerPoint claires et professionnelles, conçues à partir de votre contenu pour vos exposés, projets et présentations.',
      description: [
        'Une bonne présentation aide votre public à suivre votre propos. DigiOne conçoit des diapositives PowerPoint claires et cohérentes à partir de votre contenu : structure visuelle, hiérarchie des informations, schémas, graphiques et mise en page soignée, pour vos exposés et vos projets.',
        "Vous fournissez le contenu, nous le mettons en valeur : nous ne rédigeons pas votre exposé et ne produisons pas le fond d'un travail noté. Vous recevez un fichier modifiable, que vous pouvez adapter et présenter avec vos propres mots.",
      ],
      audience: [
        'Étudiants qui préparent un exposé',
        'Étudiants qui présentent un projet individuel ou de groupe',
        'Étudiants qui veulent des diapositives plus lisibles et plus professionnelles',
        'Étudiants qui doivent respecter un modèle de présentation imposé',
      ],
      deliverables: [
        'Conception des diapositives à partir de votre contenu',
        'Structure visuelle claire et hiérarchie des informations',
        'Mise en forme cohérente : couleurs, polices, alignements',
        'Schémas, graphiques et tableaux simplifiés à partir de vos données',
        'Fichier PowerPoint modifiable et version PDF',
        'Ajustements après votre relecture',
      ],
      requirements: [
        'Votre contenu : texte, plan ou document de travail',
        'Vos images, données et graphiques éventuels',
        'Les consignes reçues : durée, nombre de diapositives, modèle imposé',
        "Le logo ou la charte de votre établissement, s'ils sont demandés",
      ],
      process: [
        {
          title: 'Votre demande',
          text: 'Vous nous envoyez votre contenu et vos consignes via le formulaire du site ou par WhatsApp.',
        },
        {
          title: 'Étude et confirmation',
          text: 'Nous évaluons le volume et le style souhaité, puis confirmons avec vous les détails, la disponibilité et le prix.',
        },
        {
          title: 'Conception des diapositives',
          text: 'Nous organisons votre contenu en diapositives claires, cohérentes et faciles à suivre.',
        },
        {
          title: 'Relecture et ajustements',
          text: 'Vous vérifiez la présentation et nous apportons les ajustements convenus.',
        },
        {
          title: 'Livraison du fichier',
          text: 'Vous recevez le fichier final modifiable, avec une version PDF si besoin.',
        },
      ],
      timing: 'Le délai dépend du nombre de diapositives, de la quantité de contenu à organiser et des éléments visuels à créer ; il vous est précisé à la confirmation de la demande. Contactez-nous suffisamment tôt avant la date de votre présentation.',
      notice: "Les diapositives sont conçues à partir de votre contenu : le fond de votre exposé reste votre travail. Il vous appartient de respecter les règles de votre établissement concernant l'aide extérieure.",
      faqs: [
        {
          q: "Pouvez-vous préparer un exposé à partir d'un simple sujet ?",
          a: "Non. Nous concevons les diapositives à partir du contenu que vous fournissez ; la recherche et le fond de l'exposé restent votre travail.",
        },
        {
          q: 'Pourrai-je modifier la présentation ?',
          a: "Oui. Vous recevez un fichier PowerPoint modifiable pour ajuster le texte ou l'ordre des diapositives.",
        },
        {
          q: 'Pouvez-vous utiliser un modèle imposé ?',
          a: 'Oui, si vous nous le transmettez. Nous respectons alors ses couleurs, ses polices et sa mise en page.',
        },
      ],
      keywords: [
        'powerpoint',
        'présentation powerpoint',
        'diapositives',
        'diaporama',
        'slides',
        'ppt',
        'exposé',
        'présentation exposé',
        'présentation projet',
        'design de présentation',
      ],
    },

    'student-research-presentation': {
      title: 'Présentation de soutenance et de recherche',
      summary: 'Soutenance de mémoire ou de thèse, conférence, poster : nous concevons vos supports à partir de vos travaux et vous conseillons sur leur clarté.',
      description: [
        "Lors d'une soutenance ou d'une conférence, vos diapositives doivent rendre vos travaux lisibles en peu de temps. DigiOne conçoit votre présentation de soutenance de mémoire ou de thèse, vos diapositives de conférence ou votre poster scientifique à partir de votre propre recherche : structure, mise en valeur des résultats, figures et lisibilité.",
        "Nous vous conseillons sur la clarté et l'enchaînement des diapositives, mais la recherche, les résultats et le discours restent les vôtres. Nous ne produisons aucun contenu scientifique : nous mettons en forme ce que vous avez réalisé, pour que vous puissiez le présenter dans de bonnes conditions.",
      ],
      audience: [
        'Étudiants en licence ou en master qui préparent leur soutenance',
        'Doctorants qui préparent leur soutenance de thèse',
        'Chercheurs qui présentent une communication en conférence',
        'Étudiants et chercheurs qui doivent réaliser un poster scientifique',
      ],
      deliverables: [
        'Diapositives de soutenance structurées à partir de votre mémoire ou de votre thèse',
        'Diapositives de conférence adaptées à la durée prévue',
        'Poster scientifique au format demandé',
        'Mise en valeur lisible de vos figures, tableaux et résultats',
        "Conseils sur la clarté, la structure et l'enchaînement des diapositives",
        'Fichiers modifiables et version PDF',
      ],
      requirements: [
        'Votre mémoire, votre thèse ou votre article, en version finale ou avancée',
        'Les consignes : durée de présentation, format du poster, modèle imposé',
        'Vos figures, tableaux et résultats en bonne qualité',
        'Le logo ou la charte de votre établissement ou de la conférence, si nécessaire',
        'Les points que vous souhaitez mettre en avant',
      ],
      process: [
        {
          title: 'Votre demande',
          text: 'Vous nous envoyez votre travail, le type de présentation et les consignes reçues.',
        },
        {
          title: 'Étude et confirmation',
          text: 'Nous évaluons le volume et le format, puis confirmons avec vous les détails, la disponibilité et le prix.',
        },
        {
          title: 'Structure et conception',
          text: 'Nous proposons un enchaînement clair et concevons les diapositives ou le poster à partir de votre contenu.',
        },
        {
          title: 'Relecture commune',
          text: "Vous vérifiez l'exactitude du contenu et nous ajustons la présentation selon vos retours.",
        },
        {
          title: 'Livraison des fichiers',
          text: 'Vous recevez les fichiers finaux, prêts à être présentés ou imprimés.',
        },
      ],
      timing: 'Le délai dépend du type de support, du volume de vos travaux et du nombre de figures à intégrer ; il vous est précisé à la confirmation de la demande. Contactez-nous suffisamment tôt avant la date de soutenance ou la date limite fixée par la conférence.',
      notice: 'La recherche, les résultats et le discours restent entièrement les vôtres. DigiOne conçoit les supports visuels et donne des conseils de présentation, sans produire de contenu scientifique.',
      faqs: [
        {
          q: 'Pouvez-vous préparer mon discours de soutenance ?',
          a: "Non. Le discours et l'argumentation restent les vôtres. Nous concevons les diapositives et vous conseillons sur leur clarté et leur enchaînement, pour appuyer votre présentation orale.",
        },
        {
          q: 'Combien de diapositives faut-il prévoir ?',
          a: 'Cela dépend de la durée accordée et des consignes de votre établissement ou de la conférence. Nous adaptons le nombre de diapositives à ces contraintes.',
        },
        {
          q: 'Réalisez-vous des posters scientifiques ?',
          a: "Oui. Nous concevons le poster au format demandé à partir de vos travaux, et vous livrons un fichier prêt à être imprimé chez l'imprimeur de votre choix.",
        },
      ],
      keywords: [
        'soutenance',
        'présentation soutenance',
        'soutenance mémoire',
        'soutenance thèse',
        'soutenance master',
        'diapositives soutenance',
        'powerpoint soutenance',
        'poster scientifique',
        'présentation conférence',
        'pfe',
      ],
    },

    'student-academic-admin': {
      title: 'Démarches administratives universitaires',
      summary: 'Attestations, transferts, équivalences, réinscriptions : nous vous guidons dans vos démarches universitaires et préparons les documents demandés.',
      description: [
        "Les démarches universitaires ne sont pas toujours simples à suivre : demande d'attestation ou de certificat, transfert, dossier d'équivalence, réinscription… DigiOne vous aide à identifier la procédure applicable, à préparer les documents et les formulaires demandés, et à suivre les étapes indiquées par l'établissement ou l'organisme compétent.",
        'Nous vous guidons et préparons le dossier, mais les décisions appartiennent aux établissements et aux administrations concernés. DigiOne est un service indépendant, sans accès privilégié : les informations officielles et les règles publiées par chaque institution font foi.',
      ],
      audience: [
        "Étudiants qui ont besoin d'une attestation ou d'un certificat de scolarité",
        "Étudiants qui envisagent un transfert ou un changement d'établissement",
        "Diplômés qui préparent un dossier d'équivalence",
        'Étudiants qui doivent se réinscrire ou régulariser leur situation',
      ],
      deliverables: [
        'Explication de la procédure applicable, selon les informations officielles',
        "Liste des documents à fournir, à confirmer auprès de l'établissement",
        'Préparation des formulaires et des demandes écrites',
        'Mise en forme et numérisation des pièces du dossier',
        'Accompagnement pour les démarches en ligne, depuis votre propre compte',
        'Récapitulatif des étapes suivantes',
      ],
      requirements: [
        'Votre situation : établissement, filière, niveau et démarche visée',
        'Les documents liés à la démarche (attestations, relevés, diplômes…), selon la procédure',
        "Une pièce d'identité, uniquement si la démarche l'exige",
        "Les courriers ou consignes reçus de l'administration, s'il y en a",
      ],
      process: [
        {
          title: 'Votre demande',
          text: 'Vous nous décrivez la démarche à effectuer via le formulaire du site ou par WhatsApp.',
        },
        {
          title: 'Étude et confirmation',
          text: 'Nous étudions votre situation, puis confirmons avec vous la procédure, les documents, la disponibilité et le prix.',
        },
        {
          title: 'Préparation du dossier',
          text: 'Nous préparons les formulaires, les demandes et les pièces selon les consignes officielles.',
        },
        {
          title: 'Dépôt accompagné',
          text: "Vous déposez le dossier en ligne ou auprès de l'établissement, avec nos explications à chaque étape.",
        },
        {
          title: 'Suivi de la démarche',
          text: 'Nous vous aidons à comprendre les réponses reçues et les étapes suivantes.',
        },
      ],
      timing: 'Le temps de préparation dépend de la démarche, du nombre de documents et des informations disponibles ; il vous est précisé à la confirmation de la demande. Les délais de traitement des établissements et des administrations ne dépendent pas de DigiOne : engagez vos démarches le plus tôt possible.',
      notice: "DigiOne n'est ni une université ni une administration et ne dispose d'aucun accès privilégié. Les décisions de transfert, d'équivalence ou de réinscription appartiennent uniquement aux institutions compétentes.",
      faqs: [
        {
          q: 'Pouvez-vous effectuer la démarche à ma place ?',
          a: "Vous restez titulaire de votre démarche : vous vous connectez vous-même à vos comptes ou déposez le dossier comme l'exige l'établissement. Nous préparons tout en amont et vous guidons à chaque étape.",
        },
        {
          q: 'Pouvez-vous accélérer le traitement de mon dossier ?',
          a: "Non, nous n'avons aucun accès privilégié auprès des établissements. Un dossier complet et bien préparé peut toutefois éviter des allers-retours inutiles.",
        },
        {
          q: 'Comment savoir quels documents fournir ?',
          a: "Nous nous appuyons sur les informations officielles publiées par l'établissement ou l'organisme compétent. En cas de doute, ses consignes font foi et nous vous conseillons de les confirmer directement auprès de lui.",
        },
      ],
      keywords: [
        'démarches universitaires',
        'attestation de scolarité',
        'certificat de scolarité',
        'transfert universitaire',
        'équivalence de diplôme',
        'réinscription',
        'relevé de notes',
        'changement de filière',
        'dossier administratif université',
        'démarches administratives étudiant',
      ],
    },
  },
};

export default content;
