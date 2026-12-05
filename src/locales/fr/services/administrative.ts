import type { CategoryLocale } from '../../../data/types';

const content: CategoryLocale<'administrative'> = {
  category: {
    title: 'Démarches administratives',
    shortTitle: 'Administratif',
    tagline: 'Démarches en ligne, inscriptions, rendez-vous, formulaires et documents : un accompagnement clair, pas à pas.',
    intro: [
      "Demandes de documents, inscriptions, prises de rendez-vous, formulaires à remplir, fichiers à déposer : de plus en plus de démarches se font en ligne. C'est pratique, mais cela demande du temps, de l'attention et une certaine aisance avec le numérique. DigiOne vous accompagne à distance pour avancer avec méthode et comprendre chaque étape.",
      'Vous nous décrivez votre besoin via le formulaire du site ou sur WhatsApp. Nous étudions votre demande, puis nous vous contactons pour confirmer les détails, les pièces nécessaires, notre disponibilité et le tarif. Nous réalisons ensuite la prestation et vous remettons le résultat, en vous laissant toujours le contrôle de vos comptes en ligne.',
    ],
    highlights: [
      {
        title: 'Tout se fait à distance',
        text: "Formulaire du site ou WhatsApp : vous nous contactez d'où vous êtes, et nous avançons ensemble, étape par étape.",
      },
      {
        title: 'Vos comptes restent à vous',
        text: 'Vous créez vos comptes et vous vous connectez vous-même. Nous ne demandons jamais vos mots de passe ni vos codes de vérification.',
      },
      {
        title: "Une vérification avant l'envoi",
        text: 'Nous relisons avec vous les informations saisies et contrôlons vos fichiers (format, lisibilité, poids) avant toute soumission.',
      },
    ],
    notice: {
      title: 'Notre rôle et ses limites',
      text: "DigiOne est un service d'assistance indépendant : nous ne sommes pas une administration publique et ne disposons d'aucun accès privilégié. Nous ne délivrons aucun document officiel, et les décisions appartiennent toujours aux institutions compétentes. Nous ne demandons jamais vos mots de passe, codes PIN, codes bancaires ou codes de vérification, ni d'autres informations que celles nécessaires à votre démarche. Nous travaillons uniquement avec des documents authentiques et des informations exactes.",
    },
    faqs: [
      {
        q: 'Êtes-vous un organisme officiel ?',
        a: "Non. DigiOne est un service d'assistance indépendant, sans aucun accès privilégié auprès des administrations. Nous vous aidons à préparer et à effectuer vos démarches, mais seul l'organisme concerné prend les décisions.",
      },
      {
        q: 'Comment se déroule une demande ?',
        a: 'Vous nous écrivez via le formulaire du site ou sur WhatsApp. Nous étudions votre demande, puis nous vous recontactons pour confirmer les détails, les pièces, notre disponibilité et le tarif, avant de réaliser la prestation et de vous livrer le résultat.',
      },
      {
        q: 'Devez-vous accéder à mes comptes en ligne ?',
        a: 'Non. Vous créez vos comptes et vous vous connectez vous-même. Nous vous guidons et préparons les informations, sans jamais demander vos mots de passe ni les codes reçus par SMS ou par e-mail.',
      },
      {
        q: 'Pouvez-vous garantir le résultat de ma démarche ?',
        a: "Non. Nous soignons la préparation et vérifions la cohérence de votre dossier avec les consignes disponibles, mais l'acceptation, les délais et les décisions dépendent uniquement de l'organisme concerné.",
      },
    ],
    seo: {
      title: 'Aide aux démarches administratives en ligne en Algérie',
      description:
        'Démarches en ligne, inscriptions, rendez-vous, formulaires, documents et PDF : DigiOne vous accompagne pas à pas, à distance, partout en Algérie.',
    },
  },

  services: {
    'admin-online-procedures': {
      title: 'Démarches administratives en ligne',
      summary:
        "Réalisez vos démarches administratives en ligne avec méthode : nous vérifions les pièces, vous guidons pas à pas et relisons tout avant l'envoi.",
      description: [
        "En Algérie comme ailleurs, de nombreux organismes proposent désormais leurs services en ligne : demandes de documents ou de certificats, dépôts de dossiers, suivi de procédures. Encore faut-il trouver le bon service, comprendre ce qui est demandé et préparer les bonnes pièces. DigiOne vous aide à faire le point avant de commencer, puis vous accompagne à chaque étape.",
        "Nous travaillons à partir des informations et des documents que vous nous transmettez, et nous vous expliquons chaque action en termes simples. Lorsque la démarche passe par un compte personnel, c'est vous qui vous connectez : nous vous guidons sans jamais demander vos mots de passe ni vos codes. La décision finale appartient toujours à l'organisme concerné.",
      ],
      audience: [
        'Particuliers peu familiers avec les services en ligne',
        'Étudiants et jeunes diplômés',
        "Demandeurs d'emploi",
        'Professionnels et entrepreneurs qui manquent de temps',
        'Personnes qui aident un proche dans ses démarches',
      ],
      deliverables: [
        'Identification de la démarche et du service en ligne adaptés à votre besoin',
        "Liste des pièces et informations à préparer, établie d'après les consignes officielles disponibles",
        'Vérification de vos fichiers avant dépôt : lisibilité, format, poids',
        "Saisie accompagnée ou guidage pas à pas jusqu'à l'envoi de la demande",
        'Relecture complète des informations avant validation',
        'Explications pour suivre votre demande et préparer les étapes suivantes',
      ],
      requirements: [
        "La démarche que vous souhaitez effectuer et l'organisme concerné",
        'Les informations personnelles demandées par le service en ligne, selon la démarche',
        'Les justificatifs nécessaires, numérisés lisiblement (la liste exacte est confirmée avec vous)',
        "Si la plateforme l'exige, un compte personnel que vous créez et utilisez vous-même",
        'Une adresse e-mail ou un numéro de téléphone actifs, si le service en ligne le demande',
      ],
      process: [
        {
          title: 'Votre demande',
          text: 'Vous nous décrivez la démarche à effectuer via le formulaire du site ou sur WhatsApp.',
        },
        {
          title: 'Étude et confirmation',
          text: "Nous vérifions ce que demande l'organisme, puis confirmons avec vous les pièces à prévoir, notre disponibilité et le tarif.",
        },
        {
          title: 'Préparation du dossier',
          text: "Nous contrôlons vos informations et vos fichiers pour qu'ils correspondent aux consignes du service en ligne.",
        },
        {
          title: 'Démarche accompagnée',
          text: "Nous effectuons la saisie avec vous ou vous guidons pas à pas, et vous validez avant l'envoi.",
        },
        {
          title: 'Suivi et conseils',
          text: "Vous recevez un récapitulatif de ce qui a été fait et des explications pour suivre l'avancement de votre demande.",
        },
      ],
      timing:
        "Notre délai de traitement dépend de la démarche, de sa complexité et de la disponibilité de vos pièces ; il vous est communiqué lors de la confirmation de votre demande. Les délais de réponse de l'organisme concerné ne dépendent pas de DigiOne.",
      notice:
        "DigiOne n'est pas une administration et ne délivre aucun document officiel. Si l'organisme demande un paiement en ligne, vous l'effectuez vous-même : nous ne demandons jamais vos codes ni vos informations bancaires.",
      faqs: [
        {
          q: 'Pouvez-vous faire la démarche à ma place ?',
          a: "Nous pouvons préparer les informations, effectuer la saisie avec vous et tout vérifier, mais vous gardez la main sur vos comptes et validez l'envoi. Certaines démarches exigent aussi une action personnelle, comme une confirmation par code ou un déplacement : nous vous le signalons dès le départ.",
        },
        {
          q: 'Comment savoir quelles pièces fournir ?',
          a: "Nous nous appuyons sur les consignes publiées par l'organisme concerné et vous confirmons la liste avant de commencer. En cas de doute, ce sont toujours les exigences officielles qui font foi.",
        },
        {
          q: 'Ma demande sera-t-elle acceptée ?',
          a: "Nous ne pouvons pas le garantir : l'examen de la demande et la décision relèvent uniquement de l'organisme. Notre rôle est de vous aider à déposer un dossier complet et cohérent.",
        },
      ],
      keywords: [
        'démarches administratives en ligne',
        'démarche en ligne algérie',
        'services publics en ligne',
        'e-services',
        'e-administration',
        'demande de document en ligne',
        'certificat en ligne',
        'aide administrative',
        'assistance administrative',
        'online administrative procedures',
      ],
    },

    'admin-online-registration': {
      title: 'Inscriptions en ligne',
      summary:
        'Concours, formation, examen ou dispositif public : nous vous aidons à préparer et à compléter votre inscription en ligne, étape par étape.',
      description: [
        "Concours, programmes de formation, examens, dispositifs publics ou services numériques : de nombreuses inscriptions se font aujourd'hui sur internet. Les conditions sont parfois longues à lire, les fichiers doivent respecter des formats précis et les périodes d'inscription sont souvent limitées. DigiOne vous aide à vous organiser pour aborder l'inscription dans de bonnes conditions.",
        "Idéalement avant l'ouverture des inscriptions, nous lisons avec vous les conditions de participation, listons les informations à saisir et préparons vos fichiers aux formats demandés. Vous créez votre compte et vous vous connectez vous-même ; nous vous guidons jusqu'à la validation. L'éligibilité et l'acceptation de votre candidature restent décidées par l'organisme.",
      ],
      audience: [
        'Candidats à un concours ou à un examen',
        'Étudiants et jeunes diplômés',
        "Demandeurs d'emploi visant une formation ou un dispositif public",
        'Professionnels en formation continue ou en reconversion',
        "Personnes peu à l'aise avec les inscriptions sur internet",
      ],
      deliverables: [
        "Lecture commentée des conditions de participation et des consignes d'inscription",
        "Liste des informations et des pièces à préparer, selon l'avis ou le programme",
        'Préparation de vos fichiers aux formats et tailles demandés (PDF, photo, scans)',
        'Guidage pendant la création de votre compte et le remplissage du dossier en ligne',
        'Relecture complète avant la validation finale',
        "Conseils pour conserver le récapitulatif d'inscription, s'il en existe un, et suivre la suite",
      ],
      requirements: [
        "L'intitulé de l'avis, de l'appel ou du programme visé, ou son lien officiel",
        'Vos informations personnelles et, selon le cas, votre parcours scolaire ou professionnel',
        "Les justificatifs exigés par l'organisme, numérisés lisiblement (la liste exacte est confirmée avec vous)",
        'Une adresse e-mail et un numéro de téléphone que vous consultez régulièrement',
        "Les dates d'ouverture et de clôture des inscriptions, si vous les connaissez",
      ],
      process: [
        {
          title: 'Votre demande',
          text: "Vous nous indiquez l'inscription visée, si possible avec l'avis ou le lien officiel, via le formulaire ou WhatsApp.",
        },
        {
          title: 'Étude et confirmation',
          text: 'Nous étudions les conditions et les dates annoncées, puis confirmons avec vous les pièces à réunir, notre disponibilité et le tarif.',
        },
        {
          title: 'Préparation des éléments',
          text: 'Nous organisons vos informations et mettons vos fichiers aux formats demandés.',
        },
        {
          title: 'Inscription guidée',
          text: "Vous vous connectez à votre compte et nous vous guidons jusqu'à la validation, après une relecture complète.",
        },
        {
          title: 'Récapitulatif et suite',
          text: "Nous vous aidons à conserver la confirmation d'inscription, lorsqu'elle existe, et à repérer les prochaines étapes.",
        },
      ],
      timing:
        "Notre délai dépend du nombre d'éléments à préparer et de la date limite fixée par l'organisme ; il vous est communiqué lors de la confirmation de votre demande. Contactez-nous le plus tôt possible : les dates d'inscription et les éventuels incidents de la plateforme ne dépendent pas de DigiOne.",
      notice:
        "Les conditions d'éligibilité, les dates et la sélection des candidats relèvent exclusivement de l'organisme. Nous ne pouvons ni inscrire un dossier après la clôture, ni contourner les règles de la plateforme.",
      faqs: [
        {
          q: 'Pouvez-vous créer mon compte à ma place ?',
          a: 'Le compte doit rester le vôtre : vous le créez et choisissez vous-même votre mot de passe, avec nos indications si besoin. Nous ne demandons jamais vos identifiants ni les codes de vérification que vous recevez.',
        },
        {
          q: 'Que faire si la date limite approche ?',
          a: "Contactez-nous au plus tôt en précisant la date de clôture. Nous vous dirons honnêtement s'il est possible de vous accompagner à temps, sans pouvoir garantir le bon fonctionnement de la plateforme en période d'affluence.",
        },
        {
          q: "M'aidez-vous à vérifier si je suis éligible ?",
          a: "Nous pouvons lire avec vous les conditions publiées et repérer les points à vérifier. L'appréciation finale de votre éligibilité appartient toutefois à l'organisme.",
        },
      ],
      keywords: [
        'inscription en ligne',
        'inscription concours',
        'inscription formation',
        'inscription examen',
        'dispositif public',
        'dossier de candidature en ligne',
        'création de compte',
        "plateforme d'inscription",
        'aide inscription algérie',
        'online registration',
      ],
    },

    'admin-appointment-booking': {
      title: 'Prise de rendez-vous en ligne',
      summary:
        'Nous vous accompagnons dans la prise de rendez-vous en ligne auprès des services administratifs, sur le système officiel et selon les créneaux ouverts.',
      description: [
        "Pour de nombreux services administratifs, un rendez-vous doit désormais être réservé en ligne avant le passage au guichet. Trouver la bonne rubrique, choisir le bon motif et remplir correctement le formulaire de réservation n'est pas toujours évident. DigiOne vous accompagne pour effectuer cette réservation sur le système officiel, en préparant à l'avance les informations demandées.",
        "Les créneaux sont ouverts et attribués uniquement par l'organisme : nous ne pouvons ni en créer ni en garantir. Si la réservation passe par un compte personnel, vous vous connectez vous-même et gardez le contrôle de votre compte. Ce service concerne les rendez-vous administratifs ; pour un rendez-vous de visa, consultez notre service dédié.",
      ],
      audience: [
        "Particuliers ayant besoin d'un rendez-vous auprès d'un service administratif",
        "Personnes peu à l'aise avec les systèmes de réservation en ligne",
        'Professionnels qui manquent de temps',
        'Proches qui accompagnent une personne âgée dans ses démarches',
      ],
      deliverables: [
        'Identification du système de réservation officiel et du motif de rendez-vous adapté',
        'Préparation des informations demandées pour la réservation',
        'Accompagnement pendant la consultation des créneaux et la réservation',
        'Vérification des informations saisies avant confirmation',
        "Aide pour enregistrer ou imprimer la confirmation de rendez-vous, lorsqu'elle est délivrée",
        "Rappel des pièces à apporter, d'après les indications de l'organisme",
      ],
      requirements: [
        "Le service ou l'organisme concerné et le motif du rendez-vous",
        "Les informations personnelles demandées par le formulaire de réservation, selon l'organisme (liste confirmée avec vous)",
        'Vos préférences de date et de lieu, si le système propose un choix',
        'Si la réservation se fait depuis un compte, un compte personnel que vous utilisez vous-même',
        'Une adresse e-mail ou un numéro de téléphone actifs pour recevoir la confirmation, le cas échéant',
      ],
      process: [
        {
          title: 'Votre demande',
          text: 'Vous nous précisez le service concerné, le motif du rendez-vous et vos disponibilités, via le formulaire ou WhatsApp.',
        },
        {
          title: 'Étude et confirmation',
          text: 'Nous identifions le système de réservation officiel et confirmons avec vous les informations nécessaires, notre disponibilité et le tarif.',
        },
        {
          title: 'Réservation accompagnée',
          text: 'Nous consultons avec vous les créneaux ouverts et vous guidons dans la réservation, depuis votre compte si nécessaire.',
        },
        {
          title: 'Vérification avant validation',
          text: 'Nous relisons les informations avec vous avant que vous ne confirmiez vous-même le rendez-vous.',
        },
        {
          title: 'Confirmation et rappel',
          text: "Vous conservez la confirmation lorsqu'elle est délivrée, et nous vous rappelons les pièces à prévoir selon les indications de l'organisme.",
        },
      ],
      timing:
        "Le temps nécessaire dépend surtout des créneaux ouverts par l'organisme, que DigiOne ne maîtrise pas. Notre propre délai d'intervention vous est indiqué lors de la confirmation de votre demande.",
      notice:
        "Aucun créneau n'est garanti : les disponibilités dépendent uniquement de l'organisme concerné. Nous passons exclusivement par le système de réservation officiel, dans le respect de ses règles.",
      faqs: [
        {
          q: "Que se passe-t-il s'il n'y a aucun créneau disponible ?",
          a: "Nous ne pouvons pas créer de disponibilité ni passer par un autre canal. Nous pouvons en revanche convenir avec vous d'une nouvelle consultation du système officiel, sans garantie de résultat.",
        },
        {
          q: 'Prenez-vous aussi les rendez-vous de visa ?',
          a: "Pas dans ce service. Les rendez-vous de visa font l'objet d'un service dédié, avec ses propres conditions, dans notre rubrique consacrée au visa et au voyage.",
        },
        {
          q: 'Dois-je vous donner accès à mon compte ?',
          a: 'Non. Vous vous connectez vous-même et nous vous guidons. Nous ne demandons jamais vos mots de passe ni les codes de confirmation reçus par SMS ou par e-mail.',
        },
      ],
      keywords: [
        'prise de rendez-vous en ligne',
        'rendez-vous administratif',
        'réserver un rendez-vous',
        'rdv en ligne',
        'rendez-vous en ligne algérie',
        'système de réservation',
        'créneau de rendez-vous',
        'appointment booking',
        'online appointment',
      ],
    },

    'admin-online-forms': {
      title: 'Aide aux formulaires en ligne',
      summary:
        'Comprenez, remplissez et vérifiez vos formulaires en ligne avec notre aide, à partir de vos informations, et validez vous-même avant tout envoi.',
      description: [
        'Un formulaire en ligne peut sembler simple, mais un champ mal compris, une date au mauvais format ou un fichier refusé suffisent parfois à bloquer une démarche. DigiOne vous aide à comprendre chaque rubrique, à repérer les champs obligatoires et à saisir les bonnes informations, au bon endroit.',
        "Nous travaillons uniquement à partir des informations que vous nous fournissez, sans rien inventer ni modifier. Avant toute soumission, nous relisons l'ensemble avec vous et c'est vous qui validez l'envoi. Lorsque le formulaire se trouve dans votre espace personnel, vous vous connectez vous-même : nous ne demandons jamais vos mots de passe ni vos codes de vérification.",
      ],
      audience: [
        "Personnes qui hésitent sur certains champs d'un formulaire",
        "Étudiants et demandeurs d'emploi",
        'Professionnels et petites entreprises',
        "Personnes moins à l'aise avec la langue du formulaire",
      ],
      deliverables: [
        'Explication des rubriques et des termes du formulaire',
        'Liste des informations et des pièces à réunir avant de commencer',
        'Saisie ou guidage de la saisie, à partir des informations que vous fournissez',
        'Contrôle de cohérence : dates, orthographe des noms, champs obligatoires',
        'Préparation des pièces jointes au format et à la taille demandés',
        'Relecture finale avec vous avant validation',
      ],
      requirements: [
        'Le lien du formulaire ou le nom de la démarche concernée',
        'Les informations à saisir, exactes et à jour, selon le formulaire',
        'Les pièces justificatives éventuellement demandées, numérisées lisiblement (la liste exacte est confirmée avec vous)',
        "Les consignes de l'organisme, si vous en disposez (notice, guide, conditions)",
        "Votre disponibilité pour relire et valider avant l'envoi",
      ],
      process: [
        {
          title: 'Votre demande',
          text: 'Vous nous envoyez le lien ou le nom du formulaire via le site ou WhatsApp, avec une brève description de votre situation.',
        },
        {
          title: 'Étude et confirmation',
          text: 'Nous examinons le formulaire, puis confirmons avec vous les informations à réunir, notre disponibilité et le tarif.',
        },
        {
          title: 'Remplissage accompagné',
          text: 'Nous remplissons le formulaire avec vous ou vous guidons champ par champ, à partir de vos informations.',
        },
        {
          title: 'Relecture et validation',
          text: "Nous vérifions l'ensemble avec vous, puis vous validez vous-même avant la soumission.",
        },
        {
          title: "Après l'envoi",
          text: 'Nous vous aidons à conserver une copie ou un récapitulatif, lorsque la plateforme en propose un.',
        },
      ],
      timing:
        "Notre délai dépend de la longueur du formulaire, du nombre de pièces à joindre et de la rapidité avec laquelle les informations nous parviennent ; il vous est précisé lors de la confirmation de votre demande. Le traitement du formulaire par l'organisme suit ensuite ses propres délais.",
      notice:
        "Vous restez responsable de l'exactitude des informations déclarées. Nous refusons toute demande impliquant de fausses informations ou des documents non authentiques.",
      faqs: [
        {
          q: 'Remplissez-vous le formulaire à ma place ?',
          a: "Nous pouvons effectuer la saisie à partir de vos informations ou vous guider pendant que vous remplissez vous-même. Dans tous les cas, vous relisez et validez avant l'envoi.",
        },
        {
          q: "Le formulaire est en arabe et je suis plus à l'aise en français (ou l'inverse) : pouvez-vous m'aider ?",
          a: 'Oui. Nous vous expliquons chaque rubrique en français ou en arabe, pour que vous sachiez exactement quoi saisir.',
        },
        {
          q: "Que faire en cas d'erreur dans un formulaire déjà envoyé ?",
          a: "Selon la plateforme, une modification peut être possible ou non. Nous vous aidons à vérifier les options prévues par l'organisme, comme une demande de correction, sans pouvoir garantir le résultat.",
        },
      ],
      keywords: [
        'formulaire en ligne',
        'remplir un formulaire',
        'aide formulaire',
        'formulaire administratif',
        'formulaire de demande',
        'remplissage formulaire algérie',
        'saisie en ligne',
        'erreur formulaire',
        'online form',
      ],
    },

    'admin-document-preparation': {
      title: 'Préparation de documents administratifs',
      summary:
        'Courriers, demandes, réclamations : nous rédigeons et mettons en forme vos documents administratifs, et organisons votre dossier avec soin.',
      description: [
        "Une demande bien formulée et un dossier bien présenté facilitent la lecture de votre démarche par son destinataire. DigiOne vous aide à rédiger et à mettre en forme vos documents : demandes, lettres adressées à une administration, réclamations, lettres d'accompagnement de dossier ou modèles de déclaration sur l'honneur. Nous pouvons aussi classer vos pièces en un dossier ordonné, selon la liste demandée par l'organisme.",
        "Nous rédigeons à partir des faits et des informations que vous nous communiquez, dans un style clair et courtois. Vous relisez, demandez des ajustements si besoin, puis signez vous-même vos documents. DigiOne ne délivre, ne modifie et ne falsifie jamais de document officiel : nous préparons uniquement vos propres écrits et l'organisation de votre dossier.",
      ],
      audience: [
        'Particuliers qui doivent écrire à une administration',
        'Personnes qui souhaitent formuler une réclamation claire',
        "Étudiants et demandeurs d'emploi qui constituent un dossier",
        'Entrepreneurs et petites entreprises',
        'Toute personne qui veut un dossier ordonné et lisible',
      ],
      deliverables: [
        'Rédaction de demandes et de lettres adressées à une administration',
        'Rédaction de réclamations claires, factuelles et courtoises',
        "Lettres d'accompagnement pour vos dossiers",
        "Modèles de déclaration sur l'honneur, à compléter et à signer par vous",
        'Mise en forme soignée, prête à imprimer ou à envoyer en PDF',
        'Classement de vos pièces en un dossier ordonné, avec sommaire si utile',
      ],
      requirements: [
        "L'objet du document et son destinataire (service ou organisme concerné)",
        'Les faits, dates et références utiles (numéro de dossier, courrier reçu…), selon le cas',
        'Les coordonnées à faire figurer sur le document',
        "Pour organiser un dossier : les pièces à classer et, si possible, la liste demandée par l'organisme",
        "Les modèles ou consignes imposés par l'organisme, s'il en existe : ils prévalent toujours",
      ],
      process: [
        {
          title: 'Votre demande',
          text: 'Vous nous présentez le document souhaité, son destinataire et votre situation, via le formulaire ou WhatsApp.',
        },
        {
          title: 'Étude et confirmation',
          text: 'Nous confirmons avec vous les informations nécessaires, le format attendu, notre disponibilité et le tarif.',
        },
        {
          title: 'Rédaction du document',
          text: 'Nous rédigeons une première version claire et structurée à partir des éléments fournis.',
        },
        {
          title: 'Relecture et ajustements',
          text: 'Vous relisez le document et nous apportons les ajustements convenus avant la version finale.',
        },
        {
          title: 'Livraison du document',
          text: 'Vous recevez le document final dans un format modifiable et en PDF, prêt à être signé et déposé par vous.',
        },
      ],
      timing:
        "Notre délai dépend du type de document, de sa longueur et du nombre de pièces à organiser ; il vous est communiqué lors de la confirmation de votre demande. La réponse de l'administration destinataire ne dépend pas de DigiOne.",
      notice:
        "DigiOne ne délivre, ne modifie et ne falsifie aucun document officiel, et refuse toute demande reposant sur de fausses informations. Nous ne fournissons pas de conseil juridique : pour un litige, un professionnel du droit reste l'interlocuteur adapté.",
      faqs: [
        {
          q: 'Pouvez-vous me fournir un document officiel, comme une attestation ?',
          a: "Non. Seul l'organisme compétent peut délivrer un document officiel. Nous pouvons en revanche rédiger la demande qui vous permettra de le solliciter.",
        },
        {
          q: "Préparez-vous des déclarations sur l'honneur ?",
          a: "Nous préparons un modèle clair, que vous complétez avec des informations exactes et signez vous-même. Si l'organisme exige une formalité supplémentaire, comme une légalisation de signature, celle-ci s'effectue auprès de l'autorité compétente.",
        },
        {
          q: 'Dans quelle langue rédigez-vous ?',
          a: "Nous rédigeons en français, en arabe ou en anglais, selon le destinataire et les usages de l'organisme.",
        },
      ],
      keywords: [
        'courrier administratif',
        'lettre administrative',
        'modèle de demande',
        'demande manuscrite',
        'lettre de réclamation',
        'réclamation administrative',
        "déclaration sur l'honneur",
        "lettre d'accompagnement",
        'constitution de dossier',
        'rédaction de courrier',
        'administrative letter',
      ],
    },

    'admin-platform-navigation': {
      title: 'Accompagnement sur les plateformes en ligne',
      summary:
        'Nous vous guidons pas à pas sur les plateformes et e-services en ligne, des menus au suivi de demande, sans que vous ayez à partager votre mot de passe.',
      description: [
        "Espaces personnels, portails de services, plateformes de suivi : chaque site a ses menus, ses rubriques et ses règles. Il est facile de s'y perdre, de ne pas retrouver une demande déjà déposée ou de rester bloqué sur un message d'erreur. DigiOne vous explique le fonctionnement de la plateforme et vous accompagne pendant que vous effectuez vous-même les manipulations.",
        "L'objectif est que vous deveniez autonome : nous expliquons chaque étape et vous laissons un récapitulatif à réutiliser. Vous vous connectez toujours vous-même ; nous ne demandons jamais vos mots de passe, vos codes PIN ni vos codes de vérification. Les pannes, les maintenances et les règles propres à la plateforme restent du ressort de son gestionnaire.",
      ],
      audience: [
        'Personnes qui découvrent les services publics en ligne',
        'Seniors et leurs proches',
        'Étudiants et candidats qui suivent un dossier en ligne',
        'Professionnels et entrepreneurs qui utilisent des portails en ligne',
      ],
      deliverables: [
        'Explication pas à pas des menus, des rubriques et des espaces personnels',
        'Accompagnement à distance pendant que vous effectuez les manipulations',
        'Aide pour retrouver et suivre une demande déjà déposée',
        "Aide face aux blocages courants : fichier refusé, champ obligatoire, message d'erreur",
        "Guidage dans la procédure officielle de récupération d'accès, sans voir vos codes",
        'Récapitulatif écrit des étapes pour vos prochaines utilisations',
      ],
      requirements: [
        "Le nom ou l'adresse de la plateforme concernée, et ce que vous souhaitez y faire",
        'Un appareil connecté (ordinateur ou smartphone) depuis lequel vous vous connectez vous-même',
        "Une description du problème rencontré, avec une capture d'écran si possible, en masquant vos informations sensibles",
        'Les références de votre demande en cours si vous souhaitez la suivre (numéro de dossier, récépissé…), selon la plateforme',
      ],
      process: [
        {
          title: 'Votre demande',
          text: 'Vous nous indiquez la plateforme concernée et ce qui vous pose difficulté, via le formulaire ou WhatsApp.',
        },
        {
          title: 'Étude et confirmation',
          text: "Nous analysons votre besoin, puis confirmons avec vous le mode d'accompagnement, notre disponibilité et le tarif.",
        },
        {
          title: 'Accompagnement guidé',
          text: 'Vous effectuez les manipulations depuis votre appareil pendant que nous vous guidons, étape par étape.',
        },
        {
          title: 'Récapitulatif des étapes',
          text: 'Nous vous envoyons un résumé des étapes et des points à retenir pour vos prochaines utilisations.',
        },
        {
          title: 'Suivi si besoin',
          text: "Si une question subsiste après l'accompagnement, nous convenons avec vous de la suite à donner.",
        },
      ],
      timing:
        "La durée de l'accompagnement dépend de la plateforme, de votre aisance avec l'outil et de la nature du problème ; notre délai d'intervention vous est indiqué lors de la confirmation de votre demande. Les pannes ou maintenances de la plateforme ne dépendent pas de DigiOne.",
      notice:
        "DigiOne n'a aucun accès privilégié aux plateformes et ne peut ni débloquer un compte, ni modifier un dossier, ni accélérer un traitement. Seul le gestionnaire de la plateforme peut intervenir sur ses propres systèmes.",
      faqs: [
        {
          q: "J'ai oublié mon mot de passe : pouvez-vous m'aider ?",
          a: 'Oui, nous vous guidons dans la procédure de récupération proposée par la plateforme. Vous saisissez vous-même le nouveau mot de passe et les codes reçus : nous ne vous les demandons jamais.',
        },
        {
          q: "Comment se passe l'accompagnement à distance ?",
          a: "Selon ce qui vous convient, nous vous guidons par messages, par appel ou à l'aide de captures d'écran, pendant que vous effectuez vous-même les manipulations.",
        },
        {
          q: 'Pouvez-vous accélérer le traitement de ma demande ?',
          a: "Non. Nous vous aidons à suivre votre demande et à comprendre son statut, mais son traitement et ses délais dépendent uniquement de l'organisme.",
        },
      ],
      keywords: [
        'plateforme en ligne',
        'aide plateforme numérique',
        'espace personnel en ligne',
        'suivi de demande en ligne',
        'portail en ligne',
        'e-services algérie',
        'mot de passe oublié',
        'problème de connexion',
        'accompagnement numérique',
        'online platform help',
      ],
    },

    'admin-document-conversion': {
      title: 'Conversion et formatage de documents',
      summary:
        'Word en PDF, images en PDF, fusion, compression, photos aux bonnes dimensions : nous préparons vos fichiers aux formats exigés par les plateformes.',
      description: [
        'Un fichier trop lourd, au mauvais format ou mal cadré peut être refusé par une plateforme en ligne. DigiOne prépare vos documents selon les consignes indiquées : conversion de Word en PDF et inversement, images en PDF, fusion ou découpage de PDF, compression à la taille maximale autorisée, redimensionnement de photos de type identité et de scans.',
        "Nous améliorons aussi la lisibilité de vos documents numérisés ou photographiés : recadrage, redressement, netteté et contraste. Ces retouches portent uniquement sur la présentation du fichier : le contenu n'est jamais modifié, et aucune information n'est ajoutée ni effacée. Vous recevez des fichiers clairement nommés, que vous déposez vous-même : aucun accès à votre compte n'est nécessaire.",
      ],
      audience: [
        'Candidats qui doivent déposer des pièces sur une plateforme',
        "Étudiants et demandeurs d'emploi",
        'Particuliers qui ne disposent pas des outils nécessaires',
        'Professionnels qui transmettent des documents en ligne',
      ],
      deliverables: [
        "Conversion de Word en PDF, de PDF en Word et d'images en PDF",
        "Fusion de plusieurs fichiers en un seul PDF, ou découpage d'un PDF",
        'Compression des fichiers à la taille maximale autorisée par la plateforme',
        'Redimensionnement de photos de type identité et de scans aux dimensions demandées',
        'Amélioration de la lisibilité des scans : recadrage, redressement, contraste',
        'Renommage clair des fichiers, prêts à être déposés',
      ],
      requirements: [
        'Les fichiers à traiter, dans la meilleure qualité dont vous disposez',
        'Les consignes de la plateforme, si vous les connaissez : formats acceptés, dimensions, taille maximale',
        "L'ordre souhaité des pages ou des pièces, en cas de fusion",
        "Pour une photo de type identité : une photo récente et nette, prise selon les consignes de l'organisme",
        "Uniquement les documents utiles : inutile de nous envoyer des pièces sensibles dont nous n'avons pas besoin",
      ],
      process: [
        {
          title: 'Votre demande',
          text: 'Vous nous envoyez vos fichiers et les consignes de la plateforme via le formulaire ou WhatsApp.',
        },
        {
          title: 'Étude et confirmation',
          text: 'Nous vérifions la faisabilité, puis confirmons avec vous le résultat attendu, notre disponibilité et le tarif.',
        },
        {
          title: 'Traitement des fichiers',
          text: 'Nous convertissons, assemblons, compressons ou redimensionnons vos fichiers selon les consignes indiquées.',
        },
        {
          title: 'Contrôle qualité',
          text: "Nous vérifions le format, la taille, la lisibilité et l'ordre des pages avant de vous remettre les fichiers.",
        },
        {
          title: 'Livraison des fichiers',
          text: 'Vous recevez vos fichiers finaux, clairement nommés et prêts pour votre démarche.',
        },
      ],
      timing:
        "Notre délai dépend du nombre de fichiers, de leur qualité d'origine et des traitements demandés ; il vous est indiqué lors de la confirmation de votre demande.",
      notice:
        "Nous modifions uniquement le format, la taille et la lisibilité des fichiers, jamais leur contenu. Pour les photos de type identité, nous ajustons le cadrage et les dimensions sans retoucher votre apparence ; leur acceptation dépend des critères de l'organisme.",
      faqs: [
        {
          q: "Pouvez-vous réduire la taille d'un PDF trop lourd ?",
          a: 'Oui. Nous compressons le fichier pour respecter la taille maximale indiquée par la plateforme, en préservant au mieux sa lisibilité.',
        },
        {
          q: "La conversion d'un PDF en Word conserve-t-elle la mise en page ?",
          a: "Cela dépend du document d'origine : un PDF issu d'un scan peut demander une remise en forme. Nous vous indiquons le résultat possible avant de commencer.",
        },
        {
          q: 'Ma photo sera-t-elle acceptée par la plateforme ?',
          a: "Nous la mettons aux dimensions et au poids demandés, mais son acceptation dépend aussi de la photo d'origine et des critères de l'organisme. Une photo récente, nette et prise selon les consignes reste la meilleure base.",
        },
      ],
      keywords: [
        'convertir word en pdf',
        'pdf en word',
        'image en pdf',
        'jpg en pdf',
        'fusionner pdf',
        'compresser pdf',
        'réduire taille pdf',
        'redimensionner photo',
        "photo d'identité numérique",
        'scanner un document',
        'word to pdf',
        'compress pdf',
      ],
    },
  },
};

export default content;
