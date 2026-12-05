import type { LegalDocs } from '../../data/types';

const legal: LegalDocs = {
  privacy: {
    title: 'Privacy policy',
    description: 'What personal data DigiOne Agency collects, why, who can access it, how long it is kept and how you can exercise your rights.',
    updated: '2026-11-26',
    intro: [
      'To handle your requests, DigiOne Agency needs information, and sometimes documents, about you. We take care of them and use them only to provide the service you asked for.',
      'This policy explains what data we collect, what we use it for, who can access it, how long we keep it and how to exercise your rights. It applies to our website, its forms and our conversations on WhatsApp, by phone or by email.',
    ],
    sections: [
      {
        id: 'who-we-are',
        title: 'Who we are',
        body: [
          'DigiOne Agency is an online multiservice digital agency based in Algeria. We help you remotely with administrative procedures, study, career, visa and travel projects, as well as graphic design and digital solutions.',
          'For the processing described in this policy, DigiOne Agency is the data controller: we decide why and how your data is used.',
        ],
      },
      {
        id: 'data-we-collect',
        title: 'The data we collect',
        body: [
          'We only collect the information we need to understand your request and respond to it.',
          'Through the service request form:',
          {
            list: [
              'Your full name and phone number',
              'Your email address, if you choose to provide it',
              'Your wilaya (province)',
              'The service category and the service you are interested in',
              'A description of your needs, in your own words',
              'Your preferred contact method: WhatsApp, phone call or email',
              'A file attachment, if you decide to add one',
              'Your consent, given by ticking the box provided for this purpose',
            ],
          },
          'Through the contact form: your name, your phone number and/or email address, and the subject and content of your message.',
          'On WhatsApp or by email: the messages, information and documents you choose to send us for your request. Depending on the service, these may include important personal documents, such as an identity document, a diploma or a transcript.',
        ],
      },
      {
        id: 'how-we-use-data',
        title: 'How we use your data',
        body: [
          'We use your data only to:',
          {
            list: [
              'Review your request and check that we can handle it',
              'Contact you through the method you chose to confirm the details, the documents needed, our availability and the price',
              'Carry out the agreed service and deliver the result to you',
              'Follow up on your request: questions, adjustments and exchanges after delivery',
              'Reply to messages sent through the contact form',
              'Comply with our legal obligations',
            ],
          },
          'We do not sell your data or rent it to anyone. We do not send you promotional messages without your prior consent.',
        ],
      },
      {
        id: 'legal-basis',
        title: 'Legal basis for processing',
        body: [
          'We process your data in accordance with Algerian Law No. 18-07 of 10 June 2018 on the protection of natural persons in the processing of personal data.',
          'Depending on the situation, this processing is based on:',
          {
            list: [
              'Your consent, given in particular by ticking the box in the request form',
              'Steps taken at your request before a service is agreed, and then the performance of that service',
              'Compliance with our legal obligations',
            ],
          },
          'Where processing is based on your consent, you can withdraw it at any time. This does not affect processing already carried out, but it may prevent us from continuing a service in progress.',
        ],
      },
      {
        id: 'never-requested',
        title: 'What we will never ask you for',
        body: [
          'Whether on the website, on WhatsApp, by phone or by email, DigiOne Agency will never ask you for:',
          {
            list: [
              'Your passwords, for any account',
              'Your PIN codes',
              'Your banking codes',
              'One-time verification codes received by SMS, by email or in an app',
            ],
          },
          'If someone claiming to be DigiOne asks you for them, do not share anything and let us know.',
          'We also ask you to send only the documents your request requires. If in doubt, ask us first which documents are actually needed.',
        ],
      },
      {
        id: 'who-can-access',
        title: 'Who can access your data',
        body: [
          'Your data is accessible only to the following recipients, and only to the extent necessary:',
          {
            list: [
              'Authorised members of the DigiOne team',
              "Our technical providers (website hosting, database, messaging), who act on DigiOne's behalf",
              'Public authorities, only when the law requires us to disclose certain information to them',
            ],
          },
          'Depending on how the website is configured, your request reaches us in one of two ways:',
          {
            list: [
              'If online storage is enabled, it is saved in a database operated by a technical provider acting on our behalf. Only authorised DigiOne staff can view it, through an admin area protected by authentication.',
              'Otherwise, the form prepares a WhatsApp message that you send yourself.',
            ],
          },
          'WhatsApp is a third-party service with its own privacy policy: when you write to us on WhatsApp, your messages and documents pass through that service.',
        ],
      },
      {
        id: 'retention',
        title: 'How long we keep your data',
        body: [
          'We keep your data only for as long as necessary to handle your request and its follow-up.',
          'It is then deleted or anonymised, unless a legal obligation requires us to keep it longer.',
          'You can also ask us to delete your data sooner, under the conditions provided by law (see “Your rights”). We recommend keeping your own copies of important documents and deliverables.',
        ],
      },
      {
        id: 'security',
        title: 'Security',
        body: [
          'We take reasonable measures to protect your data against loss, unauthorised access, disclosure or alteration. In particular, access to requests stored online is restricted to authorised staff and protected by authentication.',
          'However, no transmission over the internet and no storage system is 100% secure. We therefore cannot guarantee absolute security, but we do our best to protect the information you entrust to us.',
        ],
      },
      {
        id: 'your-rights',
        title: 'Your rights',
        body: [
          'Under Law No. 18-07, you have, in particular, the following rights:',
          {
            list: [
              'The right to be informed: to know how your data is processed',
              'The right of access: to know whether we process data about you and to obtain it',
              'The right to rectification: to have inaccurate or incomplete data corrected or completed',
              'The right to object: to oppose the processing of your data on legitimate grounds',
              'The possibility to request the deletion of your data or to withdraw your consent, where applicable',
            ],
          },
          'To exercise these rights, contact us using the details on our Contact page. To protect your data, we may ask you to confirm that the request really comes from you.',
          'If you believe your rights have not been respected, you may also refer the matter to the national personal data protection authority, the ANPDP (Autorité nationale de protection des données à caractère personnel).',
        ],
      },
      {
        id: 'cookies',
        title: 'Cookies and local storage',
        body: [
          'Our website does not use advertising or analytics cookies, or any other trackers.',
          "It only stores the language you have chosen in your browser's local storage, so that the website is displayed in that language on your next visits. This information stays on your device, and you can delete it from your browser settings.",
          'DigiOne team members who sign in to the admin area have an authentication session stored in their browser. This does not concern website visitors.',
          'If you open WhatsApp from our website, that service applies its own rules on cookies and data.',
        ],
      },
      {
        id: 'minors',
        title: 'Minors',
        body: [
          'If a request concerns a minor, it must be made by one of their parents or by their legal guardian, who sends us the necessary information and documents and remains our contact throughout the service.',
          'If you believe a minor has sent us data without the consent of their parents or guardian, please contact us so that we can look into it.',
        ],
      },
      {
        id: 'changes',
        title: 'Changes to this policy',
        body: [
          'We may update this policy, for example to reflect changes to our services, to how the website works or to the applicable regulations. The version in force is the one published on this page, together with the date of its last update.',
        ],
      },
      {
        id: 'contact',
        title: 'Contact us',
        body: [
          'For any question about this policy or how your data is used, or to exercise your rights, contact us using the details on our Contact page.',
        ],
      },
    ],
  },

  terms: {
    title: 'Terms and conditions',
    description: 'The rules for using the DigiOne Agency website and services: requests, quotes, prices, timelines, mutual commitments and limits of liability.',
    updated: '2026-11-26',
    intro: [
      'These terms explain how DigiOne Agency works, what you can expect from us and what we expect from you when you use our website or our services.',
      'We have written them to be as clear as possible. If anything is unclear, feel free to ask us before sending your request.',
    ],
    sections: [
      {
        id: 'purpose',
        title: 'Purpose and acceptance',
        body: [
          'These terms apply to the use of the DigiOne Agency website and to all the services we offer, whether you contact us through the website form, on WhatsApp or by any other means.',
          'By using the website or sending us a request, you accept these terms. If you do not accept them, please do not use the website or our services.',
          'The details set out in a service quote (scope, price, timing, revisions, cancellation, etc.) supplement these terms. If they differ, the quote you accepted prevails for that service.',
        ],
      },
      {
        id: 'about-digione',
        title: 'About DigiOne Agency',
        body: [
          'DigiOne Agency is an independent online assistance service based in Algeria. We help you prepare and complete your administrative, academic and career procedures, your visa and travel projects, and your graphic design and digital needs.',
          'To avoid any confusion, DigiOne Agency is not:',
          {
            list: [
              'A public administration',
              'An embassy or a consulate',
              'A visa application centre',
              'An immigration authority',
              'A university',
              'An insurer',
              'An employer',
            ],
          },
          'We have no privileged access to these organisations: we cannot speed up their procedures or influence their decisions. Our role is to support you and to prepare your procedures carefully.',
        ],
      },
      {
        id: 'services',
        title: 'Our services',
        body: [
          'The service descriptions on the website are provided for information only. They describe what we usually offer, but they are not a binding commitment.',
          'The exact scope of each service (what is included, the information and documents you need to provide, and the expected result) is confirmed with you for each request, before any work begins.',
        ],
      },
      {
        id: 'requests-and-quotes',
        title: 'Requests and quotes',
        body: [
          'You can send us a request through the website form or on WhatsApp. Sending a request does not commit you or DigiOne: it simply helps us understand what you need.',
          'After reviewing your request, we contact you to confirm together:',
          {
            list: [
              'The details of what you need',
              'The information and documents required',
              'Our availability',
              'The price',
              'The estimated timing',
              'What you will receive (the deliverables)',
            ],
          },
          'Together, these elements form the quote. Work only begins once you have accepted the quote; until then, you are free not to go ahead.',
          'DigiOne may decline a request, for example if it does not match our services, if we are not available or if it goes against these terms or the law. If so, we will let you know.',
        ],
      },
      {
        id: 'prices-and-payment',
        title: 'Prices and payment',
        body: [
          'The price of each service is given to you before any work begins. Any prices shown on the website are indicative: the applicable price is the one in the quote you accept.',
          'Payment terms (amount, due dates and accepted payment methods) are set out in the quote.',
          'If your procedure involves fees payable to an organisation or a third-party provider (official fees, tickets, accommodation, insurance, etc.), the quote states whether or not they are included in the price.',
          'No additional cost can be charged to you without your prior agreement.',
        ],
      },
      {
        id: 'customer-obligations',
        title: 'Your commitments',
        body: [
          'So that we can help you properly, you agree to:',
          {
            list: [
              'Provide accurate, complete and up-to-date information',
              'Send only genuine documents',
              'Hold the necessary rights to the content you give us (texts, photos, logos, documents, etc.)',
              'Answer our questions and provide the requested items within a reasonable time',
              'Keep control of your online accounts (email, platforms, social media, etc.)',
              'Never share your passwords, PIN codes, banking codes or one-time verification codes, with us or with anyone else',
              'Review and approve the information and documents submitted in your name',
            ],
          },
          'You remain responsible for the accuracy of the information you provide and for the content you approve.',
        ],
      },
      {
        id: 'timelines',
        title: 'Timelines',
        body: [
          'The timelines we give you are estimates. They depend in particular on the complexity of your request and on how quickly you send us the answers and documents we ask for.',
          'We do our best to meet them and will let you know if a delay is expected.',
          "Timelines that depend on institutions, platforms and other third parties (processing of an application, appointment availability, a reply from a university or an employer, etc.) are outside DigiOne's control.",
        ],
      },
      {
        id: 'no-guarantee',
        title: 'No guarantee of results',
        body: [
          'We carry out our services seriously and carefully, but some decisions are not ours to make. In particular, DigiOne does not guarantee:',
          {
            list: [
              'That a visa will be granted',
              'Admission to an educational institution',
              'That a scholarship will be awarded',
              'A job offer or an invitation to an interview',
              'The availability of an appointment',
              'A favourable administrative decision',
              'A ranking in search engines',
              'A level of sales',
            ],
          },
          'These decisions belong exclusively to the institutions and third parties concerned (embassies, consulates, administrations, universities, employers, platforms, etc.). The price of a service pays for the work carried out by DigiOne, not for the outcome of those decisions.',
        ],
      },
      {
        id: 'academic-integrity',
        title: 'Academic integrity',
        body: [
          'Our services for students and researchers are limited to formatting, presentation, document preparation, and assistance with applications and administrative procedures.',
          'DigiOne does not write theses, dissertations, assignments or any other academic work intended to be submitted or assessed as your own. The content of your work remains yours: you are its author and you are responsible for it.',
          'Any request that goes against these principles is declined.',
        ],
      },
      {
        id: 'prohibited-requests',
        title: 'Prohibited requests',
        body: [
          'We refuse any request that involves, directly or indirectly:',
          {
            list: [
              'False or falsified documents',
              'False or misleading information',
              'Fraud or attempted fraud',
              'Impersonating another person',
              'Illegal content',
              'Infringing the rights of others (copyright, trademarks, image rights, privacy, etc.)',
              "Academic dishonesty, such as plagiarism or doing work in a student's place",
            ],
          },
          'If we find during a service that a request falls into one of these situations, we may end the service at any time.',
        ],
      },
      {
        id: 'intellectual-property',
        title: 'Intellectual property',
        body: [
          'Unless otherwise stated, the content of the website (texts, visuals, logo, layout, etc.) belongs to DigiOne Agency. You may not copy or reuse it without our permission.',
          'Ownership of deliverables (logos, visuals, websites, documents, etc.) and the related usage rights are set out in the quote for each service.',
          'When you give us content, you confirm that you have the right to use it and to share it with us. We use it only to carry out the service you requested.',
        ],
      },
      {
        id: 'revisions-and-cancellation',
        title: 'Revisions, cancellation and refunds',
        body: [
          'The quote for each service specifies the number of revisions included, the cancellation conditions and, where applicable, the refund conditions.',
          'A change request that goes beyond the agreed scope is not a revision: it may require a new quote.',
          'If we are unable to complete a request, we will tell you promptly, explain why and, where possible, suggest an alternative.',
        ],
      },
      {
        id: 'liability',
        title: 'Liability',
        body: [
          'DigiOne carries out its services with care, based on the information and documents you provide.',
          'To the extent permitted by law, DigiOne is not liable for:',
          {
            list: [
              'Decisions made by administrations, embassies, consulates, universities, employers, platforms or other third parties',
              'Outages, interruptions or malfunctions of third-party platforms and services',
              'The consequences of inaccurate, incomplete or non-genuine information or documents that you provided',
              'Delays caused by third parties',
            ],
          },
          'These limits do not apply where the law prohibits limiting or excluding liability.',
        ],
      },
      {
        id: 'personal-data',
        title: 'Personal data',
        body: [
          'The information and documents you entrust to us are processed in accordance with our Privacy Policy, which explains what data we collect, why, who can access it and how to exercise your rights.',
          'As a reminder, DigiOne will never ask you for your passwords, PIN codes, banking codes or one-time verification codes.',
        ],
      },
      {
        id: 'changes',
        title: 'Changes to these terms',
        body: [
          'We may change these terms, for example to reflect changes to our services or to the applicable regulations. The version in force is the one published on this page, together with the date of its last update.',
          'For a given service, the applicable terms are those in force when you accept its quote.',
        ],
      },
      {
        id: 'governing-law',
        title: 'Governing law and disputes',
        body: [
          'These terms are governed by Algerian law.',
          'If a disagreement arises, please contact us first: we will look for an amicable solution together. If no agreement can be reached, the dispute may be brought before the competent Algerian courts.',
        ],
      },
      {
        id: 'contact',
        title: 'Contact us',
        body: [
          'For any question about these terms, a request in progress or a quote, contact us using the details on our Contact page.',
        ],
      },
    ],
  },
};

export default legal;
