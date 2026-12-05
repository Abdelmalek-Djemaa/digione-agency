import type { CategoryLocale } from '../../../data/types';

const content: CategoryLocale<'career'> = {
  category: {
    title: 'Carrière et services professionnels',
    shortTitle: 'Carrière',
    tagline: 'CV, lettres de motivation, LinkedIn et entretiens : un accompagnement en ligne pour vos candidatures.',
    intro: [
      "Un CV clair, une lettre de motivation adaptée et un profil LinkedIn cohérent comptent dans chaque candidature. DigiOne vous aide à les préparer en ligne, que vous cherchiez un premier emploi, un stage, une reconversion ou une nouvelle étape professionnelle, en Algérie ou à l'étranger.",
      "Vous envoyez votre demande via le formulaire du site ou WhatsApp. Nous l'étudions, puis nous vous contactons pour confirmer les détails, les informations nécessaires, la disponibilité et le prix. Nous travaillons ensuite à partir de votre parcours réel et nous vous livrons le résultat, avec des retouches selon ce qui est convenu.",
    ],
    highlights: [
      {
        title: 'Votre parcours, bien présenté',
        text: 'Nous partons de vos expériences, formations et compétences réelles, et nous les formulons de façon claire et professionnelle.',
      },
      {
        title: 'Des documents ciblés',
        text: 'Chaque CV, lettre ou profil est adapté au poste, au secteur ou au programme visé, avec une mise en page moderne et lisible.',
      },
      {
        title: 'Vous gardez le contrôle',
        text: 'Vous validez chaque version, vous décidez de chaque envoi et vos comptes restent entre vos mains : aucun mot de passe ne vous est demandé.',
      },
    ],
    notice: {
      title: 'Un accompagnement, pas une agence de recrutement',
      text: "DigiOne est un service d'assistance indépendant : nous ne sommes ni un employeur ni une agence de recrutement. Les décisions d'embauche appartiennent uniquement aux employeurs et aux organismes concernés ; nous ne garantissons donc ni entretien, ni offre d'emploi, ni réponse des recruteurs. Tous les contenus reflètent votre parcours réel : nous n'inventons jamais de diplôme, de qualification ou d'expérience. Vous gardez le contrôle de vos comptes et nous ne vous demandons jamais de mot de passe ni de code de vérification.",
    },
    faqs: [
      {
        q: 'Pouvez-vous me garantir un entretien ou un emploi ?',
        a: "Non. Nous vous aidons à présenter votre candidature de façon claire et convaincante, mais la sélection et le recrutement relèvent uniquement de l'employeur.",
      },
      {
        q: "J'ai peu d'expérience, pouvez-vous m'aider ?",
        a: 'Oui. Pour un premier emploi ou un stage, nous mettons en valeur votre formation, vos projets, vos stages, vos activités associatives et vos compétences, sans rien inventer.',
      },
      {
        q: 'Devez-vous accéder à mes comptes ?',
        a: "Non. Vous gardez le contrôle de vos comptes (LinkedIn, plateformes d'emploi, messagerie). Nous vous fournissons les textes et les conseils, et nous pouvons vous guider pendant que vous les appliquez, sans jamais demander de mot de passe ni de code.",
      },
      {
        q: 'Comment le prix est-il fixé ?',
        a: "Le prix dépend du service, du volume de travail et du nombre de versions demandées. Il vous est communiqué après l'étude de votre demande, avant tout démarrage.",
      },
    ],
    seo: {
      title: 'Création CV, lettre de motivation et LinkedIn en Algérie',
      description:
        "Création et refonte de CV, lettre de motivation, LinkedIn, candidatures et entretiens d'embauche : un accompagnement carrière en ligne en Algérie.",
    },
  },

  services: {
    'career-cv-creation': {
      title: 'Création de CV professionnel',
      summary:
        'Création de CV sur mesure : un CV clair, moderne et lisible par les logiciels de recrutement (ATS), rédigé à partir de votre parcours réel.',
      description: [
        "Vous avez besoin d'un CV pour un premier emploi, un stage ou une nouvelle étape professionnelle ? Nous le créons de zéro à partir de vos informations : formation, expériences, stages, compétences, langues et projets. Nous choisissons la structure la plus adaptée à votre profil, puis nous rédigeons chaque rubrique avec des formulations claires et précises.",
        "La mise en page est moderne et sobre, pensée pour être lue facilement par un recruteur comme par les logiciels de tri des candidatures (ATS). Rien n'est inventé : chaque diplôme, poste ou compétence mentionné correspond à votre parcours réel. Vous recevez votre CV en PDF, ainsi qu'en fichier modifiable si cela est convenu.",
      ],
      audience: [
        "Jeunes diplômés à la recherche d'un premier emploi",
        "Étudiants à la recherche d'un stage",
        "Demandeurs d'emploi qui relancent leur recherche",
        'Professionnels qui visent un nouveau poste ou une reconversion',
        "Candidats qui postulent à des offres à l'étranger",
      ],
      deliverables: [
        'Analyse de votre parcours et choix de la structure du CV',
        'Rédaction de toutes les rubriques : profil, expériences, formation, compétences, langues',
        'Mise en page moderne, sobre et compatible ATS',
        'CV en PDF, et en fichier modifiable (par exemple Word) si cela est convenu',
        'Retouches selon ce qui est convenu dans le devis',
        'Conseils pour adapter votre CV à chaque offre',
      ],
      requirements: [
        "Votre ancien CV s'il existe, ou une liste de vos expériences et formations",
        'Les intitulés de vos diplômes et formations, avec les établissements et les années',
        "Le poste, le secteur ou le type d'offre visé",
        'Les coordonnées à faire figurer sur le CV',
        'Une photo récente, si vous souhaitez en ajouter une',
        "L'offre d'emploi visée, si vous en avez une",
      ],
      process: [
        {
          title: 'Votre demande',
          text: 'Vous décrivez votre besoin via le formulaire ou WhatsApp, en précisant le poste ou le secteur visé.',
        },
        {
          title: 'Étude et confirmation',
          text: 'Nous étudions votre demande et vous contactons pour confirmer les informations nécessaires, la langue du CV, la disponibilité et le prix.',
        },
        {
          title: 'Rédaction et conception',
          text: 'Nous structurons et rédigeons votre CV à partir de votre parcours, puis nous réalisons la mise en page.',
        },
        {
          title: 'Relecture avec vous',
          text: 'Vous relisez la première version et vous nous indiquez les corrections souhaitées.',
        },
        {
          title: 'Livraison finale',
          text: "Vous recevez votre CV finalisé en PDF, ainsi qu'en fichier modifiable si cela est convenu.",
        },
      ],
      timing:
        'Le délai dépend de la richesse de votre parcours, du nombre de langues ou de versions demandées et de la disponibilité de vos informations. Une estimation vous est communiquée lors de la confirmation de votre demande.',
      notice:
        "Le CV reflète uniquement votre parcours réel : nous ne pouvons pas ajouter de diplôme, de poste ou de compétence que vous ne possédez pas. Vous restez responsable de l'exactitude des informations fournies.",
      faqs: [
        {
          q: "Qu'est-ce qu'un CV compatible ATS ?",
          a: 'Certaines entreprises utilisent des logiciels pour trier les candidatures. Un CV compatible ATS a une structure simple et des titres clairs, ce qui permet à ces outils de lire correctement vos informations.',
        },
        {
          q: 'Faut-il mettre une photo sur le CV ?',
          a: "C'est vous qui décidez. La photo reste courante pour les candidatures en Algérie, mais elle est déconseillée dans certains pays : nous vous conseillons selon l'offre visée.",
        },
        {
          q: 'Pouvez-vous rédiger mon CV en français, en anglais ou en arabe ?',
          a: 'Oui, selon le poste ou le pays visé. Chaque langue supplémentaire correspond à une version à part entière : elle est donc précisée lors de la confirmation de votre demande.',
        },
      ],
      keywords: [
        'cv',
        'création cv',
        'création cv algérie',
        'curriculum vitae',
        'faire un cv',
        'rédaction cv',
        'cv professionnel',
        'cv moderne',
        'cv ats',
        'cv premier emploi',
        'emploi',
      ],
    },

    'career-cv-redesign': {
      title: 'Refonte de CV',
      summary:
        "Refonte de CV : nous modernisons votre CV existant (mise en page, structure, formulations) et l'adaptons au poste que vous visez.",
      description: [
        'Votre CV date de plusieurs années, manque de clarté ou ne met pas assez en valeur votre expérience ? Nous partons de votre CV actuel pour le moderniser : mise en page plus lisible, rubriques mieux organisées, formulations plus précises et présentation homogène du début à la fin.',
        "Si vous visez un poste ou un secteur précis, nous adaptons l'ordre des rubriques, le résumé de profil et les mots-clés pour mieux répondre aux attentes de l'offre. Nous mettons à jour vos informations récentes avec vous, sans jamais ajouter d'expérience ou de compétence que vous n'avez pas.",
      ],
      audience: [
        "Professionnels dont le CV n'a pas été mis à jour depuis longtemps",
        'Candidats qui changent de poste ou de secteur',
        "Demandeurs d'emploi qui souhaitent un CV plus lisible et plus moderne",
        'Jeunes diplômés qui veulent faire évoluer leur premier CV',
      ],
      deliverables: [
        'Analyse de votre CV actuel : structure, lisibilité et cohérence',
        'Nouvelle mise en page moderne et compatible ATS',
        'Reformulation des rubriques et du résumé de profil',
        'Adaptation au poste ou au secteur visé',
        'CV en PDF, et en fichier modifiable (par exemple Word) si cela est convenu',
        'Retouches selon ce qui est convenu dans le devis',
      ],
      requirements: [
        'Votre CV actuel, de préférence en fichier modifiable',
        'Les informations à mettre à jour (nouveaux postes, formations, compétences)',
        "Le poste, le secteur ou l'offre visé",
        'Vos préférences éventuelles (couleurs, style, une ou deux pages)',
      ],
      process: [
        {
          title: 'Envoi de votre CV',
          text: 'Vous nous transmettez votre CV actuel via le formulaire ou WhatsApp, avec le poste visé.',
        },
        {
          title: 'Analyse et confirmation',
          text: 'Nous analysons votre CV, puis nous vous contactons pour confirmer les changements à apporter, la disponibilité et le prix.',
        },
        {
          title: 'Refonte complète',
          text: 'Nous réorganisons le contenu, reformulons les rubriques et créons la nouvelle mise en page.',
        },
        {
          title: 'Vos retours',
          text: 'Vous relisez la nouvelle version et vous nous signalez les ajustements souhaités.',
        },
        {
          title: 'Livraison finale',
          text: "Vous recevez votre CV modernisé en PDF, ainsi qu'en fichier modifiable si cela est convenu.",
        },
      ],
      timing:
        "Le délai dépend de l'état de votre CV actuel, de l'ampleur des modifications et du nombre de versions ciblées demandées. Une estimation vous est communiquée lors de la confirmation de votre demande.",
      notice:
        'Nous retravaillons la présentation et la formulation de vos informations, mais nous ne modifions pas les faits : dates, intitulés de diplômes et postes occupés restent exacts.',
      faqs: [
        {
          q: 'Quelle différence avec une création de CV ?',
          a: "La refonte part d'un CV existant que nous améliorons et modernisons. La création convient si vous n'avez pas encore de CV, ou si le vôtre est trop incomplet pour servir de base.",
        },
        {
          q: 'Pouvez-vous adapter mon CV à plusieurs postes ?',
          a: 'Oui. Nous pouvons préparer plusieurs versions ciblées, par exemple pour deux secteurs différents. Le nombre de versions est fixé lors de la confirmation de votre demande.',
        },
        {
          q: 'Mon CV existe seulement en PDF, est-ce un problème ?',
          a: 'Non, un PDF suffit. Nous reprenons son contenu pour construire la nouvelle version.',
        },
      ],
      keywords: [
        'refonte cv',
        'améliorer son cv',
        'moderniser cv',
        'mise à jour cv',
        'refaire son cv',
        'relooking cv',
        'correction cv',
        'cv moderne',
        'cv professionnel',
        'cv ats',
        'cv',
      ],
    },

    'career-cover-letter': {
      title: 'Lettre de motivation pour un emploi',
      summary:
        'Lettre de motivation pour un emploi, rédigée pour une offre ou une entreprise précise, à partir de votre expérience réelle et de vos atouts.',
      description: [
        "Une bonne lettre de motivation répond à une offre précise. Nous analysons l'annonce ou l'entreprise que vous visez, puis nous rédigeons une lettre qui relie clairement votre expérience, vos compétences et vos motivations aux besoins du poste. Le ton reste professionnel, direct et adapté au secteur.",
        'Chaque lettre est personnalisée : pas de modèle générique repris pour toutes les candidatures. Nous nous appuyons uniquement sur votre parcours réel et vous remettons une version prête à envoyer, que vous pouvez relire et ajuster avec nous. Sur demande, nous préparons aussi une version courte pour le corps de votre e-mail de candidature.',
      ],
      audience: [
        "Candidats qui répondent à une offre d'emploi précise",
        'Jeunes diplômés qui postulent à leur premier emploi',
        'Professionnels qui changent de poste ou de secteur',
        "Candidats qui postulent en Algérie ou à l'étranger",
      ],
      deliverables: [
        "Analyse de l'offre d'emploi ou de l'entreprise visée",
        'Lettre personnalisée, structurée et argumentée',
        'Mise en forme soignée, cohérente avec votre CV',
        "Version courte pour le corps de l'e-mail de candidature, si besoin",
        'Lettre livrée en PDF et en fichier modifiable',
        'Retouches selon ce qui est convenu dans le devis',
      ],
      requirements: [
        "L'offre d'emploi (lien, capture ou texte de l'annonce)",
        'Votre CV à jour',
        "Le nom de l'entreprise et du destinataire, s'ils sont connus",
        'Vos motivations et les points que vous souhaitez mettre en avant',
      ],
      process: [
        {
          title: 'Votre demande',
          text: "Vous nous envoyez l'offre visée et votre CV via le formulaire ou WhatsApp.",
        },
        {
          title: 'Étude et confirmation',
          text: "Nous étudions l'offre et votre profil, puis nous vous contactons pour confirmer les détails, la langue, la disponibilité et le prix.",
        },
        {
          title: 'Rédaction de la lettre',
          text: 'Nous rédigeons une lettre ciblée qui relie votre parcours aux attentes du poste.',
        },
        {
          title: 'Relecture et ajustements',
          text: 'Vous relisez la lettre et nous apportons les ajustements convenus.',
        },
        {
          title: 'Livraison finale',
          text: 'Vous recevez la version finale, prête à joindre à votre candidature.',
        },
      ],
      timing:
        "Le délai dépend du nombre de lettres demandées, de la complexité de l'offre et de la disponibilité de vos informations. Une estimation vous est communiquée lors de la confirmation de votre demande.",
      faqs: [
        {
          q: 'Quelle différence avec la lettre de motivation pour un stage ou une formation ?',
          a: 'La lettre pour un emploi répond à une offre ou à une entreprise précise et met en avant ce que vous pouvez apporter au poste. Pour un stage, une formation, du bénévolat ou une candidature spontanée, notre service dédié est plus adapté.',
        },
        {
          q: 'Puis-je utiliser la même lettre pour plusieurs offres ?',
          a: "C'est déconseillé : une lettre générique se remarque souvent. Nous pouvons adapter votre lettre à chaque nouvelle offre, selon ce qui est convenu.",
        },
        {
          q: 'La lettre de motivation est-elle vraiment nécessaire ?',
          a: "Certaines offres la demandent, d'autres non. Lorsqu'elle est demandée ou bienvenue, elle vous permet d'expliquer votre motivation et de relier votre parcours au poste.",
        },
      ],
      keywords: [
        'lettre de motivation',
        'lettre de motivation emploi',
        'lettre de motivation algérie',
        'rédaction lettre de motivation',
        'lettre de motivation personnalisée',
        'lettre de candidature',
        'candidature emploi',
        "offre d'emploi",
        'postuler',
        'emploi',
      ],
    },

    'career-motivation-letter': {
      title: 'Lettre de motivation stage et formation',
      summary:
        'Lettre de motivation pour un stage, une formation, un programme professionnel, du bénévolat ou une candidature spontanée, rédigée selon votre projet.',
      description: [
        "Toutes les candidatures ne répondent pas à une offre d'emploi. Pour un stage, une formation, un programme professionnel, une mission de bénévolat ou une candidature spontanée, la lettre doit surtout expliquer votre projet : pourquoi cette structure, ce que vous souhaitez apprendre et ce que vous pouvez apporter.",
        "Nous rédigeons cette lettre à partir de votre parcours réel et de vos objectifs, avec un ton adapté à l'organisme visé. Pour une candidature spontanée, nous mettons l'accent sur votre intérêt pour l'entreprise et sur vos compétences utiles. Pour une admission universitaire ou une bourse d'études, notre service dédié aux étudiants est plus adapté.",
      ],
      audience: [
        "Étudiants et jeunes diplômés à la recherche d'un stage",
        'Candidats à une formation ou à un programme professionnel',
        "Personnes qui souhaitent s'engager dans le bénévolat",
        'Candidats qui envoient des candidatures spontanées',
        'Personnes en reconversion professionnelle',
      ],
      deliverables: [
        'Clarification de votre projet et des points à mettre en avant',
        "Lettre personnalisée, adaptée à l'organisme visé",
        'Structure claire : accroche, projet, apports et conclusion',
        'Mise en forme soignée, cohérente avec votre CV',
        'Lettre livrée en PDF et en fichier modifiable',
        'Retouches selon ce qui est convenu dans le devis',
      ],
      requirements: [
        'Votre CV à jour',
        "Le nom de l'entreprise, de l'organisme ou du programme visé",
        "L'annonce, l'appel à candidatures ou les consignes, s'il y en a",
        'Vos objectifs et ce que vous attendez de ce stage ou de cette formation',
      ],
      process: [
        {
          title: 'Votre demande',
          text: "Vous nous présentez votre projet et l'organisme visé via le formulaire ou WhatsApp.",
        },
        {
          title: 'Étude et confirmation',
          text: 'Nous étudions votre demande et vous contactons pour confirmer les détails, la langue, la disponibilité et le prix.',
        },
        {
          title: 'Rédaction de la lettre',
          text: 'Nous rédigeons une lettre qui explique clairement votre projet et votre motivation.',
        },
        {
          title: 'Relecture et ajustements',
          text: 'Vous relisez la lettre et nous apportons les ajustements convenus.',
        },
        {
          title: 'Livraison finale',
          text: 'Vous recevez la lettre finale, prête à être envoyée.',
        },
      ],
      timing:
        "Le délai dépend du type de candidature, du nombre de lettres et des éventuelles consignes de l'organisme. Une estimation vous est communiquée lors de la confirmation de votre demande.",
      notice: "L'acceptation de votre candidature relève uniquement de l'entreprise ou de l'organisme concerné.",
      faqs: [
        {
          q: 'Quelle différence avec la lettre de motivation pour un emploi ?',
          a: "La lettre pour un emploi répond à une offre et met en avant ce que vous apportez au poste. Ici, la lettre présente surtout votre projet : ce que vous voulez apprendre, pourquoi cet organisme et comment cette étape s'inscrit dans votre parcours.",
        },
        {
          q: "Pouvez-vous m'aider pour une candidature spontanée ?",
          a: "Oui. Nous ciblons l'entreprise que vous avez choisie, expliquons pourquoi vous la contactez et mettons en avant les compétences utiles pour elle, sans tomber dans la lettre générique.",
        },
        {
          q: "Rédigez-vous aussi les lettres pour une inscription à l'université ?",
          a: "Pour une admission universitaire, un master ou une bourse d'études, nous vous orientons vers notre service de lettre de motivation pour les études, pensé pour les attentes académiques.",
        },
      ],
      keywords: [
        'lettre de motivation stage',
        'lettre de motivation formation',
        'candidature spontanée',
        'lettre de candidature spontanée',
        'demande de stage',
        'lettre de motivation bénévolat',
        'lettre de motivation programme',
        'stage algérie',
        'lettre de motivation',
        'stage',
      ],
    },

    'career-linkedin': {
      title: 'Optimisation de profil LinkedIn',
      summary:
        'Optimisation de profil LinkedIn : titre, section Infos, expériences et compétences rédigés pour valoriser votre parcours, sans accès à votre compte.',
      description: [
        "Votre profil LinkedIn complète votre CV et peut être consulté par les recruteurs à tout moment. Nous rédigeons un titre clair, une section Infos qui résume votre parcours et vos objectifs, des descriptions d'expériences précises et une sélection de compétences cohérente avec les postes que vous visez.",
        'Vous gardez le contrôle total de votre compte : nous ne vous demandons jamais votre mot de passe. Nous vous livrons les textes optimisés et nos recommandations (photo, bannière, ordre des sections, paramètres de visibilité), puis nous pouvons vous guider pendant que vous les appliquez vous-même.',
      ],
      audience: [
        "Demandeurs d'emploi qui veulent un profil plus professionnel",
        'Jeunes diplômés qui créent ou complètent leur premier profil',
        'Professionnels qui souhaitent mieux présenter leur expertise',
        'Freelances et entrepreneurs qui présentent leur activité',
        'Personnes en reconversion professionnelle',
      ],
      deliverables: [
        'Analyse de votre profil actuel (ou de votre CV) et de vos objectifs',
        'Titre de profil clair et ciblé, et section Infos rédigée',
        "Descriptions d'expériences et sélection de compétences pertinentes",
        'Recommandations de structure : photo, bannière, ordre des sections',
        'Tous les textes réunis dans un document, prêts à copier dans votre profil',
        'Accompagnement à distance pendant que vous appliquez les changements, si cela est convenu',
      ],
      requirements: [
        "Le lien de votre profil LinkedIn, s'il existe",
        'Votre CV à jour',
        'Les postes ou les secteurs que vous visez',
        'La langue souhaitée pour votre profil',
      ],
      process: [
        {
          title: 'Votre demande',
          text: 'Vous nous envoyez le lien de votre profil et votre CV via le formulaire ou WhatsApp.',
        },
        {
          title: 'Étude et confirmation',
          text: 'Nous analysons votre profil et vous contactons pour confirmer vos objectifs, la langue, la disponibilité et le prix.',
        },
        {
          title: 'Rédaction des textes',
          text: 'Nous rédigeons le titre, la section Infos et les expériences, avec nos recommandations.',
        },
        {
          title: 'Relecture et validation',
          text: 'Vous relisez les textes et nous apportons les ajustements convenus.',
        },
        {
          title: 'Modifications par vous',
          text: 'Vous appliquez vous-même les modifications sur votre compte, avec notre accompagnement si besoin.',
        },
      ],
      timing:
        "Le délai dépend de l'état actuel de votre profil, du nombre de sections à rédiger et de la ou des langues choisies. Une estimation vous est communiquée lors de la confirmation de votre demande.",
      notice:
        "DigiOne n'est pas affilié à LinkedIn. Nous ne nous connectons jamais à votre compte et ne vous demandons ni mot de passe ni code de vérification. Nous ne pouvons garantir ni un nombre de vues ni des messages de recruteurs.",
      faqs: [
        {
          q: 'Avez-vous besoin de mon mot de passe LinkedIn ?',
          a: 'Non, jamais. Nous vous fournissons les textes et les recommandations, et vous les appliquez vous-même. Si vous le souhaitez, nous vous guidons à distance, étape par étape, pendant que vous effectuez les modifications.',
        },
        {
          q: 'Pouvez-vous créer mon profil LinkedIn de zéro ?',
          a: 'Nous préparons tout le contenu de votre futur profil à partir de votre CV. Vous créez ensuite le compte vous-même, avec notre accompagnement si besoin, afin de rester seul propriétaire de vos accès.',
        },
        {
          q: 'Mon profil sera-t-il plus visible ?',
          a: 'Un profil complet et cohérent est plus facile à trouver et à comprendre, mais nous ne pouvons garantir ni un nombre de vues ni des contacts de recruteurs.',
        },
      ],
      keywords: [
        'linkedin',
        'profil linkedin',
        'optimisation linkedin',
        'optimiser son profil linkedin',
        'titre linkedin',
        'résumé linkedin',
        'section infos linkedin',
        'compte linkedin',
        'personal branding',
        'réseau professionnel',
        "recherche d'emploi",
      ],
    },

    'career-job-applications': {
      title: 'Accompagnement aux candidatures',
      summary:
        "Candidature emploi : des dossiers adaptés à chaque offre, de l'aide pour comprendre les exigences et un tableau pour suivre vos candidatures.",
      description: [
        "Chercher un emploi demande de l'organisation. Nous vous aidons à comprendre les offres qui vous intéressent, à repérer les exigences et les documents demandés, puis à préparer pour chacune un dossier de candidature adapté : CV ajusté, lettre ou message d'accompagnement et pièces à joindre.",
        'Nous mettons aussi en place un tableau de suivi simple pour noter vos candidatures, leurs dates, leur statut et les relances à prévoir. Vous restez maître de vos comptes et de chaque envoi : vous soumettez vous-même vos candidatures, ou nous intervenons uniquement sur votre instruction explicite, sans jamais vous demander de mot de passe ni de code de vérification.',
      ],
      audience: [
        "Demandeurs d'emploi qui postulent à plusieurs offres",
        "Jeunes diplômés qui découvrent la recherche d'emploi",
        'Professionnels qui préparent un changement de poste',
        'Candidats qui ont du mal à comprendre les exigences des offres',
        'Personnes qui veulent organiser et suivre leurs candidatures',
      ],
      deliverables: [
        'Explication des offres visées : missions, exigences et documents demandés',
        "Dossier adapté à chaque offre (CV ajusté, lettre ou message d'accompagnement)",
        "Vérification que chaque dossier est complet avant l'envoi",
        'Tableau de suivi des candidatures (dates, statut, relances)',
        'Modèles de messages de candidature et de relance',
        'Accompagnement pendant que vous déposez vos candidatures, si cela est convenu',
      ],
      requirements: [
        'Votre CV actuel',
        "Les offres d'emploi qui vous intéressent (liens ou captures)",
        'Le type de poste, le secteur et la ville ou la région visés',
        'Les pièces demandées par les offres que vous souhaitez joindre, uniquement si nécessaire',
      ],
      process: [
        {
          title: 'Votre demande',
          text: 'Vous nous présentez votre projet et les offres qui vous intéressent via le formulaire ou WhatsApp.',
        },
        {
          title: 'Étude et confirmation',
          text: 'Nous étudions les offres et votre profil, puis nous vous contactons pour confirmer le nombre de candidatures, la disponibilité et le prix.',
        },
        {
          title: 'Préparation des dossiers',
          text: 'Nous préparons un dossier adapté pour chaque offre, ainsi que le tableau de suivi.',
        },
        {
          title: 'Envoi par vous',
          text: 'Vous soumettez vous-même vos candidatures avec nos conseils, ou nous agissons sur votre instruction explicite.',
        },
        {
          title: 'Suivi et ajustements',
          text: 'Vous suivez vos candidatures dans le tableau et nous ajustons les documents si cela est convenu.',
        },
      ],
      timing:
        "Le délai dépend du nombre d'offres, des documents à préparer pour chacune et de la rapidité de nos échanges. Une estimation vous est communiquée lors de la confirmation de votre demande.",
      notice:
        "DigiOne n'est ni un employeur ni une agence de recrutement : nous ne proposons pas d'offres d'emploi et ne garantissons ni réponse, ni entretien, ni embauche. Les offres et les décisions de recrutement relèvent uniquement des employeurs.",
      faqs: [
        {
          q: 'Pouvez-vous postuler à ma place ?',
          a: "C'est vous qui soumettez vos candidatures, afin de garder le contrôle de vos comptes. Nous pouvons vous guider étape par étape pendant l'envoi, et nous n'intervenons autrement que sur votre instruction explicite, sans jamais demander de mot de passe.",
        },
        {
          q: "Trouvez-vous des offres d'emploi pour moi ?",
          a: 'Nous vous aidons surtout à comprendre et à préparer les offres que vous avez repérées. Nous pouvons aussi vous conseiller sur la façon de rechercher des offres adaptées à votre profil, mais nous ne sommes pas une agence de recrutement.',
        },
        {
          q: 'À quoi sert le tableau de suivi ?',
          a: "Il vous permet de voir d'un coup d'œil où vous avez postulé, à quelle date, le statut de chaque candidature et les relances à prévoir. Vous le recevez sous forme de tableur simple à mettre à jour.",
        },
      ],
      keywords: [
        'candidature emploi',
        'postuler à une offre',
        'dossier de candidature',
        "recherche d'emploi",
        "offre d'emploi",
        'emploi algérie',
        'travail algérie',
        'suivi des candidatures',
        'aide candidature',
        'chercher un emploi',
      ],
    },

    'career-professional-documents': {
      title: 'Documents professionnels',
      summary:
        "Rédaction et mise en forme de documents professionnels : lettres, modèles d'e-mails, rapports, biographie professionnelle et dossiers administratifs.",
      description: [
        "Au travail, de nombreux documents doivent être clairs, corrects et bien présentés. Nous rédigeons vos courriers professionnels (démission, demande de congé, d'attestation de travail, de mutation ou d'augmentation), des modèles d'e-mails professionnels réutilisables et votre biographie professionnelle pour un site, une présentation ou un événement.",
        "Nous mettons aussi en forme vos rapports et documents de travail : titres, sommaire, tableaux, numérotation et présentation homogène. Pour les dossiers administratifs liés à votre activité professionnelle, nous rédigeons les courriers et documents d'accompagnement à partir de vos informations. Le contenu reste le vôtre : nous le clarifions et le présentons de façon professionnelle.",
      ],
      audience: [
        'Salariés du secteur public ou privé',
        'Professionnels qui doivent envoyer un courrier officiel',
        'Cadres et employés qui rédigent des rapports',
        "Indépendants et entrepreneurs qui ont besoin d'une biographie professionnelle",
        'Professionnels qui constituent un dossier administratif',
      ],
      deliverables: [
        'Lettres professionnelles (démission, demandes, réclamations)',
        "Modèles d'e-mails professionnels réutilisables",
        'Mise en forme de rapports : structure, sommaire, tableaux, présentation',
        'Biographie professionnelle en version courte et en version longue',
        "Courriers et documents d'accompagnement pour vos dossiers administratifs",
        'Fichiers en PDF et en format modifiable, avec retouches selon le devis',
      ],
      requirements: [
        'Le type de document souhaité et son destinataire',
        'Les informations à inclure (dates, références, motifs)',
        "Votre brouillon ou votre rapport à mettre en forme, s'il existe",
        "Le modèle ou les consignes imposés par votre employeur ou l'administration, s'il y en a",
        'Votre CV, pour une biographie professionnelle',
      ],
      process: [
        {
          title: 'Votre demande',
          text: 'Vous précisez le document dont vous avez besoin via le formulaire ou WhatsApp.',
        },
        {
          title: 'Étude et confirmation',
          text: 'Nous étudions votre demande et vous contactons pour confirmer le contenu, le format, la disponibilité et le prix.',
        },
        {
          title: 'Préparation du document',
          text: 'Nous rédigeons ou mettons en forme le document à partir de vos informations.',
        },
        {
          title: 'Relecture et corrections',
          text: 'Vous vérifiez le document et nous apportons les corrections convenues.',
        },
        {
          title: 'Livraison finale',
          text: 'Vous recevez le document final, prêt à être signé, imprimé ou envoyé.',
        },
      ],
      timing:
        'Le délai dépend du type et de la longueur du document, du travail de mise en forme nécessaire et des informations disponibles. Une estimation vous est communiquée lors de la confirmation de votre demande.',
      notice:
        "Nous rédigeons et mettons en forme vos documents, mais nous ne fournissons pas de conseil juridique et ne produisons aucun document officiel à la place d'un employeur ou d'une administration (attestation, certificat). Vous restez responsable du contenu des documents envoyés en votre nom.",
      faqs: [
        {
          q: 'Pouvez-vous rédiger ma lettre de démission ?',
          a: "Oui. Nous rédigeons une lettre claire et courtoise à partir des informations que vous nous donnez. Pour les questions de préavis ou de droits, renseignez-vous auprès de votre employeur ou d'un professionnel du droit.",
        },
        {
          q: 'Pouvez-vous mettre en forme un rapport déjà rédigé ?',
          a: 'Oui. Nous améliorons la structure et la présentation (titres, sommaire, tableaux, pagination) sans modifier le fond, sauf corrections que vous validez.',
        },
        {
          q: 'À quoi sert une biographie professionnelle ?',
          a: "C'est un court texte qui vous présente sur un site, lors d'une conférence, dans une brochure ou sur un profil en ligne. Nous la rédigeons à partir de votre parcours réel, en version courte et en version longue si besoin.",
        },
      ],
      keywords: [
        'documents professionnels',
        'lettre de démission',
        'lettre professionnelle',
        "demande d'attestation de travail",
        'modèle e-mail professionnel',
        'courrier administratif',
        'rédaction courrier',
        'mise en forme rapport',
        'biographie professionnelle',
        'bio professionnelle',
      ],
    },

    'career-interview-prep': {
      title: "Préparation à l'entretien d'embauche",
      summary:
        "Préparation à l'entretien d'embauche : simulation en ligne, questions fréquentes, structure des réponses et conseils pour les entretiens vidéo.",
      description: [
        "Un entretien se prépare. Nous organisons avec vous une simulation d'entretien en ligne, à partir de l'offre visée et de votre parcours. Nous travaillons les questions fréquentes, la présentation de votre expérience, vos points forts et vos axes de progrès, ainsi que les questions à poser au recruteur.",
        "Après la simulation, vous recevez des retours concrets : clarté et structure des réponses, exemples à mettre en avant, posture et attitude. Nous partageons aussi des conseils pratiques pour les entretiens en visioconférence : connexion, cadre, son et regard caméra. L'objectif est de vous aider à vous exprimer avec plus d'aisance et de clarté.",
      ],
      audience: [
        "Candidats convoqués à un entretien d'embauche",
        'Jeunes diplômés qui passent leurs premiers entretiens',
        'Professionnels qui visent un poste à responsabilités',
        'Candidats qui passent un entretien en visioconférence',
        'Candidats à un stage ou à un programme avec entretien de sélection',
      ],
      deliverables: [
        "Analyse de l'offre et des points à préparer",
        'Liste de questions fréquentes adaptées au poste',
        "Simulation d'entretien en ligne",
        'Aide pour structurer vos réponses et présenter votre expérience',
        "Retours détaillés et axes d'amélioration après la simulation",
        'Conseils pratiques pour les entretiens en vidéo',
      ],
      requirements: [
        "L'offre d'emploi ou la description du poste",
        'Votre CV et, si possible, la lettre envoyée',
        "Les informations connues sur l'entretien (format, langue, interlocuteurs)",
        'Une connexion internet stable et un appareil avec caméra et micro',
        'Les questions ou les situations qui vous inquiètent le plus',
      ],
      process: [
        {
          title: 'Votre demande',
          text: "Vous nous indiquez le poste visé et le type d'entretien via le formulaire ou WhatsApp.",
        },
        {
          title: 'Étude et confirmation',
          text: "Nous étudions l'offre et votre profil, puis nous convenons avec vous du format, du créneau et du prix.",
        },
        {
          title: 'Préparation des questions',
          text: 'Nous préparons les questions probables et les points clés de votre parcours à mettre en avant.',
        },
        {
          title: 'Simulation en ligne',
          text: "Nous réalisons la simulation d'entretien en visioconférence, dans des conditions proches du réel.",
        },
        {
          title: 'Retours et conseils',
          text: 'Vous recevez nos retours et des pistes concrètes pour améliorer vos réponses.',
        },
      ],
      timing:
        'Le délai dépend de nos disponibilités communes et du nombre de séances souhaitées. Précisez la date de votre entretien dans votre demande : le créneau proposé vous est communiqué lors de la confirmation.',
      notice:
        "La préparation vous aide à gagner en aisance, mais elle ne garantit pas le résultat de l'entretien : la décision appartient uniquement à l'employeur. Nous ne connaissons pas à l'avance les questions qui vous seront posées.",
      faqs: [
        {
          q: "Comment se déroule une simulation d'entretien ?",
          a: "Nous jouons le rôle du recruteur en visioconférence et vous posons des questions proches de celles de l'entretien réel. Nous faisons ensuite le point ensemble sur vos réponses et les améliorations possibles.",
        },
        {
          q: "Pouvez-vous m'aider à préparer ma présentation personnelle ?",
          a: 'Oui. Nous vous aidons à construire une présentation courte et claire de votre parcours, la réponse à « Parlez-moi de vous », puis à vous entraîner à la dire naturellement.',
        },
        {
          q: 'Combien de séances faut-il prévoir ?',
          a: "Cela dépend de votre niveau de préparation et de l'enjeu de l'entretien. Le nombre de séances est convenu avec vous lors de la confirmation de votre demande.",
        },
      ],
      keywords: [
        "entretien d'embauche",
        'préparation entretien',
        "simulation d'entretien",
        "questions entretien d'embauche",
        'entretien en ligne',
        'entretien vidéo',
        'coaching entretien',
        'parlez-moi de vous',
        "entretien d'embauche algérie",
        'conseils entretien',
      ],
    },

    'career-portfolio': {
      title: 'Préparation de portfolio',
      summary:
        'Préparation de portfolio professionnel en PDF ou en ligne : une présentation claire et soignée de vos projets réels pour appuyer vos candidatures.',
      description: [
        "Dans certains métiers, montrer vaut mieux qu'expliquer. Nous vous aidons à sélectionner vos meilleurs projets, à les organiser de façon logique et à présenter chacun avec un texte court : contexte, rôle, démarche et résultat. Le portfolio peut accompagner une candidature, un entretien ou une proposition de mission.",
        "Nous concevons ensuite une mise en page claire et cohérente avec votre CV, en PDF ou sous forme de portfolio en ligne, selon ce qui est convenu. Seuls vos projets réels sont présentés, avec votre rôle exact lorsqu'il s'agit d'un travail d'équipe.",
      ],
      audience: [
        'Designers, graphistes et profils créatifs',
        'Architectes, ingénieurs et techniciens qui présentent leurs réalisations',
        'Développeurs et métiers du numérique',
        "Étudiants et jeunes diplômés qui valorisent leurs projets d'études",
        'Freelances qui présentent leurs services à des clients',
      ],
      deliverables: [
        "Aide à la sélection et à l'organisation de vos projets",
        'Courte description rédigée pour chaque projet',
        "Page d'introduction avec votre profil et vos coordonnées",
        'Mise en page soignée, cohérente avec votre CV',
        'Portfolio livré en PDF ou mis en ligne, selon ce qui est convenu',
        'Retouches selon ce qui est convenu dans le devis',
      ],
      requirements: [
        'Les visuels, photos ou fichiers de vos projets',
        'Quelques informations sur chaque projet (contexte, rôle, outils, résultat)',
        'Votre CV à jour',
        'Le type de poste ou de client visé',
        "Des exemples de styles qui vous plaisent, s'il y en a",
      ],
      process: [
        {
          title: 'Votre demande',
          text: 'Vous présentez votre projet de portfolio et le format souhaité via le formulaire ou WhatsApp.',
        },
        {
          title: 'Étude et confirmation',
          text: 'Nous étudions votre demande et vous contactons pour confirmer le nombre de projets, le format, la disponibilité et le prix.',
        },
        {
          title: 'Sélection et structure',
          text: 'Nous organisons vos projets et rédigeons avec vous les textes de présentation.',
        },
        {
          title: 'Conception du portfolio',
          text: 'Nous réalisons la mise en page du portfolio et vous la soumettons pour validation.',
        },
        {
          title: 'Livraison finale',
          text: 'Vous recevez votre portfolio final en PDF ou en ligne, après les retouches convenues.',
        },
      ],
      timing:
        'Le délai dépend du nombre de projets, du format choisi (PDF ou en ligne) et de la rapidité à laquelle les visuels nous parviennent. Une estimation vous est communiquée lors de la confirmation de votre demande.',
      notice:
        "Le portfolio présente uniquement des travaux que vous avez réellement réalisés ou auxquels vous avez contribué. Il vous appartient de vérifier que vous avez le droit de les diffuser, notamment s'ils sont confidentiels ou appartiennent à un client.",
      faqs: [
        {
          q: 'PDF ou portfolio en ligne : que choisir ?',
          a: 'Le PDF est pratique à joindre à une candidature. Le portfolio en ligne se partage avec un simple lien, et sa solution de publication est convenue avec vous. Nous vous conseillons selon votre métier et vos candidatures.',
        },
        {
          q: "Je n'ai que des projets d'études, est-ce suffisant ?",
          a: "Oui. Des projets d'études, personnels ou bénévoles peuvent constituer un premier portfolio, à condition d'être présentés clairement et honnêtement.",
        },
        {
          q: 'Pouvez-vous améliorer les visuels de mes projets ?',
          a: 'Nous pouvons recadrer et harmoniser la présentation de vos visuels, mais nous ne modifions pas vos réalisations elles-mêmes, afin que le portfolio reste fidèle à votre travail.',
        },
      ],
      keywords: [
        'portfolio',
        'portfolio professionnel',
        'création portfolio',
        'portfolio pdf',
        'portfolio en ligne',
        'book professionnel',
        'portfolio designer',
        'portfolio architecte',
        'présentation de projets',
        'portfolio candidature',
      ],
    },
  },
};

export default content;
