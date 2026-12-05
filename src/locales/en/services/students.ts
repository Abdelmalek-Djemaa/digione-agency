import type { CategoryLocale } from '../../../data/types';

const content: CategoryLocale<'students'> = {
  category: {
    title: 'Student & academic services',
    shortTitle: 'Students',
    tagline: 'University applications, scholarships, formatting and presentations: online support for your studies.',
    intro: [
      "Whether it's a university application, studying abroad, a scholarship, a thesis to format or a defence to prepare, DigiOne supports students online to simplify their procedures and polish their documents. You send your request via the website form or WhatsApp; we review it, then contact you to confirm the details, required documents, availability and price.",
      'Our goal is to save you time and help you put together complete, well-presented files while respecting academic integrity: the content of your work stays yours, you keep control of your online accounts, and admission and scholarship decisions belong to the institutions.',
    ],
    highlights: [
      {
        title: 'Clearer procedures',
        text: 'We help you understand the steps and deadlines published by institutions and prepare each document methodically.',
      },
      {
        title: 'Polished documents',
        text: 'Academic CV, motivation letter, formatted thesis or defence slides: clear, consistent and well-presented documents.',
      },
      {
        title: 'You stay in control',
        text: 'You log in to your own accounts and the content of your work remains yours. We never ask for your passwords.',
      },
    ],
    notice: {
      title: 'Academic integrity and limits',
      text: 'DigiOne helps with formatting and layout, presentation design, document preparation, applications and administrative procedures. We do not write any thesis, dissertation, report, assignment, exam answer or any other work to be submitted as your own. Admission and scholarship decisions belong solely to the institutions and organisations concerned: no outcome is guaranteed. DigiOne is an independent assistance service: we are neither a university nor a public administration, and we have no privileged access.',
    },
    faqs: [
      {
        q: 'Can you write my thesis or dissertation?',
        a: "No. We don't write any work to be submitted in your name, whether a thesis, dissertation, report, assignment or exam. Instead, we can format your document according to your institution's guidelines, convert it to LaTeX or a well-structured Word file, and design your defence slides from your own content.",
      },
      {
        q: 'Do you guarantee admission or a scholarship?',
        a: 'No. We help you prepare a complete, polished application, but the decision belongs solely to the institution or the scholarship provider.',
      },
      {
        q: 'Do you need my passwords?',
        a: 'Never. You log in to your accounts yourself; we guide you and prepare the information to enter. Never share your passwords, PIN codes or verification codes with anyone.',
      },
      {
        q: 'How does a request work?',
        a: 'Send your request via the website form or WhatsApp. We review it, then contact you to confirm the details, required documents, availability and price before starting.',
      },
    ],
    seo: {
      title: 'Student support in Algeria: applications, scholarships, CVs',
      description: 'University applications, study abroad, scholarships, academic CVs, thesis formatting and defence slides: DigiOne supports students in Algeria online.',
    },
  },

  services: {
    'student-university-application': {
      title: 'University application assistance',
      summary: 'Online university registration or pre-registration: we help you understand the steps, prepare your documents and enter your choices carefully.',
      description: [
        'University registration and pre-registration often take place on official online platforms, with set steps and deadlines. DigiOne helps you understand the procedure published by the institution, gather the required information and documents, then enter your choices with you, step by step.',
        'You stay in control of your account: you log in yourself, and we never ask for your passwords or verification codes. Your study choices remain your own; our role is to help you avoid omissions and input errors and move forward calmly before the deadline.',
      ],
      audience: [
        'New baccalaureate holders preparing their pre-registration',
        "Students applying for a master's or a new programme",
        'Students who are not comfortable with online platforms',
        'Parents helping their child through the process',
      ],
      deliverables: [
        'Explanation of the steps and deadlines published by the institution',
        'List of information and documents to prepare, based on official instructions',
        'Check of your information before it is entered',
        'Documents to upload converted to the required format (scan, PDF, file size)',
        'Guidance while you enter your choices on your own account',
        'Summary of points to check before final submission',
      ],
      requirements: [
        'Your personal and academic details, exactly as they appear on your official documents',
        'The documents requested by the institution (transcript, pass certificate…), to be confirmed for your procedure',
        'An email address and a phone number you have access to',
        'The list of programmes you are interested in, in order of preference',
        'Your own access to the platform: you log in yourself',
      ],
      process: [
        {
          title: 'Your request',
          text: 'Describe your situation and the programme you are aiming for via the website form or WhatsApp.',
        },
        {
          title: 'Review and confirmation',
          text: 'We review your request, then contact you to confirm the details, required documents, availability and price.',
        },
        {
          title: 'File preparation',
          text: 'We check the information to be entered with you and convert your documents to the format the platform requires.',
        },
        {
          title: 'Guided entry',
          text: 'You log in to your account and we guide you as you enter your choices, through to submission.',
        },
        {
          title: 'Next steps',
          text: 'We explain the next stages announced by the institution and answer your questions about the procedure.',
        },
      ],
      timing: "Processing time depends on the number of choices to enter, the documents to prepare and your availability; we give you an estimate when your request is confirmed. Contact us well before the official deadline: platform and institutional timelines are outside DigiOne's control.",
      notice: 'DigiOne is an independent assistance service: we are not a university and have no privileged access to official platforms. Admission and placement decisions rest solely with the institutions, and no outcome can be guaranteed.',
      faqs: [
        {
          q: 'Do you need my password?',
          a: 'No. You log in to your account yourself and keep full control of your credentials. We guide you and prepare the information without ever asking for a password or verification code.',
        },
        {
          q: 'Can you choose my programmes for me?',
          a: 'No, your choices remain your own. We help you understand the published rules and correctly enter the list you have decided on.',
        },
        {
          q: 'The deadline is close. What should I do?',
          a: 'Contact us as soon as possible. When confirming your request, we tell you whether we can help in time; DigiOne cannot extend deadlines set by the institution.',
        },
      ],
      keywords: [
        'university registration',
        'university application',
        'pre-registration',
        'online registration',
        'baccalaureate',
        'new baccalaureate holders',
        'course choices',
        "master's application",
        'student assistance',
        'inscription universitaire',
        'préinscription',
      ],
    },

    'student-international-applications': {
      title: 'International university applications',
      summary: "Study abroad: we help you find programmes, prepare your application files and keep track of each university's deadlines.",
      description: [
        "Applying to a university abroad takes organisation: each institution and country has its own procedure, required documents and calendar. DigiOne helps you research programmes using official university sources, prepare your application files and follow each application's steps.",
        'We start from your study plans and your real background. The information published by each university is the reference and is checked again at the time of applying. We help you submit a complete, polished file, but the admission decision belongs solely to the institution.',
      ],
      audience: [
        'Baccalaureate holders and students who want to continue their studies abroad',
        "Applicants to master's or PhD programmes at foreign universities",
        'Students applying to several universities at once',
        'Families supporting a study-abroad project',
      ],
      deliverables: [
        'Programme research on official university websites',
        'Summary table of programmes, required documents and deadlines',
        'Preparation and formatting of your application documents',
        'Guidance as you complete online application forms from your own account',
        'Reminders of the deadlines and steps for each application',
      ],
      requirements: [
        'Your study plans: field, target level, countries or cities considered',
        'Your diplomas and transcripts',
        'Language certificates, if the programme requires them',
        'Your CV and motivation letter, or the information to prepare them',
        'A copy of your passport, only if the university asks for it',
        'Any other document required by the university, which we confirm with you',
      ],
      process: [
        {
          title: 'Your study plans',
          text: 'Tell us about your plans, background and constraints via the website form or WhatsApp.',
        },
        {
          title: 'Review and confirmation',
          text: 'We review your request, then confirm with you the number of applications, required documents, availability and price.',
        },
        {
          title: 'Research and shortlist',
          text: 'We research programmes from official sources and send you a summary; you choose the ones that suit you.',
        },
        {
          title: 'File preparation',
          text: 'We prepare the documents for each file and guide you as you submit your applications from your own account.',
        },
        {
          title: 'Deadline tracking',
          text: 'We remind you of the dates and next steps announced by each university.',
        },
      ],
      timing: "Timing depends on the number of universities, the research needed and the state of your documents; we give you an estimate when your request is confirmed. Contact us well ahead of published deadlines: universities' processing and response times are outside DigiOne's control.",
      notice: 'No admission can be guaranteed: each university makes its own decision. DigiOne is an independent service with no privileged access to universities, and the official information published by each institution prevails.',
      faqs: [
        {
          q: 'Can you guarantee my admission?',
          a: 'No. We help you build a complete file and follow each procedure, but only the university decides on admission.',
        },
        {
          q: 'Where do you get information about programmes?',
          a: 'From official sources: university websites and official procedure pages. Because this information can change, we check it again before each application.',
        },
        {
          q: 'Can you also prepare my CV and motivation letter?',
          a: 'Yes, through our academic CV and study motivation letter services, always based on your real background.',
        },
      ],
      keywords: [
        'study abroad',
        'studying abroad',
        'international applications',
        'foreign university application',
        "master's abroad",
        'phd abroad',
        'university admission',
        'application file',
        'higher education abroad',
        "études à l'étranger",
      ],
    },

    'student-scholarships': {
      title: 'Scholarship application assistance',
      summary: 'We help you find scholarships that match your profile, check the published eligibility criteria and prepare a complete application file.',
      description: [
        'Every scholarship has its own conditions, required documents and calendar. DigiOne helps you identify the scholarships that match your profile using official sources, check the eligibility criteria as they are published, and prepare a clear and complete application file.',
        'We work only from your real background and genuine documents. The conditions published by the scholarship provider are the reference, and the award decision is entirely theirs: we help you present your best possible application, with no guarantee of the outcome.',
      ],
      audience: [
        "Students seeking funding for a master's or PhD",
        'Baccalaureate holders and students aiming for a scholarship to study abroad',
        'Early-career researchers preparing a mobility application',
        'Applicants who want to check their eligibility before applying',
      ],
      deliverables: [
        'Research of scholarships that match your profile, from official sources',
        'Check of your eligibility against the published conditions',
        'List of required documents and deadlines for each scholarship',
        'Preparation and formatting of your application file',
        'Guidance as you complete the online form from your own account',
        'Final consistency check of the file before submission',
      ],
      requirements: [
        'Your diplomas and transcripts',
        'Your CV, or the information to prepare it',
        'Your study or research plans, explained in your own words',
        'The supporting documents requested by the scholarship provider, according to its conditions',
        'A copy of your passport, only if the application requires it',
        "Your referees' contact details if recommendations are requested: they write the letters themselves",
      ],
      process: [
        {
          title: 'Your request',
          text: 'Describe your profile and study plans via the website form or WhatsApp.',
        },
        {
          title: 'Review and confirmation',
          text: 'We review your request, then confirm with you your needs, the required documents, availability and price.',
        },
        {
          title: 'Research and eligibility',
          text: 'We identify relevant scholarships and check the published criteria for each one with you.',
        },
        {
          title: 'File preparation',
          text: 'We prepare the documents and check the consistency of the whole file with you before submission.',
        },
        {
          title: 'Submission and follow-up',
          text: 'You submit the application from your own account with our guidance, then we explain the next steps announced by the provider.',
        },
      ],
      timing: 'Timing depends on the number of scholarships, the research involved and the documents to prepare; we give you an estimate when your request is confirmed. Contact us well before the published deadline: the selection calendar is set solely by the scholarship provider.',
      notice: 'Scholarships are awarded solely by the organisation offering them: DigiOne cannot guarantee any outcome. All information and documents you provide must be accurate and genuine.',
      faqs: [
        {
          q: 'Can you guarantee me a scholarship?',
          a: 'No. We help you find suitable scholarships and prepare a polished file, but the decision belongs solely to the scholarship provider.',
        },
        {
          q: 'How do I know if I am eligible?',
          a: "We compare your profile with the criteria published by the provider. If in doubt, the provider's official answer prevails.",
        },
        {
          q: 'Can you write my recommendation letters?',
          a: 'No. Recommendation letters must be written and signed by your referees. We can, however, help you organise your requests and keep track of the expected documents.',
        },
      ],
      keywords: [
        'scholarship',
        'scholarships',
        "master's scholarship",
        'phd scholarship',
        'study abroad scholarship',
        'scholarship application',
        'funding for studies',
        'student funding',
        'bourse',
        "bourse d'études",
      ],
    },

    'student-documents': {
      title: 'Student document preparation',
      summary: 'Transcripts, certificates, diplomas: we organise, scan and format your student documents so they are ready for your applications.',
      description: [
        'Application files often require documents that are legible, clearly named and in the requested format. DigiOne organises, scans, converts and formats your transcripts, certificates and supporting documents so that your file is ready to be uploaded or sent.',
        'We only work on genuine documents and never change their content. When an official or sworn translation, or a legalisation, is required, we let you know: DigiOne is not a sworn translator and does not certify any document. These steps are handled by the relevant professionals and authorities.',
      ],
      audience: [
        'Students preparing an application in Algeria or abroad',
        'Applicants for a scholarship or an equivalence request',
        'Students who need to upload their documents online',
        'Graduates who want a clear, well-organised academic file',
      ],
      deliverables: [
        'Legible scans of your paper documents',
        'Conversion to PDF and file-size reduction where needed',
        'Documents combined into a single file or kept separate, as instructed',
        'Clear file names and ordering as requested',
        'Checklist of documents present and missing',
        'Flagging of documents for which an official translation or legalisation is required',
      ],
      requirements: [
        'Legible scans or photos of your documents, or the files you already have',
        "The receiving institution's instructions: formats, maximum size, order of documents",
        'The list of documents required for your file, if you have it',
        'Only the documents needed for this file, and no other sensitive documents',
      ],
      process: [
        {
          title: 'Your request',
          text: 'Tell us which file you need to prepare and the instructions you received, via the website form or WhatsApp.',
        },
        {
          title: 'Review and confirmation',
          text: 'We check with you the documents involved, the expected format, availability and price.',
        },
        {
          title: 'Document processing',
          text: 'We scan, convert, organise and name your files according to the instructions, without changing their content.',
        },
        {
          title: 'File delivery',
          text: 'You receive files ready to submit, with the document list and any translation or legalisation steps to plan for.',
        },
        {
          title: 'Adjustments if needed',
          text: 'If the institution asks for a different format, we adapt the files as agreed.',
        },
      ],
      timing: "Timing depends on the number of documents, their condition and the instructions to follow; we let you know when your request is confirmed. Plan ahead of your file's deadline, especially if an official translation or legalisation is needed: those steps are outside DigiOne's control.",
      notice: 'DigiOne is not a sworn translator and does not certify, legalise or authenticate any document. We never alter the content of an official document, and all documents you send must be genuine.',
      faqs: [
        {
          q: 'Can you officially translate my documents?',
          a: 'No, DigiOne is not a sworn translator. If an official translation is required, we let you know so that you can have it done by a sworn translator of your choice.',
        },
        {
          q: 'Will you change my documents?',
          a: 'No. We improve the legibility, format and organisation of the files, but never the content of an official document.',
        },
        {
          q: 'My file is over the size limit. Can you help?',
          a: 'Yes. We compress and convert your files to meet the required size and format while keeping them legible.',
        },
      ],
      keywords: [
        'student documents',
        'transcript',
        'certificate of enrolment',
        'document scanning',
        'pdf conversion',
        'compress pdf',
        'application documents',
        'supporting documents',
        'relevé de notes',
        'attestation de scolarité',
      ],
    },

    'student-academic-cv': {
      title: 'Academic CV',
      summary: 'A clear, well-structured academic CV (education, research, publications, skills), built from your real background for your applications.',
      description: [
        "For a master's, PhD, scholarship or research position, an academic CV highlights your education, research experience, publications, conference presentations and skills. DigiOne organises this information into clearly defined sections, in a readable, consistent format suited to academic applications.",
        "We work only from your real background: we never add a degree, experience or publication you don't have. Our role is to present what you have actually achieved, and you approve every detail before the final version.",
      ],
      audience: [
        "Students applying for a master's or PhD",
        'PhD candidates and early-career researchers',
        'Scholarship and mobility applicants',
        'Students who need to adapt a standard CV to an academic format',
      ],
      deliverables: [
        'Academic structure: education, research, publications, presentations, skills',
        'Clean, readable layout',
        'Consistent presentation of your publications and conference talks',
        'Adaptation to the requirements of the target application',
        'PDF ready to send, plus an editable version',
        'Adjustments after your review',
      ],
      requirements: [
        'Your current CV, if you have one',
        'Your education: degrees, institutions, years and any honours',
        'Your research experience, internships, projects and dissertations',
        'Your publications and conference presentations, with exact references',
        'Your skills: languages, software, methods',
        'The requirements of the target application, if any (format, length, language)',
      ],
      process: [
        {
          title: 'Your request',
          text: 'Tell us about the target application and send your current CV or your information.',
        },
        {
          title: 'Review and confirmation',
          text: 'We review your request, then confirm with you the information needed, the expected format, availability and price.',
        },
        {
          title: 'Structure and layout',
          text: 'We organise your background into academic sections and present it clearly.',
        },
        {
          title: 'Review and approval',
          text: 'You check every detail and we make the agreed adjustments.',
        },
        {
          title: 'CV delivery',
          text: 'You receive your final academic CV, ready to attach to your applications.',
        },
      ],
      timing: 'Timing depends on the depth of your background, the number of publications to present and how quickly your information is available; we let you know when your request is confirmed. Contact us well before your application deadline.',
      notice: 'Your CV reflects only your real background. DigiOne never invents degrees, experience or publications, and you remain responsible for the accuracy of the information you provide.',
      faqs: [
        {
          q: 'How is it different from a standard CV?',
          a: 'An academic CV highlights education, research, publications and conference presentations, while a standard CV focuses mainly on work experience. If you are looking for a job, our CV creation service is a better fit.',
        },
        {
          q: "I don't have any publications yet. Is that a problem?",
          a: 'No. We highlight what you have actually done: dissertation, projects, internships, skills or activities. No publication is ever invented.',
        },
        {
          q: 'Does my CV have to fit on one page?',
          a: "It depends on the application. We follow the institution's or organisation's guidelines first; otherwise, we adapt the length to your background.",
        },
      ],
      keywords: [
        'academic cv',
        'research cv',
        "master's cv",
        'phd cv',
        'scholarship cv',
        'student cv',
        'curriculum vitae',
        'cv for study abroad',
        'academic resume',
        'cv académique',
      ],
    },

    'student-motivation-letter': {
      title: 'Motivation letter for studies',
      summary: "A clear, well-structured motivation letter for a master's, PhD or exchange programme, built from your real plans and ideas.",
      description: [
        "A motivation letter for studies must explain your plans, your background and why you chose the programme. DigiOne helps you structure your ideas, sharpen your arguments and polish the wording, for an application to a university programme, a master's, a PhD or an exchange programme.",
        'The letter always starts from your real plans and your own ideas: we talk with you to understand them, then organise and phrase them carefully, keeping your own voice. We never invent experience, and you approve the final version before sending it.',
      ],
      audience: [
        "Applicants to bachelor's, master's or PhD programmes",
        'Students applying for an exchange or mobility programme',
        'Scholarship applicants who need a motivation letter',
        'Students who have ideas but struggle to structure them',
      ],
      deliverables: [
        'A conversation to understand your plans, background and motivations',
        'Clear outline and well-structured arguments',
        'Polished wording that stays true to your ideas and voice',
        'Adaptation to the target programme and its instructions',
        'Required length and format respected',
        'Adjustments after your review',
      ],
      requirements: [
        'The target programme and the application instructions (length, language, questions asked)',
        'Your CV or a summary of your background',
        'Your ideas and motivations, even in rough form: why this programme, what plans, what goals',
        'Your draft, if you already have one',
        'The concrete points you want to highlight: projects, internships, dissertation, activities',
      ],
      process: [
        {
          title: 'Your request',
          text: 'Tell us about the target programme and share your ideas, CV or draft.',
        },
        {
          title: 'Review and confirmation',
          text: 'We review your request, then confirm with you the instructions, the information needed, availability and price.',
        },
        {
          title: 'Talking through your plans',
          text: 'We explore your motivations with you so the letter truly reflects your plans.',
        },
        {
          title: 'Structure and wording',
          text: 'We organise your ideas into a clear, polished letter that stays true to your voice.',
        },
        {
          title: 'Review and finalisation',
          text: 'You read the letter, request the agreed adjustments and approve the final version.',
        },
      ],
      timing: 'Timing depends on the number of letters, the instructions for each programme and our conversation about your plans; we let you know when your request is confirmed. Contact us well before the application deadline.',
      notice: 'The letter is built from your real plans and ideas, with no invented experience. If an institution requires a letter written without outside help, it is your responsibility to follow that rule.',
      faqs: [
        {
          q: 'Will you write a generic letter?',
          a: 'No. Each letter starts from your plans, your ideas and the expectations of the target programme.',
        },
        {
          q: "I don't know what to highlight. Can you help?",
          a: 'Yes. We ask you questions to bring out your motivations and the key points of your background. The ideas remain yours; we help you clarify and express them.',
        },
        {
          q: 'Can you adapt my letter for several programmes?',
          a: 'Yes. Each version is tailored to the expectations and instructions of the programme concerned; the number of versions is agreed when your request is confirmed.',
        },
      ],
      keywords: [
        'motivation letter',
        'statement of purpose',
        'personal statement',
        "master's motivation letter",
        'phd motivation letter',
        'scholarship motivation letter',
        'study abroad letter',
        'university application letter',
        'lettre de motivation',
      ],
    },

    'student-academic-formatting': {
      title: 'Thesis and dissertation formatting',
      summary: "Your thesis, dissertation or report formatted to your institution's guidelines: table of contents, headings, numbering, captions and bibliography.",
      description: [
        "A well-presented thesis, dissertation or report is easier to read and meets your institution's requirements. DigiOne formats your document according to the guide or instructions provided: automatic table of contents, heading hierarchy, page and chapter numbering, figure and table captions, citations and bibliography.",
        "This is formatting only: we don't write the content or change your ideas, results or arguments. You send us your final or near-final text, and you remain the author of your work from start to finish.",
      ],
      audience: [
        "Bachelor's and master's students finalising their dissertation or final-year project",
        'PhD candidates preparing to submit their thesis',
        'Students who need to hand in an internship report',
        'Students short on time for page layout',
      ],
      deliverables: [
        "Application of your institution's formatting guidelines",
        'Automatic table of contents and, if needed, lists of figures and tables',
        'Clear heading hierarchy and consistent chapter and page numbering',
        'Captions and numbering for figures, tables and equations',
        'Consistent citations and bibliography in the required style',
        'Editable final file plus a PDF version',
      ],
      requirements: [
        'Your document in its final or near-final version',
        "Your institution's formatting guide or instructions, if any",
        'The citation style required by your supervisor or institution',
        'Your figures, tables and images in the best available quality',
        'The required title page or template, if applicable',
      ],
      process: [
        {
          title: 'Your request',
          text: "Send us your document and your institution's instructions via the website form or WhatsApp.",
        },
        {
          title: 'Review and confirmation',
          text: 'We look at the length, the state of the document and the instructions, then confirm the details, availability and price with you.',
        },
        {
          title: 'Document formatting',
          text: 'We apply the guidelines throughout the document without touching the content.',
        },
        {
          title: 'Document delivery',
          text: 'You receive the formatted, editable file along with a PDF version.',
        },
        {
          title: 'Your feedback',
          text: 'After your review, we make the agreed formatting adjustments.',
        },
      ],
      timing: 'Timing depends on the number of pages, the state of the document, the number of figures and references, and how precise the guidelines are; we let you know when your request is confirmed. Send us your document well before the submission date set by your institution.',
      notice: 'This service covers formatting only. DigiOne does not write or rewrite content, produce analyses or results, or correct the substance of your work.',
      faqs: [
        {
          q: 'Can you write or complete part of my dissertation?',
          a: 'No. We only work on the presentation of the document. The content, analyses and results must remain your own work.',
        },
        {
          q: 'My institution has no formatting guide. What then?',
          a: 'We apply a clear, consistent academic layout, which you can have approved by your supervisor.',
        },
        {
          q: 'Do you work in Word or LaTeX?',
          a: 'We work in the format of your document. For a LaTeX conversion or a reusable Word template, see also our dedicated services.',
        },
      ],
      keywords: [
        'thesis formatting',
        'dissertation formatting',
        'report formatting',
        "master's dissertation",
        'phd thesis',
        'final-year project',
        'internship report',
        'table of contents',
        'bibliography formatting',
        'mise en forme mémoire',
        'pfe',
      ],
    },

    'student-latex': {
      title: 'LaTeX formatting',
      summary: 'Conversion and formatting of your documents in LaTeX: templates, equations, figures, tables, BibTeX bibliography and a clean compiled PDF.',
      description: [
        'LaTeX is often required for dissertations, theses and scientific papers with many equations. DigiOne converts your document to LaTeX or formats your existing project: institutional template, equations, figures and tables, cross-references and bibliography with BibTeX or BibLaTeX.',
        'We compile a clean PDF and deliver well-organised source files, so you can keep editing and recompiling your document yourself. The content remains strictly yours: we carry over your text, formulas, figures and results without changing their substance.',
      ],
      audience: [
        'Students in science, mathematics, computer science or engineering',
        'PhD candidates writing their thesis in LaTeX',
        'Students who must use a required LaTeX template',
        'Researchers preparing a paper with a LaTeX template',
      ],
      deliverables: [
        'Conversion of your Word or text document to LaTeX',
        'Integration or adaptation of the required LaTeX template',
        'Clean typesetting of equations, figures and tables',
        'Bibliography managed with BibTeX or BibLaTeX',
        'Automatic table of contents, numbering and cross-references',
        'Compiled PDF and organised source files',
      ],
      requirements: [
        'Your source document: Word file, text or existing LaTeX project',
        "The LaTeX template or your institution's instructions, if any",
        'Your figures in good quality and your table data',
        'Your references: a BibTeX file or a complete list',
        'The required bibliography style',
      ],
      process: [
        {
          title: 'Your request',
          text: 'Send us your document, any template and your instructions via the website form or WhatsApp.',
        },
        {
          title: 'Review and confirmation',
          text: 'We assess the volume and the number of equations and figures, then confirm the details, availability and price with you.',
        },
        {
          title: 'Conversion to LaTeX',
          text: 'We transfer your content to LaTeX, applying the required template and instructions.',
        },
        {
          title: 'Compilation and delivery',
          text: 'You receive the compiled PDF and all source files, ready to edit.',
        },
        {
          title: 'Your feedback',
          text: 'After your review, we make the agreed formatting adjustments.',
        },
      ],
      timing: 'Timing depends on the length of the document, the number of equations, figures and references, and the template to follow; we let you know when your request is confirmed. Leave a margin before your submission deadline.',
      notice: 'This service covers conversion and formatting. DigiOne does not write content and does not check the scientific accuracy of your formulas or results.',
      faqs: [
        {
          q: "I don't know LaTeX. Will I be able to edit the document afterwards?",
          a: 'Yes. You receive well-organised source files, and we explain how to edit the text and recompile the PDF.',
        },
        {
          q: "Can you use my university's template?",
          a: 'Yes, if you send it to us. Otherwise, we use a standard academic structure that you can have approved by your supervisor.',
        },
        {
          q: 'Do you handle the bibliography?',
          a: 'Yes, with BibTeX or BibLaTeX, in the style required by your institution or supervisor.',
        },
      ],
      keywords: [
        'latex',
        'latex formatting',
        'latex thesis',
        'latex dissertation',
        'bibtex',
        'biblatex',
        'word to latex',
        'latex equations',
        'latex template',
        'latex paper',
      ],
    },

    'student-word': {
      title: 'Word formatting',
      summary: 'Formatting of your Word documents: styles, automatic table of contents, captions, page numbering, headers and footers, and reusable templates.',
      description: [
        'A well-structured Word document can be edited without breaking the layout. DigiOne applies consistent styles, generates the table of contents and lists of figures and tables, adds captions, and sets up page numbering, section breaks, headers and footers.',
        'On request, we can also create a reusable template so your future documents start with the right styles. The content stays yours: we work on structure and presentation and deliver a clean file that you can keep editing easily.',
      ],
      audience: [
        'Students finalising a dissertation, final-year project or internship report',
        'PhD candidates writing their thesis in Word',
        'Students who need a reusable Word template',
        'Anyone struggling with automatic tables of contents or page numbering',
      ],
      deliverables: [
        'Consistent heading and paragraph styles',
        'Automatic table of contents and lists of figures and tables',
        'Captions and automatic cross-references',
        'Page numbering, section breaks and page orientation',
        'Headers and footers adapted to each part',
        'Reusable Word template, if you wish',
      ],
      requirements: [
        'Your Word document, or a file in a convertible format',
        "Your institution's formatting instructions, if any",
        'The required title page or its elements',
        'Your figures and images in good quality, if they are not yet included',
      ],
      process: [
        {
          title: 'Your request',
          text: 'Send us your document and instructions via the website form or WhatsApp.',
        },
        {
          title: 'Review and confirmation',
          text: 'We assess the document, then confirm with you the points to address, availability and price.',
        },
        {
          title: 'Document formatting',
          text: 'We apply the agreed styles, automatic features and settings without changing your content.',
        },
        {
          title: 'Document delivery',
          text: 'You receive the formatted Word document, with a PDF version if needed.',
        },
        {
          title: 'Your feedback',
          text: 'After your review, we make the agreed formatting adjustments.',
        },
      ],
      timing: "Timing depends on the length of the document, its initial state and the elements to automate; we let you know when your request is confirmed. Contact us well before your institution's submission date.",
      notice: 'This service covers only the structure and presentation of the document: DigiOne does not write or change its content.',
      faqs: [
        {
          q: "My table of contents won't update. Can you fix it?",
          a: 'Yes. We apply consistent heading styles so the automatic table of contents updates correctly, even after your changes.',
        },
        {
          q: 'Can pages be numbered differently in each part?',
          a: 'Yes, with well-placed section breaks. We set them up so each part has the numbering, orientation and headers you need.',
        },
        {
          q: 'Can I reuse this formatting?',
          a: 'Yes. On request, we create a Word template with your styles that you can use for future documents.',
        },
      ],
      keywords: [
        'word formatting',
        'microsoft word',
        'word',
        'table of contents',
        'page numbering',
        'word styles',
        'word template',
        'section breaks',
        'captions',
        'thesis in word',
        'mise en forme word',
      ],
    },

    'student-powerpoint': {
      title: 'PowerPoint presentations',
      summary: 'Clear, professional PowerPoint slides designed from your own content for your class presentations, projects and talks.',
      description: [
        'A good presentation helps your audience follow what you are saying. DigiOne designs clear, consistent PowerPoint slides from your content: visual structure, information hierarchy, diagrams, charts and a polished layout for your class presentations and projects.',
        "You provide the content and we make it stand out: we don't write your presentation or produce the substance of graded work. You receive an editable file that you can adapt and present in your own words.",
      ],
      audience: [
        'Students preparing a class presentation',
        'Students presenting an individual or group project',
        'Students who want clearer, more professional slides',
        'Students who must follow a required presentation template',
      ],
      deliverables: [
        'Slide design based on your content',
        'Clear visual structure and information hierarchy',
        'Consistent styling: colours, fonts, alignment',
        'Simplified diagrams, charts and tables based on your data',
        'Editable PowerPoint file plus a PDF version',
        'Adjustments after your review',
      ],
      requirements: [
        'Your content: text, outline or working document',
        'Your images, data and charts, if any',
        'The instructions you received: duration, number of slides, required template',
        "Your institution's logo or visual guidelines, if required",
      ],
      process: [
        {
          title: 'Your request',
          text: 'Send us your content and instructions via the website form or WhatsApp.',
        },
        {
          title: 'Review and confirmation',
          text: 'We assess the volume and the style you want, then confirm the details, availability and price with you.',
        },
        {
          title: 'Slide design',
          text: 'We organise your content into clear, consistent slides that are easy to follow.',
        },
        {
          title: 'Review and adjustments',
          text: 'You check the presentation and we make the agreed adjustments.',
        },
        {
          title: 'File delivery',
          text: 'You receive the final editable file, with a PDF version if needed.',
        },
      ],
      timing: 'Timing depends on the number of slides, the amount of content to organise and the visuals to create; we let you know when your request is confirmed. Contact us well before the date of your presentation.',
      notice: "The slides are designed from your content: the substance of your presentation remains your work. It is your responsibility to follow your institution's rules on outside help.",
      faqs: [
        {
          q: 'Can you create a presentation from just a topic?',
          a: 'No. We design the slides from the content you provide; the research and substance of the presentation remain your work.',
        },
        {
          q: 'Will I be able to edit the presentation?',
          a: 'Yes. You receive an editable PowerPoint file so you can adjust the text or the order of the slides.',
        },
        {
          q: 'Can you use a required template?',
          a: 'Yes, if you send it to us. We then follow its colours, fonts and layout.',
        },
      ],
      keywords: [
        'powerpoint',
        'powerpoint presentation',
        'slides',
        'slide design',
        'ppt',
        'class presentation',
        'project presentation',
        'presentation design',
        'exposé',
        'diapositives',
      ],
    },

    'student-research-presentation': {
      title: 'Thesis defence and research presentations',
      summary: 'Thesis defence, conference talk or academic poster: we design your materials from your own research and advise you on their clarity and structure.',
      description: [
        'At a thesis defence or a conference, your slides need to make your work clear in a short time. DigiOne designs your dissertation or thesis defence presentation, your conference slides or your academic poster from your own research: structure, highlighting of results, figures and readability.',
        'We advise you on the clarity and flow of the slides, but the research, results and talk remain yours. We do not produce any scientific content: we give shape to what you have achieved, so you can present it with confidence.',
      ],
      audience: [
        "Bachelor's and master's students preparing their defence",
        'PhD candidates preparing their thesis defence',
        'Researchers giving a conference presentation',
        'Students and researchers who need an academic poster',
      ],
      deliverables: [
        'Defence slides structured from your dissertation or thesis',
        'Conference slides adapted to your speaking time',
        'Academic poster in the required format',
        'Clear presentation of your figures, tables and results',
        'Advice on the clarity, structure and flow of the slides',
        'Editable files plus a PDF version',
      ],
      requirements: [
        'Your dissertation, thesis or paper, in final or advanced form',
        'The instructions: presentation length, poster format, required template',
        'Your figures, tables and results in good quality',
        "Your institution's or the conference's logo and visual guidelines, if needed",
        'The points you want to highlight',
      ],
      process: [
        {
          title: 'Your request',
          text: 'Send us your work, the type of presentation and the instructions you received.',
        },
        {
          title: 'Review and confirmation',
          text: 'We assess the volume and format, then confirm the details, availability and price with you.',
        },
        {
          title: 'Structure and design',
          text: 'We suggest a clear flow and design the slides or poster from your content.',
        },
        {
          title: 'Joint review',
          text: 'You check that the content is accurate and we adjust the presentation based on your feedback.',
        },
        {
          title: 'File delivery',
          text: 'You receive the final files, ready to present or print.',
        },
      ],
      timing: "Timing depends on the type of material, the volume of your work and the number of figures to include; we let you know when your request is confirmed. Contact us well before your defence date or the conference's deadline.",
      notice: 'The research, results and talk remain entirely yours. DigiOne designs the visual materials and gives presentation advice, without producing any scientific content.',
      faqs: [
        {
          q: 'Can you write my defence speech?',
          a: 'No. The speech and arguments remain yours. We design the slides and advise you on their clarity and flow to support your oral presentation.',
        },
        {
          q: 'How many slides should I plan for?',
          a: 'It depends on the time allowed and the instructions of your institution or the conference. We adapt the number of slides to these constraints.',
        },
        {
          q: 'Do you design academic posters?',
          a: 'Yes. We design the poster in the required format from your work and deliver a print-ready file for the printer of your choice.',
        },
      ],
      keywords: [
        'thesis defence',
        'defence presentation',
        'dissertation defence',
        'defence slides',
        'viva presentation',
        'academic poster',
        'scientific poster',
        'conference presentation',
        'research presentation',
        'soutenance',
        'pfe',
      ],
    },

    'student-academic-admin': {
      title: 'University administrative procedures',
      summary: 'Certificates, transfers, equivalence files, re-registration: we guide you through university procedures and prepare the required documents.',
      description: [
        'University procedures are not always easy to follow: requesting a certificate or attestation, transferring, preparing an equivalence file, re-registering… DigiOne helps you identify the applicable procedure, prepare the required documents and forms, and follow the steps set by the institution or competent authority.',
        'We guide you and prepare the file, but decisions belong to the institutions and administrations concerned. DigiOne is an independent service with no privileged access: the official information and rules published by each institution prevail.',
      ],
      audience: [
        'Students who need a certificate of enrolment or another attestation',
        'Students considering a transfer or change of institution',
        'Graduates preparing a diploma equivalence file',
        'Students who need to re-register or regularise their situation',
      ],
      deliverables: [
        'Explanation of the applicable procedure, based on official information',
        'List of documents to provide, to be confirmed with the institution',
        'Preparation of forms and written requests',
        'Formatting and scanning of the documents in your file',
        'Guidance for online procedures from your own account',
        'Summary of the next steps',
      ],
      requirements: [
        'Your situation: institution, field of study, level and the procedure concerned',
        'The documents related to your request (certificates, transcripts, diplomas…), as the procedure requires',
        'A copy of an identity document, only if the procedure requires it',
        'Any letters or instructions you have received from the administration',
      ],
      process: [
        {
          title: 'Your request',
          text: 'Describe the procedure you need via the website form or WhatsApp.',
        },
        {
          title: 'Review and confirmation',
          text: 'We review your situation, then confirm with you the procedure, documents, availability and price.',
        },
        {
          title: 'File preparation',
          text: 'We prepare the forms, requests and documents according to the official instructions.',
        },
        {
          title: 'Guided submission',
          text: 'You submit the file online or at the institution, with our explanations at every step.',
        },
        {
          title: 'Procedure follow-up',
          text: 'We help you understand the responses you receive and the next steps.',
        },
      ],
      timing: "Preparation time depends on the procedure, the number of documents and the information available; we let you know when your request is confirmed. Processing times at institutions and administrations are outside DigiOne's control, so start your procedures as early as possible.",
      notice: 'DigiOne is neither a university nor a public administration and has no privileged access. Decisions on transfers, equivalence or re-registration rest solely with the competent institutions.',
      faqs: [
        {
          q: 'Can you carry out the procedure for me?',
          a: 'The procedure remains in your name: you log in to your own accounts or submit the file as the institution requires. We prepare everything beforehand and guide you at every step.',
        },
        {
          q: 'Can you speed up the processing of my file?',
          a: 'No, we have no privileged access to institutions. However, a complete, well-prepared file can help avoid unnecessary back-and-forth.',
        },
        {
          q: 'How do I know which documents to provide?',
          a: 'We rely on the official information published by the institution or competent authority. If in doubt, its instructions prevail, and we advise you to confirm them directly with it.',
        },
      ],
      keywords: [
        'university procedures',
        'certificate of enrolment',
        'university transfer',
        'diploma equivalence',
        're-registration',
        'transcript request',
        'change of programme',
        'student administration',
        'attestation de scolarité',
        'équivalence',
      ],
    },
  },
};

export default content;
