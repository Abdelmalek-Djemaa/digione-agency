import type { CategoryLocale } from '../../../data/types';

const content: CategoryLocale<'career'> = {
  category: {
    title: 'Career & professional services',
    shortTitle: 'Career',
    tagline: 'CVs, cover letters, LinkedIn and interviews: online support for all your job applications.',
    intro: [
      'A clear CV, a tailored cover letter and a consistent LinkedIn profile all count in a job application. DigiOne helps you prepare them online, whether you are looking for a first job or an internship, changing careers or taking your next professional step, in Algeria or abroad.',
      'You send your request through the website form or WhatsApp. We review it, then contact you to confirm the details, the information needed, availability and price. We then work from your real background and deliver the result, with revisions as agreed.',
    ],
    highlights: [
      {
        title: 'Your real background, well presented',
        text: 'We start from your actual experience, education and skills, and put them into clear, professional words.',
      },
      {
        title: 'Targeted documents',
        text: 'Each CV, letter or profile is tailored to the role, sector or programme you are aiming for, with a clean, modern layout.',
      },
      {
        title: 'You stay in control',
        text: 'You approve every version, decide on every submission and keep your accounts to yourself: we never ask for a password.',
      },
    ],
    notice: {
      title: 'Support, not a recruitment agency',
      text: 'DigiOne is an independent assistance service, not an employer or a recruitment agency. Hiring decisions belong solely to employers and the organisations concerned, so we do not guarantee interviews, job offers or replies from recruiters. All content reflects your real background: we never invent diplomas, qualifications or experience. You keep control of your accounts, and we never ask for your passwords or verification codes.',
    },
    faqs: [
      {
        q: 'Can you guarantee me an interview or a job?',
        a: 'No. We help you present your application clearly and convincingly, but selection and hiring decisions are made by the employer alone.',
      },
      {
        q: "I don't have much experience. Can you still help?",
        a: 'Yes. For a first job or an internship, we highlight your education, projects, internships, volunteering and skills, without inventing anything.',
      },
      {
        q: 'Do you need access to my accounts?',
        a: 'No. You keep control of your accounts (LinkedIn, job platforms, email). We provide the texts and advice, and can guide you while you apply them, without ever asking for a password or code.',
      },
      {
        q: 'How is the price set?',
        a: 'The price depends on the service, the amount of work and the number of versions requested. We share it with you after reviewing your request, before any work begins.',
      },
    ],
    seo: {
      title: 'CV writing, cover letters & LinkedIn in Algeria',
      description:
        'CV writing and redesign, cover letters, LinkedIn, job applications and interview preparation: online career support in Algeria.',
    },
  },

  services: {
    'career-cv-creation': {
      title: 'Professional CV writing',
      summary:
        'Professional CV writing from scratch: a clear, modern CV that recruitment software (ATS) can read, built from your real background.',
      description: [
        'Need a CV for your first job, an internship or your next career move? We create it from scratch using your information: education, experience, internships, skills, languages and projects. We choose the structure that best suits your profile, then write each section in clear, precise language.',
        'The layout is modern and clean, designed to be easy to read for recruiters and for applicant tracking systems (ATS). Nothing is invented: every degree, job or skill listed matches your real background. You receive your CV as a PDF, and as an editable file if agreed.',
      ],
      audience: [
        'Recent graduates looking for a first job',
        'Students looking for an internship',
        'Jobseekers restarting their search',
        'Professionals aiming for a new role or a career change',
        'Candidates applying for jobs abroad',
      ],
      deliverables: [
        'Review of your background and choice of CV structure',
        'Writing of every section: profile, experience, education, skills, languages',
        'Modern, clean, ATS-friendly layout',
        'Your CV as a PDF, plus an editable file (e.g. Word) if agreed',
        'Revisions as agreed in the quote',
        'Tips on tailoring your CV to each job offer',
      ],
      requirements: [
        'Your old CV if you have one, or a list of your experience and education',
        'The names of your degrees and courses, with institutions and years',
        'The role, sector or type of job you are targeting',
        'The contact details you want on your CV',
        'A recent photo, if you would like to include one',
        'The job offer you are targeting, if you have one',
      ],
      process: [
        {
          title: 'Your request',
          text: 'You describe your needs through the form or WhatsApp, including the role or sector you are targeting.',
        },
        {
          title: 'Review and confirmation',
          text: 'We review your request and contact you to confirm the information needed, the CV language, availability and price.',
        },
        {
          title: 'Writing and layout',
          text: 'We structure and write your CV from your background, then design the layout.',
        },
        {
          title: 'Review with you',
          text: 'You read the first version and tell us what you would like changed.',
        },
        {
          title: 'Final delivery',
          text: 'You receive your finished CV as a PDF, and as an editable file if agreed.',
        },
      ],
      timing:
        'Timing depends on the extent of your background, the number of languages or versions requested and how readily your information is available. We give you an estimate when your request is confirmed.',
      notice:
        'Your CV reflects only your real background: we cannot add a degree, job or skill you do not have. You remain responsible for the accuracy of the information you provide.',
      faqs: [
        {
          q: 'What is an ATS-friendly CV?',
          a: 'Some companies use software to sort applications. An ATS-friendly CV has a simple structure and clear headings, so these tools can read your information correctly.',
        },
        {
          q: 'Should my CV include a photo?',
          a: 'It is your choice. Photos are still common for applications in Algeria but discouraged in some countries, so we advise you based on the offer you are targeting.',
        },
        {
          q: 'Can you write my CV in French, English or Arabic?',
          a: 'Yes, depending on the role or country you are targeting. Each additional language is a separate version, so it is agreed when your request is confirmed.',
        },
      ],
      keywords: [
        'cv',
        'cv writing',
        'cv writing algeria',
        'resume',
        'resume writing',
        'curriculum vitae',
        'professional cv',
        'create a cv',
        'modern cv',
        'ats-friendly cv',
        'first job cv',
      ],
    },

    'career-cv-redesign': {
      title: 'CV redesign',
      summary:
        'CV redesign: we modernise your existing CV (layout, structure, wording) and tailor it to the role you are aiming for.',
      description: [
        'Is your CV several years old, hard to read or not doing justice to your experience? We start from your current CV and modernise it: a clearer layout, better-organised sections, sharper wording and a consistent look from top to bottom.',
        'If you are targeting a specific role or sector, we adjust the order of sections, your profile summary and the keywords to better match what the offer asks for. We update recent information with you, without ever adding experience or skills you do not have.',
      ],
      audience: [
        'Professionals whose CV has not been updated for a long time',
        'Candidates changing role or sector',
        'Jobseekers who want a clearer, more modern CV',
        'Recent graduates who want to improve their first CV',
      ],
      deliverables: [
        'Review of your current CV: structure, readability and consistency',
        'New modern, ATS-friendly layout',
        'Rewritten sections and profile summary',
        'Tailoring to the role or sector you are targeting',
        'Your CV as a PDF, plus an editable file (e.g. Word) if agreed',
        'Revisions as agreed in the quote',
      ],
      requirements: [
        'Your current CV, ideally as an editable file',
        'Information to update (new jobs, courses, skills)',
        'The role, sector or job offer you are targeting',
        'Any preferences you have (colours, style, one or two pages)',
      ],
      process: [
        {
          title: 'Send your CV',
          text: 'You send us your current CV through the form or WhatsApp, along with the role you are targeting.',
        },
        {
          title: 'Review and confirmation',
          text: 'We review your CV, then contact you to confirm the changes needed, availability and price.',
        },
        {
          title: 'Full redesign',
          text: 'We reorganise the content, rewrite the sections and create the new layout.',
        },
        {
          title: 'Your feedback',
          text: 'You review the new version and tell us about any adjustments you want.',
        },
        {
          title: 'Final delivery',
          text: 'You receive your updated CV as a PDF, and as an editable file if agreed.',
        },
      ],
      timing:
        'Timing depends on the state of your current CV, the extent of the changes and the number of targeted versions requested. We give you an estimate when your request is confirmed.',
      notice:
        'We rework how your information is presented and worded, but we do not change the facts: dates, degree titles and positions held stay accurate.',
      faqs: [
        {
          q: 'How is this different from CV writing from scratch?',
          a: 'A redesign starts from an existing CV that we improve and modernise. Writing from scratch is the better fit if you have no CV yet, or if yours is too incomplete to build on.',
        },
        {
          q: 'Can you adapt my CV for several roles?',
          a: 'Yes. We can prepare several targeted versions, for example for two different sectors. The number of versions is set when your request is confirmed.',
        },
        {
          q: 'My CV is only a PDF. Is that a problem?',
          a: 'No, a PDF is fine. We use its content to build the new version.',
        },
      ],
      keywords: [
        'cv redesign',
        'cv makeover',
        'update my cv',
        'improve my cv',
        'cv rewrite',
        'resume update',
        'modern cv',
        'professional cv',
        'ats-friendly cv',
        'cv',
      ],
    },

    'career-cover-letter': {
      title: 'Cover letter for job applications',
      summary:
        'A cover letter for a job application, written for a specific job offer or company and based on your real experience and strengths.',
      description: [
        'A good cover letter answers a specific offer. We study the job advert or the company you are targeting, then write a letter that clearly connects your experience, skills and motivation with the needs of the role. The tone stays professional, direct and suited to the sector.',
        'Every letter is tailored: no generic template reused for every application. We rely only on your real background and give you a version that is ready to send, which you can review and adjust with us. On request, we also prepare a short version for the body of your application email.',
      ],
      audience: [
        'Candidates responding to a specific job offer',
        'Recent graduates applying for their first job',
        'Professionals changing role or sector',
        'Candidates applying in Algeria or abroad',
      ],
      deliverables: [
        'Analysis of the job offer or target company',
        'A tailored, well-structured and well-argued letter',
        'Clean formatting, consistent with your CV',
        'A short version for the body of your application email, if needed',
        'Your letter as a PDF and as an editable file',
        'Revisions as agreed in the quote',
      ],
      requirements: [
        'The job offer (link, screenshot or text of the advert)',
        'Your up-to-date CV',
        "The company name and the recipient's name, if known",
        'Your motivation and the points you want to highlight',
      ],
      process: [
        {
          title: 'Your request',
          text: 'You send us the job offer and your CV through the form or WhatsApp.',
        },
        {
          title: 'Review and confirmation',
          text: 'We study the offer and your profile, then contact you to confirm the details, language, availability and price.',
        },
        {
          title: 'Writing the letter',
          text: 'We write a targeted letter that links your background to the requirements of the role.',
        },
        {
          title: 'Review and adjustments',
          text: 'You read the letter and we make the agreed adjustments.',
        },
        {
          title: 'Final delivery',
          text: 'You receive the final version, ready to attach to your application.',
        },
      ],
      timing:
        'Timing depends on the number of letters requested, the complexity of the offer and how readily your information is available. We give you an estimate when your request is confirmed.',
      faqs: [
        {
          q: 'How is this different from a motivation letter for an internship or training?',
          a: 'A cover letter for a job answers a specific offer or company and highlights what you can bring to the role. For an internship, training, volunteering or a speculative application, our dedicated service is a better fit.',
        },
        {
          q: 'Can I use the same letter for several offers?',
          a: 'It is not recommended, as a generic letter often shows. We can adapt your letter for each new offer, as agreed.',
        },
        {
          q: 'Is a cover letter really necessary?',
          a: 'Some offers ask for one, others do not. When it is requested or welcome, it lets you explain your motivation and connect your background with the role.',
        },
      ],
      keywords: [
        'cover letter',
        'job cover letter',
        'cover letter writing',
        'cover letter algeria',
        'job application letter',
        'application letter',
        'motivation letter',
        'job application',
        'job offer',
        'apply for a job',
      ],
    },

    'career-motivation-letter': {
      title: 'Motivation letter for internships & training',
      summary:
        'A motivation letter for an internship, training, a professional programme, volunteering or a speculative application, written around your goals.',
      description: [
        'Not every application answers a job offer. For an internship, a training course, a professional programme, a volunteering role or a speculative application, the letter mainly needs to explain your project: why this organisation, what you want to learn and what you can contribute.',
        'We write this letter from your real background and goals, in a tone suited to the organisation. For a speculative application, we focus on your interest in the company and the skills that are useful to it. For university admission or a study scholarship, our student service is a better fit.',
      ],
      audience: [
        'Students and recent graduates looking for an internship',
        'Applicants to a training course or professional programme',
        'People who want to volunteer',
        'Candidates sending speculative applications',
        'People changing careers',
      ],
      deliverables: [
        'Clarification of your project and the points to highlight',
        'A tailored letter suited to the target organisation',
        'A clear structure: opening, project, contribution and closing',
        'Clean formatting, consistent with your CV',
        'Your letter as a PDF and as an editable file',
        'Revisions as agreed in the quote',
      ],
      requirements: [
        'Your up-to-date CV',
        'The name of the company, organisation or programme',
        'The advert, call for applications or instructions, if any',
        'Your goals and what you expect from this internship or training',
      ],
      process: [
        {
          title: 'Your request',
          text: 'You tell us about your project and the target organisation through the form or WhatsApp.',
        },
        {
          title: 'Review and confirmation',
          text: 'We review your request and contact you to confirm the details, language, availability and price.',
        },
        {
          title: 'Writing the letter',
          text: 'We write a letter that clearly explains your project and motivation.',
        },
        {
          title: 'Review and adjustments',
          text: 'You read the letter and we make the agreed adjustments.',
        },
        {
          title: 'Final delivery',
          text: 'You receive the final letter, ready to send.',
        },
      ],
      timing:
        'Timing depends on the type of application, the number of letters and any instructions from the organisation. We give you an estimate when your request is confirmed.',
      notice: 'Whether your application is accepted is decided solely by the company or organisation concerned.',
      faqs: [
        {
          q: 'How is this different from a cover letter for a job?',
          a: 'A job cover letter answers an offer and highlights what you bring to the role. Here, the letter mainly presents your project: what you want to learn, why you chose this organisation and how this step fits into your path.',
        },
        {
          q: 'Can you help with a speculative application?',
          a: 'Yes. We target the company you have chosen, explain why you are contacting it and highlight the skills that are useful to it, avoiding a generic letter.',
        },
        {
          q: 'Do you also write letters for university applications?',
          a: "For university admission, a master's programme or a study scholarship, we point you to our motivation letter service for studies, designed around academic expectations.",
        },
      ],
      keywords: [
        'motivation letter',
        'internship motivation letter',
        'internship application',
        'training application letter',
        'speculative application',
        'unsolicited application',
        'volunteer motivation letter',
        'letter of motivation',
        'internship algeria',
        'application letter',
      ],
    },

    'career-linkedin': {
      title: 'LinkedIn profile optimisation',
      summary:
        'LinkedIn profile optimisation: your headline, About section, experience and skills written to showcase your background, without access to your account.',
      description: [
        'Your LinkedIn profile complements your CV and can be viewed by recruiters at any time. We write a clear headline, an About section that sums up your background and goals, precise descriptions of your experience and a selection of skills consistent with the roles you are targeting.',
        'You keep full control of your account: we never ask for your password. We deliver the optimised texts and our recommendations (photo, banner, section order, visibility settings), then we can guide you while you apply them yourself.',
      ],
      audience: [
        'Jobseekers who want a more professional profile',
        'Recent graduates creating or completing their first profile',
        'Professionals who want to present their expertise better',
        'Freelancers and entrepreneurs presenting their business',
        'People changing careers',
      ],
      deliverables: [
        'Review of your current profile (or your CV) and your goals',
        'A clear, targeted headline and a written About section',
        'Experience descriptions and a relevant selection of skills',
        'Structure recommendations: photo, banner, section order',
        'All texts in one document, ready to copy into your profile',
        'Remote guidance while you apply the changes, if agreed',
      ],
      requirements: [
        'The link to your LinkedIn profile, if you have one',
        'Your up-to-date CV',
        'The roles or sectors you are targeting',
        'The language you want for your profile',
      ],
      process: [
        {
          title: 'Your request',
          text: 'You send us your profile link and your CV through the form or WhatsApp.',
        },
        {
          title: 'Review and confirmation',
          text: 'We review your profile and contact you to confirm your goals, language, availability and price.',
        },
        {
          title: 'Writing the texts',
          text: 'We write your headline, About section and experience entries, along with our recommendations.',
        },
        {
          title: 'Review and approval',
          text: 'You read the texts and we make the agreed adjustments.',
        },
        {
          title: 'You update your profile',
          text: 'You apply the changes to your account yourself, with our guidance if needed.',
        },
      ],
      timing:
        'Timing depends on the current state of your profile, the number of sections to write and the language or languages chosen. We give you an estimate when your request is confirmed.',
      notice:
        'DigiOne is not affiliated with LinkedIn. We never log in to your account and never ask for your password or verification codes. We cannot guarantee profile views or messages from recruiters.',
      faqs: [
        {
          q: 'Do you need my LinkedIn password?',
          a: 'No, never. We provide the texts and recommendations, and you apply them yourself. If you wish, we can guide you remotely, step by step, while you make the changes.',
        },
        {
          q: 'Can you create my LinkedIn profile from scratch?',
          a: 'We prepare all the content for your future profile based on your CV. You then create the account yourself, with our guidance if needed, so that you remain the sole owner of your login details.',
        },
        {
          q: 'Will my profile be more visible?',
          a: 'A complete, consistent profile is easier to find and understand, but we cannot guarantee a number of views or contact from recruiters.',
        },
      ],
      keywords: [
        'linkedin',
        'linkedin profile',
        'linkedin profile optimization',
        'linkedin optimisation',
        'linkedin headline',
        'linkedin about section',
        'linkedin summary',
        'personal branding',
        'professional network',
        'job search',
      ],
    },

    'career-job-applications': {
      title: 'Job application support',
      summary:
        'Job application support: tailored files for each offer, help understanding the requirements and a table to track your applications.',
      description: [
        'Looking for a job takes organisation. We help you understand the offers that interest you, identify the requirements and documents requested, then prepare a tailored application file for each one: an adjusted CV, a letter or covering message, and the documents to attach.',
        'We also set up a simple tracking table to record your applications, their dates, their status and any follow-ups. You stay in control of your accounts and of every submission: you submit your applications yourself, or we act only on your explicit instruction, without ever asking for a password or verification code.',
      ],
      audience: [
        'Jobseekers applying for several offers',
        'Recent graduates new to job hunting',
        'Professionals preparing a change of role',
        'Candidates who find job requirements hard to understand',
        'People who want to organise and track their applications',
      ],
      deliverables: [
        'Explanation of target offers: duties, requirements and documents requested',
        'A tailored file for each offer (adjusted CV, letter or covering message)',
        'A check that each file is complete before submission',
        'An application tracking table (dates, status, follow-ups)',
        'Message templates for applications and follow-ups',
        'Guidance while you submit your applications, if agreed',
      ],
      requirements: [
        'Your current CV',
        'The job offers that interest you (links or screenshots)',
        'The type of role, sector and city or region you are targeting',
        'Any documents requested by the offers that you want to attach, only when necessary',
      ],
      process: [
        {
          title: 'Your request',
          text: 'You tell us about your plans and the offers that interest you through the form or WhatsApp.',
        },
        {
          title: 'Review and confirmation',
          text: 'We study the offers and your profile, then contact you to confirm the number of applications, availability and price.',
        },
        {
          title: 'Preparing your files',
          text: 'We prepare a tailored file for each offer, along with the tracking table.',
        },
        {
          title: 'You submit',
          text: 'You submit your applications yourself with our advice, or we act on your explicit instruction.',
        },
        {
          title: 'Follow-up and adjustments',
          text: 'You track your applications in the table, and we adjust documents if agreed.',
        },
      ],
      timing:
        'Timing depends on the number of offers, the documents to prepare for each one and how quickly we exchange information. We give you an estimate when your request is confirmed.',
      notice:
        'DigiOne is neither an employer nor a recruitment agency: we do not offer jobs and do not guarantee any reply, interview or hiring. Job offers and hiring decisions belong solely to employers.',
      faqs: [
        {
          q: 'Can you apply on my behalf?',
          a: 'You submit your applications yourself so that you keep control of your accounts. We can guide you step by step while you submit, and we only act otherwise on your explicit instruction, never asking for a password.',
        },
        {
          q: 'Do you find job offers for me?',
          a: 'We mainly help you understand and prepare for the offers you have chosen. We can also advise you on how to search for offers that match your profile, but we are not a recruitment agency.',
        },
        {
          q: 'What is the tracking table for?',
          a: 'It shows you at a glance where you have applied, when, the status of each application and the follow-ups to plan. You receive it as a simple spreadsheet that is easy to update.',
        },
      ],
      keywords: [
        'job application',
        'apply for a job',
        'application file',
        'job search',
        'job offers',
        'jobs in algeria',
        'job application help',
        'application tracking',
        'employment algeria',
        'find a job',
      ],
    },

    'career-professional-documents': {
      title: 'Professional documents',
      summary:
        'Professional document writing and formatting: letters, email templates, reports, a professional bio and documents for administrative files.',
      description: [
        'At work, many documents need to be clear, correct and well presented. We write your professional letters, from resignation letters to requests for leave, a work certificate, a transfer or a pay rise. We also prepare reusable professional email templates and your professional bio for a website, a presentation or an event.',
        'We also format your reports and work documents: headings, table of contents, tables, numbering and a consistent layout. For administrative files related to your professional activity, we write the letters and supporting documents based on your information. The content remains yours: we clarify it and present it professionally.',
      ],
      audience: [
        'Employees in the public or private sector',
        'Professionals who need to send a formal letter',
        'Managers and staff who write reports',
        'Freelancers and entrepreneurs who need a professional bio',
        'Professionals putting together an administrative file',
      ],
      deliverables: [
        'Professional letters (resignation, requests, complaints)',
        'Reusable professional email templates',
        'Report formatting: structure, table of contents, tables, layout',
        'A professional bio in a short and a long version',
        'Letters and supporting documents for your administrative files',
        'Files as PDF and in an editable format, with revisions as agreed in the quote',
      ],
      requirements: [
        'The type of document needed and who it is for',
        'The information to include (dates, references, reasons)',
        'Your draft or report to format, if you have one',
        'Any template or guidelines required by your employer or the administration',
        'Your CV, for a professional bio',
      ],
      process: [
        {
          title: 'Your request',
          text: 'You tell us which document you need through the form or WhatsApp.',
        },
        {
          title: 'Review and confirmation',
          text: 'We review your request and contact you to confirm the content, format, availability and price.',
        },
        {
          title: 'Preparing the document',
          text: 'We write or format the document based on your information.',
        },
        {
          title: 'Review and corrections',
          text: 'You check the document and we make the agreed corrections.',
        },
        {
          title: 'Final delivery',
          text: 'You receive the final document, ready to sign, print or send.',
        },
      ],
      timing:
        'Timing depends on the type and length of the document, the amount of formatting needed and the information available. We give you an estimate when your request is confirmed.',
      notice:
        'We write and format your documents, but we do not provide legal advice and do not issue any official document in place of an employer or administration (certificates, attestations). You remain responsible for the content of documents sent in your name.',
      faqs: [
        {
          q: 'Can you write my resignation letter?',
          a: 'Yes. We write a clear, courteous letter based on the information you give us. For questions about notice periods or your rights, check with your employer or a legal professional.',
        },
        {
          q: 'Can you format a report that is already written?',
          a: 'Yes. We improve the structure and presentation (headings, table of contents, tables, page numbering) without changing the substance, except for corrections you approve.',
        },
        {
          q: 'What is a professional bio for?',
          a: 'It is a short text that introduces you on a website, at a conference, in a brochure or on an online profile. We write it from your real background, in a short and a long version if needed.',
        },
      ],
      keywords: [
        'professional documents',
        'resignation letter',
        'professional letter',
        'work certificate request',
        'professional email template',
        'formal letter',
        'business letter',
        'letter writing',
        'report formatting',
        'professional bio',
      ],
    },

    'career-interview-prep': {
      title: 'Job interview preparation',
      summary:
        'Job interview preparation: an online mock interview, common questions, structured answers and practical tips for video interviews.',
      description: [
        'An interview takes preparation. We hold an online mock interview with you, based on the target offer and your background. We work on common questions, how to present your experience, your strengths and areas for improvement, and the questions you can ask the recruiter.',
        'After the mock interview, you receive concrete feedback: clarity and structure of your answers, examples to highlight, posture and attitude. We also share practical tips for video interviews: connection, setting, sound and eye contact with the camera. The aim is to help you speak with more ease and clarity.',
      ],
      audience: [
        'Candidates invited to a job interview',
        'Recent graduates facing their first interviews',
        'Professionals aiming for a senior role',
        'Candidates with a video interview',
        'Applicants to an internship or programme with a selection interview',
      ],
      deliverables: [
        'Analysis of the offer and the points to prepare',
        'A list of common questions tailored to the role',
        'An online mock interview',
        'Help structuring your answers and presenting your experience',
        'Detailed feedback and areas for improvement after the mock interview',
        'Practical tips for video interviews',
      ],
      requirements: [
        'The job offer or role description',
        'Your CV and, if possible, the letter you sent',
        'What you know about the interview (format, language, interviewers)',
        'A stable internet connection and a device with a camera and microphone',
        'The questions or situations that worry you most',
      ],
      process: [
        {
          title: 'Your request',
          text: 'You tell us the target role and the type of interview through the form or WhatsApp.',
        },
        {
          title: 'Review and confirmation',
          text: 'We study the offer and your profile, then agree with you on the format, time slot and price.',
        },
        {
          title: 'Preparing the questions',
          text: 'We prepare likely questions and the key points of your background to highlight.',
        },
        {
          title: 'Online mock interview',
          text: 'We hold the mock interview by video call, in conditions close to the real thing.',
        },
        {
          title: 'Feedback and tips',
          text: 'You receive our feedback and concrete ways to improve your answers.',
        },
      ],
      timing:
        'Timing depends on our mutual availability and the number of sessions you want. Mention your interview date in your request, and we will give you the proposed time slot when your request is confirmed.',
      notice:
        'Preparation helps you feel more at ease, but it does not guarantee the outcome of the interview: the decision belongs to the employer alone. We do not know in advance which questions you will be asked.',
      faqs: [
        {
          q: 'How does a mock interview work?',
          a: 'We play the role of the recruiter on a video call and ask you questions close to those of the real interview. We then go over your answers together and discuss possible improvements.',
        },
        {
          q: 'Can you help me prepare my self-introduction?',
          a: 'Yes. We help you build a short, clear presentation of your background, the answer to “Tell me about yourself”, then practise saying it naturally.',
        },
        {
          q: 'How many sessions do I need?',
          a: 'It depends on how prepared you are and what is at stake in the interview. The number of sessions is agreed with you when your request is confirmed.',
        },
      ],
      keywords: [
        'job interview',
        'interview preparation',
        'mock interview',
        'job interview questions',
        'online interview',
        'video interview',
        'interview coaching',
        'tell me about yourself',
        'interview tips',
        'job interview algeria',
      ],
    },

    'career-portfolio': {
      title: 'Portfolio preparation',
      summary:
        'Professional portfolio preparation, as a PDF or online: a clear, polished presentation of your real projects to support your applications.',
      description: [
        'In some professions, showing works better than explaining. We help you select your best projects, organise them logically and present each one with a short text: context, your role, approach and outcome. Your portfolio can accompany an application, an interview or a proposal to a client.',
        'We then design a clear layout consistent with your CV, as a PDF or as an online portfolio, as agreed. Only your real projects are featured, with your exact role made clear when the work was done as part of a team.',
      ],
      audience: [
        'Designers, graphic designers and creatives',
        'Architects, engineers and technicians showcasing their work',
        'Developers and digital professionals',
        'Students and recent graduates showcasing academic projects',
        'Freelancers presenting their services to clients',
      ],
      deliverables: [
        'Help selecting and organising your projects',
        'A short written description for each project',
        'An introduction page with your profile and contact details',
        'A polished layout consistent with your CV',
        'Your portfolio as a PDF or published online, as agreed',
        'Revisions as agreed in the quote',
      ],
      requirements: [
        'Images, photos or files of your projects',
        'Some information on each project (context, role, tools, outcome)',
        'Your up-to-date CV',
        'The type of role or client you are targeting',
        'Examples of styles you like, if you have any',
      ],
      process: [
        {
          title: 'Your request',
          text: 'You tell us about your portfolio project and preferred format through the form or WhatsApp.',
        },
        {
          title: 'Review and confirmation',
          text: 'We review your request and contact you to confirm the number of projects, format, availability and price.',
        },
        {
          title: 'Selection and structure',
          text: 'We organise your projects and write the presentation texts with you.',
        },
        {
          title: 'Portfolio design',
          text: 'We design the portfolio layout and send it to you for approval.',
        },
        {
          title: 'Final delivery',
          text: 'You receive your final portfolio as a PDF or online, after the agreed revisions.',
        },
      ],
      timing:
        'Timing depends on the number of projects, the format chosen (PDF or online) and how quickly the images and files reach us. We give you an estimate when your request is confirmed.',
      notice:
        'Your portfolio only features work you actually did or contributed to. It is your responsibility to check that you have the right to share it, especially if it is confidential or belongs to a client.',
      faqs: [
        {
          q: 'PDF or online portfolio: which should I choose?',
          a: 'A PDF is handy to attach to an application. An online portfolio can be shared with a simple link, and how it is published is agreed with you. We advise you based on your profession and your applications.',
        },
        {
          q: 'I only have academic projects. Is that enough?',
          a: 'Yes. Academic, personal or volunteer projects can make up a first portfolio, as long as they are presented clearly and honestly.',
        },
        {
          q: 'Can you improve the images of my projects?',
          a: 'We can crop images and harmonise how they are presented, but we do not alter the work itself, so that your portfolio stays true to what you did.',
        },
      ],
      keywords: [
        'portfolio',
        'professional portfolio',
        'portfolio design',
        'pdf portfolio',
        'online portfolio',
        'design portfolio',
        'architecture portfolio',
        'project showcase',
        'portfolio for job applications',
        'creative portfolio',
      ],
    },
  },
};

export default content;
