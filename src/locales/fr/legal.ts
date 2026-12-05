import type { LegalDocs } from '../../data/types';

const legal: LegalDocs = {
  privacy: {
    title: 'Politique de confidentialité',
    description: 'Quelles données DigiOne Agency collecte, pourquoi, qui peut y accéder, combien de temps elles sont conservées et comment exercer vos droits.',
    updated: '2026-11-26',
    intro: [
      "Pour traiter vos demandes, DigiOne Agency a besoin d'informations, et parfois de documents, qui vous concernent. Nous en prenons soin et nous les utilisons uniquement pour vous rendre le service demandé.",
      "Cette politique explique quelles données nous collectons, à quoi elles servent, qui peut y accéder, combien de temps nous les conservons et comment exercer vos droits. Elle s'applique à notre site, à ses formulaires et à nos échanges par WhatsApp, par téléphone ou par e-mail.",
    ],
    sections: [
      {
        id: 'who-we-are',
        title: 'Qui sommes-nous ?',
        body: [
          "DigiOne Agency est une agence digitale multiservice en ligne basée en Algérie. Nous vous accompagnons à distance dans vos démarches administratives, vos projets d'études, de carrière, de visa et de voyage, ainsi que dans vos besoins en design graphique et en solutions digitales.",
          "Pour les traitements décrits dans cette politique, DigiOne Agency est le responsable du traitement : c'est nous qui décidons pourquoi et comment vos données sont utilisées.",
        ],
      },
      {
        id: 'data-we-collect',
        title: 'Les données que nous collectons',
        body: [
          'Nous collectons uniquement les informations utiles pour comprendre votre demande et y répondre.',
          'Via le formulaire de demande de service :',
          {
            list: [
              'Votre nom complet et votre numéro de téléphone',
              "Votre adresse e-mail, si vous choisissez de l'indiquer",
              'Votre wilaya',
              'La catégorie de service et le service qui vous intéressent',
              'La description de votre besoin, rédigée librement',
              'Le moyen de contact que vous préférez : WhatsApp, appel téléphonique ou e-mail',
              "Un fichier joint, si vous décidez d'en ajouter un",
              'Votre consentement, exprimé en cochant la case prévue à cet effet',
            ],
          },
          "Via le formulaire de contact : votre nom, votre numéro de téléphone et/ou votre adresse e-mail, l'objet et le contenu de votre message.",
          "Par WhatsApp ou par e-mail : les messages, informations et documents que vous choisissez de nous transmettre pour votre demande. Selon le service, il peut s'agir de documents personnels importants, comme une pièce d'identité, un diplôme ou un relevé de notes.",
        ],
      },
      {
        id: 'how-we-use-data',
        title: 'Comment nous utilisons vos données',
        body: [
          'Nous utilisons vos données uniquement pour :',
          {
            list: [
              'Examiner votre demande et vérifier que nous pouvons y répondre',
              'Vous contacter par le moyen choisi pour confirmer les détails, les documents nécessaires, notre disponibilité et le prix',
              'Réaliser le service convenu et vous en remettre le résultat',
              'Assurer le suivi de votre demande : questions, ajustements et échanges après la livraison',
              'Répondre aux messages envoyés via le formulaire de contact',
              'Respecter nos obligations légales',
            ],
          },
          'Nous ne vendons pas vos données et ne les louons à personne. Nous ne vous envoyons pas de messages promotionnels sans votre consentement préalable.',
        ],
      },
      {
        id: 'legal-basis',
        title: 'Base légale du traitement',
        body: [
          'Nous traitons vos données conformément à la loi n° 18-07 du 10 juin 2018 relative à la protection des personnes physiques dans le traitement des données à caractère personnel.',
          'Selon les cas, ce traitement repose sur :',
          {
            list: [
              'Votre consentement, exprimé notamment en cochant la case prévue dans le formulaire de demande',
              "Les mesures prises à votre demande avant de convenir d'un service, puis la réalisation de ce service",
              'Le respect de nos obligations légales',
            ],
          },
          'Lorsque le traitement repose sur votre consentement, vous pouvez le retirer à tout moment. Ce retrait ne remet pas en cause les traitements déjà effectués, mais il peut nous empêcher de poursuivre un service en cours.',
        ],
      },
      {
        id: 'never-requested',
        title: 'Ce que nous ne vous demanderons jamais',
        body: [
          'Que ce soit sur le site, par WhatsApp, par téléphone ou par e-mail, DigiOne Agency ne vous demandera jamais :',
          {
            list: [
              'Vos mots de passe, quel que soit le compte concerné',
              'Vos codes PIN',
              'Vos codes bancaires',
              'Les codes de vérification à usage unique reçus par SMS, par e-mail ou dans une application',
            ],
          },
          "Si quelqu'un vous les demande en se présentant comme DigiOne, ne communiquez rien et prévenez-nous.",
          "Nous vous demandons également de n'envoyer que les documents nécessaires à votre demande. En cas de doute, demandez-nous d'abord quelles pièces sont réellement utiles.",
        ],
      },
      {
        id: 'who-can-access',
        title: 'Qui peut accéder à vos données ?',
        body: [
          "Vos données ne sont accessibles qu'aux destinataires suivants, et uniquement dans la mesure nécessaire :",
          {
            list: [
              "Les membres autorisés de l'équipe DigiOne",
              'Nos prestataires techniques (hébergement du site, base de données, messagerie), qui agissent pour le compte de DigiOne',
              'Les autorités publiques, uniquement lorsque la loi nous oblige à leur communiquer certaines informations',
            ],
          },
          "Selon la configuration du site, votre demande nous parvient de l'une des deux façons suivantes :",
          {
            list: [
              "Si le stockage en ligne est activé, elle est enregistrée dans une base de données exploitée par un prestataire technique agissant pour notre compte. Seul le personnel autorisé de DigiOne peut la consulter, depuis un espace d'administration protégé par une authentification.",
              'Sinon, le formulaire prépare un message WhatsApp que vous envoyez vous-même.',
            ],
          },
          'WhatsApp est un service tiers, soumis à sa propre politique de confidentialité : lorsque vous nous écrivez par WhatsApp, vos messages et vos documents transitent par ce service.',
        ],
      },
      {
        id: 'retention',
        title: 'Durée de conservation',
        body: [
          'Nous conservons vos données uniquement le temps nécessaire au traitement de votre demande et à son suivi.',
          'Elles sont ensuite supprimées ou anonymisées, sauf si une obligation légale nous impose de les conserver plus longtemps.',
          'Vous pouvez aussi demander la suppression de vos données plus tôt, dans les conditions prévues par la loi (voir « Vos droits »). Pensez à conserver vous-même une copie des documents et des livrables importants.',
        ],
      },
      {
        id: 'security',
        title: 'Sécurité',
        body: [
          "Nous prenons des mesures raisonnables pour protéger vos données contre la perte, l'accès non autorisé, la divulgation ou la modification. L'accès aux demandes enregistrées en ligne est notamment réservé au personnel autorisé et protégé par une authentification.",
          "Toutefois, aucune transmission sur Internet ni aucun système de stockage n'est totalement sûr. Nous ne pouvons donc pas garantir une sécurité absolue, mais nous nous efforçons de protéger au mieux les informations que vous nous confiez.",
        ],
      },
      {
        id: 'your-rights',
        title: 'Vos droits',
        body: [
          'Conformément à la loi n° 18-07, vous disposez notamment des droits suivants :',
          {
            list: [
              "Le droit à l'information : savoir comment vos données sont traitées",
              "Le droit d'accès : savoir si nous traitons des données vous concernant et en obtenir communication",
              'Le droit de rectification : faire corriger ou compléter des données inexactes ou incomplètes',
              "Le droit d'opposition : vous opposer, pour des motifs légitimes, au traitement de vos données",
              "La possibilité de demander la suppression de vos données ou de retirer votre consentement, lorsque cela s'applique",
            ],
          },
          "Pour exercer ces droits, contactez-nous à l'aide des coordonnées indiquées sur notre page Contact. Afin de protéger vos données, nous pourrons vous demander de confirmer que la demande émane bien de vous.",
          "Si vous estimez que vos droits ne sont pas respectés, vous pouvez également saisir l'Autorité nationale de protection des données à caractère personnel (ANPDP).",
        ],
      },
      {
        id: 'cookies',
        title: 'Cookies et stockage local',
        body: [
          "Notre site n'utilise ni cookies publicitaires, ni cookies ou traceurs de mesure d'audience.",
          "Il enregistre seulement, dans le stockage local de votre navigateur, la langue que vous avez choisie, afin d'afficher le site dans cette langue lors de vos prochaines visites. Cette information reste sur votre appareil et vous pouvez l'effacer depuis les réglages de votre navigateur.",
          "Les membres de l'équipe DigiOne qui se connectent à l'espace d'administration disposent d'une session d'authentification enregistrée dans leur navigateur. Cela ne concerne pas les visiteurs du site.",
          'Si vous ouvrez WhatsApp depuis notre site, ce service applique ses propres règles en matière de cookies et de données.',
        ],
      },
      {
        id: 'minors',
        title: 'Mineurs',
        body: [
          "Lorsqu'une demande concerne une personne mineure, elle doit être faite par l'un de ses parents ou par son tuteur légal, qui nous transmet les informations et les documents nécessaires et reste notre interlocuteur tout au long du service.",
          "Si vous pensez qu'un mineur nous a transmis des données sans l'accord de ses parents ou de son tuteur, contactez-nous afin que nous puissions examiner la situation.",
        ],
      },
      {
        id: 'changes',
        title: 'Modifications de cette politique',
        body: [
          "Nous pouvons mettre à jour cette politique, par exemple pour tenir compte d'une évolution de nos services, du fonctionnement du site ou de la réglementation. La version en vigueur est celle publiée sur cette page, avec sa date de dernière mise à jour.",
        ],
      },
      {
        id: 'contact',
        title: 'Nous contacter',
        body: [
          "Pour toute question sur cette politique ou sur l'utilisation de vos données, ou pour exercer vos droits, contactez-nous à l'aide des coordonnées indiquées sur notre page Contact.",
        ],
      },
    ],
  },

  terms: {
    title: 'Conditions générales',
    description: "Les règles d'utilisation du site et des services DigiOne Agency : demandes, devis, prix, délais, engagements de chacun et limites de responsabilité.",
    updated: '2026-11-26',
    intro: [
      'Ces conditions générales expliquent comment fonctionne DigiOne Agency, ce que vous pouvez attendre de nous et ce que nous attendons de vous lorsque vous utilisez notre site ou faites appel à nos services.',
      "Nous les avons voulues aussi claires que possible. Si un point vous semble flou, n'hésitez pas à nous poser la question avant d'envoyer votre demande.",
    ],
    sections: [
      {
        id: 'purpose',
        title: 'Objet et acceptation',
        body: [
          "Ces conditions s'appliquent à l'utilisation du site DigiOne Agency et à tous les services que nous proposons, que vous nous contactiez via le formulaire du site, par WhatsApp ou par un autre moyen.",
          "En utilisant le site ou en nous adressant une demande, vous acceptez ces conditions. Si vous ne les acceptez pas, nous vous invitons à n'utiliser ni le site ni nos services.",
          "Les éléments précisés dans le devis d'un service (contenu, prix, délai, révisions, annulation…) complètent ces conditions générales. En cas de différence, le devis que vous avez accepté prévaut pour le service concerné.",
        ],
      },
      {
        id: 'about-digione',
        title: 'Qui est DigiOne Agency ?',
        body: [
          "DigiOne Agency est un service indépendant d'assistance en ligne basé en Algérie. Nous vous aidons à préparer et à mener à bien vos démarches administratives, académiques et professionnelles, vos projets de visa et de voyage, ainsi que vos besoins en design graphique et en solutions digitales.",
          "Pour lever toute ambiguïté, DigiOne Agency n'est pas :",
          {
            list: [
              'Une administration publique',
              'Une ambassade ou un consulat',
              'Un centre de dépôt des demandes de visa',
              "Une autorité d'immigration",
              'Une université',
              'Un assureur',
              'Un employeur',
            ],
          },
          "Nous ne disposons d'aucun accès privilégié auprès de ces organismes : nous ne pouvons ni accélérer leurs procédures ni influencer leurs décisions. Notre rôle est de vous accompagner et de préparer vos démarches avec soin.",
        ],
      },
      {
        id: 'services',
        title: 'Nos services',
        body: [
          'Les descriptions de services présentées sur le site sont fournies à titre informatif. Elles indiquent ce que nous proposons habituellement, mais ne constituent pas un engagement ferme.',
          'Le périmètre exact de chaque prestation (ce qui est inclus, les informations et documents à fournir, le résultat attendu) est confirmé avec vous pour chaque demande, avant le début du travail.',
        ],
      },
      {
        id: 'requests-and-quotes',
        title: 'Demandes et devis',
        body: [
          "Vous pouvez nous adresser une demande via le formulaire du site ou par WhatsApp. L'envoi d'une demande n'engage ni vous ni DigiOne : il nous permet simplement de comprendre votre besoin.",
          'Après examen de votre demande, nous vous contactons pour confirmer avec vous :',
          {
            list: [
              'Les détails de votre besoin',
              'Les informations et documents nécessaires',
              'Notre disponibilité',
              'Le prix',
              'Le délai estimé',
              'Ce qui vous sera remis (les livrables)',
            ],
          },
          "Ces éléments constituent le devis. Le travail ne commence qu'après votre acceptation du devis ; jusque-là, vous restez libre de ne pas donner suite.",
          'DigiOne peut refuser une demande, par exemple si elle ne correspond pas à nos services, si nous ne sommes pas disponibles ou si elle est contraire à ces conditions ou à la loi. Dans ce cas, nous vous en informons.',
        ],
      },
      {
        id: 'prices-and-payment',
        title: 'Prix et paiement',
        body: [
          'Le prix de chaque service vous est communiqué avant le début du travail. Les prix éventuellement affichés sur le site sont indicatifs : le prix applicable est celui du devis que vous acceptez.',
          'Les modalités de paiement (montant, échéances et moyens de paiement acceptés) sont précisées dans le devis.',
          "Si votre démarche implique des frais à régler à un organisme ou à un prestataire tiers (frais officiels, billets, hébergement, assurance…), le devis précise s'ils sont compris ou non dans le prix.",
          'Aucun coût supplémentaire ne peut vous être facturé sans votre accord préalable.',
        ],
      },
      {
        id: 'customer-obligations',
        title: 'Vos engagements',
        body: [
          'Pour que nous puissions vous aider dans de bonnes conditions, vous vous engagez à :',
          {
            list: [
              'Fournir des informations exactes, complètes et à jour',
              'Transmettre uniquement des documents authentiques',
              'Disposer des droits nécessaires sur les contenus que vous nous confiez (textes, photos, logos, documents…)',
              'Répondre à nos questions et fournir les éléments demandés dans des délais raisonnables',
              'Garder le contrôle de vos comptes en ligne (messagerie, plateformes, réseaux sociaux…)',
              'Ne jamais communiquer vos mots de passe, codes PIN, codes bancaires ou codes de vérification à usage unique, ni à nous ni à qui que ce soit',
              'Relire et valider les informations et documents soumis en votre nom',
            ],
          },
          "Vous restez responsable de l'exactitude des informations que vous fournissez et du contenu que vous validez.",
        ],
      },
      {
        id: 'timelines',
        title: 'Délais',
        body: [
          'Les délais que nous vous indiquons sont des estimations. Ils dépendent notamment de la complexité de votre demande et de la rapidité avec laquelle vous nous transmettez les réponses et les documents demandés.',
          'Nous faisons de notre mieux pour les respecter et nous vous prévenons si un retard est à prévoir.',
          "Les délais propres aux institutions, aux plateformes et aux autres tiers (traitement d'un dossier, disponibilité des rendez-vous, réponse d'une université ou d'un employeur…) ne dépendent pas de DigiOne.",
        ],
      },
      {
        id: 'no-guarantee',
        title: 'Absence de garantie de résultat',
        body: [
          'Nous réalisons nos services avec sérieux et avec soin, mais certaines décisions ne nous appartiennent pas. DigiOne ne garantit notamment pas :',
          {
            list: [
              "L'obtention d'un visa",
              "L'admission dans un établissement d'enseignement",
              "L'obtention d'une bourse",
              "Une offre d'emploi ou une convocation à un entretien",
              "La disponibilité d'un rendez-vous",
              'Une décision administrative favorable',
              'Un positionnement dans les moteurs de recherche',
              'Un niveau de ventes',
            ],
          },
          "Ces décisions appartiennent exclusivement aux institutions et aux tiers concernés (ambassades, consulats, administrations, universités, employeurs, plateformes…). Le prix d'un service rémunère le travail réalisé par DigiOne, et non le résultat de ces décisions.",
        ],
      },
      {
        id: 'academic-integrity',
        title: 'Intégrité académique',
        body: [
          "Nos services destinés aux étudiants et aux chercheurs se limitent à la mise en forme, à la présentation, à la préparation de documents et à l'accompagnement dans les candidatures et les démarches administratives.",
          "DigiOne ne rédige pas de thèses, de mémoires, de devoirs ni aucun autre travail universitaire destiné à être présenté ou évalué comme le vôtre. Le contenu de vos travaux reste le vôtre : vous en êtes l'auteur et vous en assumez la responsabilité.",
          'Toute demande contraire à ces principes est refusée.',
        ],
      },
      {
        id: 'prohibited-requests',
        title: 'Demandes interdites',
        body: [
          'Nous refusons toute demande qui implique, directement ou indirectement :',
          {
            list: [
              'Des documents faux ou falsifiés',
              'Des informations fausses ou trompeuses',
              'Une fraude ou une tentative de fraude',
              "L'usurpation de l'identité d'une autre personne",
              'Un contenu illégal',
              "Une atteinte aux droits d'autrui (droit d'auteur, marques, droit à l'image, vie privée…)",
              "Une fraude académique, comme le plagiat ou la réalisation d'un travail à la place de l'étudiant",
            ],
          },
          "Si nous constatons en cours de service qu'une demande relève de l'une de ces situations, nous pouvons y mettre fin à tout moment.",
        ],
      },
      {
        id: 'intellectual-property',
        title: 'Propriété intellectuelle',
        body: [
          'Sauf mention contraire, les contenus du site (textes, visuels, logo, mise en page…) appartiennent à DigiOne Agency. Vous ne pouvez pas les reproduire ni les réutiliser sans notre autorisation.',
          "La propriété des livrables (logos, visuels, sites web, documents…) et les droits d'utilisation qui s'y rattachent sont précisés dans le devis de chaque service.",
          'Lorsque vous nous confiez des contenus, vous garantissez avoir le droit de les utiliser et de nous les transmettre. Nous les utilisons uniquement pour réaliser le service demandé.',
        ],
      },
      {
        id: 'revisions-and-cancellation',
        title: 'Révisions, annulation et remboursement',
        body: [
          "Le devis de chaque service précise le nombre de révisions incluses, les conditions d'annulation et, le cas échéant, les conditions de remboursement.",
          "Une demande de modification qui dépasse le périmètre convenu n'est pas une révision : elle peut faire l'objet d'un nouveau devis.",
          "Si nous ne sommes pas en mesure de mener une demande à bien, nous vous en informons rapidement, nous vous en expliquons la raison et, lorsque c'est possible, nous vous proposons une solution alternative.",
        ],
      },
      {
        id: 'liability',
        title: 'Responsabilité',
        body: [
          'DigiOne réalise ses services avec soin, sur la base des informations et des documents que vous lui fournissez.',
          "Dans les limites autorisées par la loi, DigiOne n'est pas responsable :",
          {
            list: [
              'Des décisions prises par les administrations, ambassades, consulats, universités, employeurs, plateformes ou autres tiers',
              'Des pannes, interruptions ou dysfonctionnements des plateformes et services tiers',
              "Des conséquences d'informations ou de documents inexacts, incomplets ou non authentiques que vous avez fournis",
              'Des retards imputables à des tiers',
            ],
          },
          "Ces limites ne s'appliquent pas lorsque la loi interdit de limiter ou d'exclure la responsabilité.",
        ],
      },
      {
        id: 'personal-data',
        title: 'Données personnelles',
        body: [
          'Les informations et documents que vous nous confiez sont traités conformément à notre Politique de confidentialité, qui explique quelles données nous collectons, pourquoi, qui peut y accéder et comment exercer vos droits.',
          'Rappel : DigiOne ne vous demandera jamais vos mots de passe, codes PIN, codes bancaires ou codes de vérification à usage unique.',
        ],
      },
      {
        id: 'changes',
        title: 'Modification des conditions',
        body: [
          "Nous pouvons modifier ces conditions générales, par exemple pour tenir compte de l'évolution de nos services ou de la réglementation. La version en vigueur est celle publiée sur cette page, avec sa date de dernière mise à jour.",
          'Pour un service donné, les conditions applicables sont celles en vigueur au moment où vous acceptez son devis.',
        ],
      },
      {
        id: 'governing-law',
        title: 'Droit applicable et litiges',
        body: [
          'Ces conditions générales sont régies par le droit algérien.',
          "En cas de désaccord, contactez-nous d'abord : nous chercherons ensemble une solution amiable. À défaut d'accord, le litige pourra être porté devant les juridictions algériennes compétentes.",
        ],
      },
      {
        id: 'contact',
        title: 'Nous contacter',
        body: [
          "Pour toute question sur ces conditions, sur une demande en cours ou sur un devis, contactez-nous à l'aide des coordonnées indiquées sur notre page Contact.",
        ],
      },
    ],
  },
};

export default legal;
