export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  items?: string[];
}

export const legalUpdated = '19 December 2026';

export const privacyPolicy: LegalSection[] = [
  {
    heading: 'Who we are',
    paragraphs: ['This website is run by VS Legal Associates LLP, advocates with offices in New Delhi and Jaipur (“we”, “us”).'],
  },
  {
    heading: 'What we collect',
    paragraphs: ['We collect only what you choose to send us through the enquiry form, by email or by phone:'],
    items: ['your name and email address', 'your phone number, if you give one', 'the area of law you select, and the description of your matter that you write'],
  },
  {
    heading: 'Why we use it',
    paragraphs: ['We use this information to reply to you, to understand whether and how we can help, and to arrange a first call. We do not use it for advertising.'],
  },
  {
    heading: 'Cookies and tracking',
    paragraphs: ['This website does not use advertising or analytics cookies.'],
  },
  {
    heading: 'Sharing',
    paragraphs: ['We do not sell your information. We share it only where the law requires, or with the advocates and service providers who need it to deal with your enquiry.'],
  },
  {
    heading: 'How long we keep it',
    paragraphs: ['We keep enquiry details for as long as needed to respond and to meet our professional and legal obligations, and then delete them.'],
  },
  {
    heading: 'Your rights',
    paragraphs: ['Under the Digital Personal Data Protection Act, 2023 you may ask us to give you access to your personal data, to correct it, or to erase it, and you may raise a grievance with us. Write to us at the email address on our contact page and we will respond.'],
  },
  {
    heading: 'Sending sensitive details',
    paragraphs: ['Please send a short outline first. We will confirm how to share confidential documents, so you need not put them in an open email or form.'],
  },
];

export const legalNotice: LegalSection[] = [
  {
    heading: 'No solicitation',
    paragraphs: [
      'The Bar Council of India does not permit advocates to solicit work or advertise. This website is provided only so that people who ask for it can learn about VS Legal Associates LLP and its practice areas. By using it you acknowledge that there has been no advertisement, personal communication, solicitation, invitation or inducement of any sort from us to create an advocate–client relationship.',
    ],
  },
  {
    heading: 'Information, not advice',
    paragraphs: ['Nothing on this website is legal advice, and reading it or sending us a message does not create an advocate–client relationship. Please take advice on your own facts before acting on anything here.'],
  },
  {
    heading: 'Accuracy',
    paragraphs: ['The law changes. We take care over what we publish, but we cannot promise that every page is complete or current, and we accept no liability for loss arising from reliance on it.'],
  },
  {
    heading: 'Third-party links',
    paragraphs: ['Some links, such as map links to our offices, lead to sites we do not control. We are not responsible for their content or practices.'],
  },
  {
    heading: 'Intellectual property',
    paragraphs: ['The text, design and images on this website belong to VS Legal Associates LLP or its licensors. Please do not reproduce them without permission.'],
  },
  {
    heading: 'Governing law',
    paragraphs: ['This notice is governed by the laws of India.'],
  },
];
