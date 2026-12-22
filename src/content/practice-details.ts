// Copy for the practice detail pages. Keys match ids in practice-areas.json and lib/practice-links.ts.
export interface ServiceBlock {
  name: string;
  summary: string;
  points: string[];
}

export interface PracticeDetail {
  intro: string;
  blocks: ServiceBlock[];
  approach?: { title: string; detail: string }[];
  /** Slugs from content/services.ts shown as related services. */
  services: string[];
  cta: string;
}

export const practiceDetails: Record<string, PracticeDetail> = {
  'fintech-financial-regulatory': {
    intro:
      'Payments, digital lending, crypto platforms, and fintech innovators all sit inside one of the most closely watched regulatory spaces in India. We help businesses in this space build compliance into how they operate — not as paperwork bolted on afterward, but as part of how the product gets built and run.',
    blocks: [
      {
        name: 'Payment & Lending Compliance',
        summary: 'RBI compliance advisory for payment aggregators, gateways, and digital lending platforms.',
        points: [
          'Payment Aggregator/Gateway RBI compliance and licensing advisory',
          'Digital lending platform compliance under RBI’s digital lending guidelines',
          'Prepaid Payment Instruments (PPI) licensing and ongoing compliance',
          'NBFC-AA and Account Aggregator framework advisory',
        ],
      },
      {
        name: 'Crypto & Virtual Digital Asset Advisory',
        summary: 'Regulatory compliance for cryptocurrency exchanges and VDA platforms.',
        points: [
          'Cryptocurrency exchange regulatory compliance: VDA tax, KYC, and AML obligations',
          'Regulatory sandbox applications and innovation-friendly compliance structuring',
        ],
      },
      {
        name: 'FIU-IND Registration & AML/CFT',
        summary: 'End-to-end registration and anti-money-laundering framework support.',
        points: [
          'FIU-IND registration assistance and documentation preparation',
          'AML/CFT policy development and implementation support',
          'Suspicious Transaction Report (STR) and Cash Transaction Report (CTR) guidance',
          'KYC/CDD framework design, review, and implementation advisory',
        ],
      },
      {
        name: 'Fraud Risk & Chargeback Management',
        summary: 'Fraud prevention frameworks built specifically for digital platforms.',
        points: [
          'Fraud risk assessments and vulnerability mapping for digital transactions',
          'Chargeback dispute management and merchant representation',
          'Development of fraud prevention policies and internal controls',
        ],
      },
      {
        name: 'Economic Offences & Regulatory Enforcement',
        summary: 'Representation in matters involving financial fraud and special statutes.',
        points: [
          'Prevention of Money Laundering Act (PMLA) matters — investigations, attachment, adjudication',
          'Foreign Exchange Management Act (FEMA) contraventions and compounding',
          'Securities fraud, insider trading, and SEBI violations advisory',
        ],
      },
    ],
    services: [
      'payments-crypto-fintech-advisory',
      'fiu-ind-registration',
      'fraud-risk-chargeback-management',
      'economic-offences-special-laws',
      'chartered-accountant-compliance',
    ],
    cta: 'Facing a compliance question with a deadline? Tell us what’s happening.',
  },
  'cyber-data-protection': {
    intro:
      'The Digital Personal Data Protection Act, 2023 changed what every business handling personal data in India is required to do. We advise on the law from the inside — our founding partner contributed to drafting the Act itself — and pair that with practical audit and incident-response capability.',
    blocks: [
      {
        name: 'DPDP Act Compliance',
        summary: 'End-to-end advisory from first audit to ongoing compliance.',
        points: [
          'DPDP Act compliance gap assessment and implementation roadmap',
          'Privacy notice and consent management framework design and review',
          'Data Protection Impact Assessment (DPIA) and records of processing activities',
          'Data Principal rights management: access, correction, and erasure workflows',
          'Breach notification procedures and Data Fiduciary obligations',
        ],
      },
      {
        name: 'Cybersecurity & Forensics',
        summary: 'Incident response and evidence-grade investigation.',
        points: [
          'Cybersecurity audits and vulnerability assessment with remediation roadmaps',
          'Digital forensics: evidence preservation for litigation and enforcement',
          'CERT-In six-hour incident reporting support',
          'Cyber insurance advisory and claims management',
        ],
      },
      {
        name: 'Cyber Financial Crime & Account Defreeze',
        summary: 'Support for businesses and individuals caught in enforcement action.',
        points: [
          'Representation before courts for urgent account defreeze orders',
          'Liaison with banks, payment aggregators, and financial institutions',
          'Drafting of legal notices and responses to freezing orders',
        ],
      },
      {
        name: 'Cyber Litigation',
        summary: 'From first notice to enforcement.',
        points: [
          'Cybercrime FIR registration, management, and quashing',
          'IT Act proceedings and representation before cyber crime cells',
          'Civil and commercial disputes arising from digital fraud',
        ],
      },
    ],
    approach: [
      { title: 'Assess', detail: 'Data inventory, gap analysis, and risk rating' },
      { title: 'Design', detail: 'Notices, consent flows, contracts, governance structure' },
      { title: 'Implement', detail: 'Technical safeguards, training, breach procedures' },
      { title: 'Sustain', detail: 'Periodic audits, regulatory updates, ongoing support' },
    ],
    services: ['data-protection-dpdp', 'cybersecurity-audits-advisory', 'digital-forensics', 'cyber-financial-crime-prevention', 'cyber-insurance-advisory', 'cyber-law-training', 'account-defreeze-assistance', 'litigation-assistance'],
    cta: 'Had a data incident, or just need to know where you stand under the DPDP Act? Tell us what’s happening.',
  },
  'corporate-commercial': {
    intro:
      'Running a business means constant legal decisions: how the company is set up, who signs what, and what happens when a counterparty does not perform. We help companies, start-ups and foreign entrants keep the structure, the paperwork and the disputes in order.',
    blocks: [
      {
        name: 'Corporate Advisory & Governance',
        summary: 'Entity set-up and the governance habits that keep it compliant.',
        points: [
          'WOS, branch office, liaison office and joint venture structuring advisory',
          'Corporate governance, director appointment and compliance calendar setup',
          'FEMA/FDI compliance and Reserve Bank of India approval processes',
          'Ongoing post-establishment regulatory advisory and secretarial support',
        ],
      },
      {
        name: 'Contracts & Documentation',
        summary: 'Agreements that are practical, enforceable and aligned with Indian and international requirements.',
        points: [
          'Vendor contracts, SLAs, API agreements and technology partnership agreements',
          'Indemnification, limitation of liability and dispute resolution provisions',
          'Employment agreements, NDAs and independent contractor arrangements',
          'Terms & Conditions, Privacy Policies and user agreements',
        ],
      },
      {
        name: 'Commercial Disputes & Recovery',
        summary: 'When a counterparty does not perform.',
        points: [
          'Civil and commercial litigation, including contract disputes and recovery proceedings',
          'Loan recovery, NPA management and financial restructuring',
          'Cyber and regulatory due diligence for mergers and acquisitions',
        ],
      },
    ],
    services: ['foreign-entities-india', 'legal-documentation', 'transactions-special-mandates', 'loan-recovery-resolution', 'litigation-assistance'],
    cta: 'Have a deal, a contract or a counterparty to deal with? Tell us what’s happening.',
  },
  'litigation-dispute-resolution': {
    intro:
      'From the first legal notice to final judgment and enforcement, we run disputes with experienced litigators at every level of the Indian judicial system, backed by a network of more than 650 advocates across the High Courts and the Supreme Court.',
    blocks: [
      {
        name: 'Civil & Commercial Litigation',
        summary: 'Contract disputes, recovery and enforcement of what you win.',
        points: [
          'Civil and commercial litigation including contract disputes and recovery proceedings',
          'Anticipatory bail applications and interim relief proceedings',
          'Execution and enforcement of decrees and court orders',
        ],
      },
      {
        name: 'Criminal & Cyber Matters',
        summary: 'Complaints, FIRs and urgent relief.',
        points: [
          'Criminal complaints and FIR management relating to cyber fraud and digital crimes',
          'Cybercrime FIR registration, management and quashing',
          'Urgent account defreeze orders and liaison with banks and financial institutions',
        ],
      },
      {
        name: 'Tribunals, Consumer Forums & Agencies',
        summary: 'Representation wherever the matter is heard.',
        points: [
          'Representation before consumer forums, tribunals and appellate bodies',
          'Enforcement Directorate, CBI, GST Department and Income Tax Department proceedings',
          'Cyber Crime Cells and Special Task Forces: complaint filing and response management',
        ],
      },
      {
        name: 'Courts Across India',
        summary: 'The right advocate in the right court.',
        points: [
          'Immediate access to specialist advocates in any Indian jurisdiction',
          'Coordinated multi-jurisdictional legal strategy and representation',
          'Senior counsel briefings and Supreme Court appearances',
        ],
      },
    ],
    services: ['litigation-assistance', 'advocate-network', 'enforcement-agency-representation', 'account-defreeze-assistance', 'loan-recovery-resolution'],
    cta: 'Received a notice, or need to start proceedings? Tell us what’s happening.',
  },
  'real-estate-property': {
    intro:
      'Property is usually the largest asset a person or business holds, and the paperwork behind it decides whether it stays that way. We advise on disputes, verify title before you commit, and prepare the documents that record the deal.',
    blocks: [
      {
        name: 'Property Disputes',
        summary: 'Resolving ownership, possession and contractual disagreements.',
        points: [
          'Civil proceedings over ownership, possession and boundaries',
          'Interim relief to protect the property while a case is pending',
          'Execution and enforcement of decrees and court orders',
        ],
      },
      {
        name: 'Title Verification',
        summary: 'Knowing what you are buying before you pay for it.',
        points: [
          'Review of title documents and the chain of ownership',
          'Identification of encumbrances, claims and gaps in the paper trail',
          'Written advice on risks and the steps needed to close them',
        ],
      },
      {
        name: 'Property Documentation',
        summary: 'Agreements that say what the parties actually agreed.',
        points: [
          'Sale, lease and licence agreements',
          'Indemnification, limitation of liability and dispute resolution provisions',
          'Notices and responses on property matters',
        ],
      },
    ],
    services: ['litigation-assistance', 'legal-documentation', 'advocate-network'],
    cta: 'Buying, selling, or in a dispute over property? Tell us what’s happening.',
  },
  'family-matrimonial': {
    intro:
      'Family disputes are personal first and legal second. We support matrimonial matters with compassion and decisiveness: mediation and amicable resolution where it can work, and robust litigation from advocates who specialise in family law where it cannot.',
    blocks: [
      {
        name: 'Divorce & Separation',
        summary: 'Mutual consent and contested.',
        points: ['Divorce petitions, mutual consent and contested', 'Judicial separation'],
      },
      {
        name: 'Children',
        summary: 'Decisions made with the child’s interests first.',
        points: ['Child custody and visitation rights', 'Guardianship proceedings'],
      },
      {
        name: 'Maintenance & Domestic Violence',
        summary: 'Financial support and protection.',
        points: [
          'Maintenance and alimony claims under the Hindu Marriage Act and Special Marriage Act',
          'Domestic violence matters under the Protection of Women from Domestic Violence Act',
        ],
      },
      {
        name: 'Mediation',
        summary: 'Resolving it without a courtroom where possible.',
        points: ['Mediation and alternative dispute resolution for matrimonial matters'],
      },
    ],
    services: ['matrimonial-disputes', 'litigation-assistance', 'advocate-network'],
    cta: 'Facing a family matter and unsure where to start? Tell us what’s happening.',
  },
  'intellectual-property': {
    intro:
      'Full-spectrum IP advisory and litigation to protect the creative, technical and commercial assets of individuals and businesses, with particular expertise in digital and technology-related IP matters.',
    blocks: [
      {
        name: 'Trademarks & Copyright',
        summary: 'Protecting the name, the brand and the content.',
        points: [
          'Trademark registration, prosecution, opposition and infringement litigation',
          'Copyright protection for digital content, software, databases and creative works',
        ],
      },
      {
        name: 'Patents & Trade Secrets',
        summary: 'Protecting what you invented and what you know.',
        points: [
          'Patent filing, prosecution and infringement advisory',
          'Trade secret protection and non-compete agreement enforcement',
        ],
      },
      {
        name: 'Online Infringement',
        summary: 'Acting quickly when it happens on the internet.',
        points: [
          'Domain name disputes',
          'Online IP infringement and takedown proceedings',
          'Digital domain and brand protection matters',
        ],
      },
    ],
    services: ['intellectual-property', 'transactions-special-mandates', 'legal-documentation'],
    cta: 'Need to protect a brand or act on an infringement? Tell us what’s happening.',
  },
  'consumer-protection-advertising': {
    intro:
      'What a business says to its customers, and how it handles a complaint, are both regulated. We help companies check their marketing claims, handle consumer disputes and understand their exposure when a product goes wrong.',
    blocks: [
      {
        name: 'Marketing & Advertising Claims',
        summary: 'Saying what you can stand behind.',
        points: [
          'Review of advertising and marketing claims against consumer protection law',
          'Terms & Conditions, refund and cancellation policies and user agreements',
          'Grievance Redressal policies aligned with applicable requirements',
        ],
      },
      {
        name: 'Consumer Disputes',
        summary: 'Representation for businesses and consumers.',
        points: [
          'Representation before consumer forums, tribunals and appellate bodies',
          'Responses to legal notices and complaints',
          'Execution and enforcement of orders',
        ],
      },
      {
        name: 'Product Liability',
        summary: 'Understanding exposure before it becomes a claim.',
        points: [
          'Advice on liability arising from defective products and deficient services',
          'Indemnification and limitation of liability provisions in contracts',
        ],
      },
    ],
    services: ['digital-platform-regulatory-compliance', 'legal-documentation', 'litigation-assistance'],
    cta: 'Have a complaint, a claim or a campaign to review? Tell us what’s happening.',
  },
  'employment-labour': {
    intro:
      'Hiring, managing and parting with people each carry legal obligations. We help employers set up sound agreements and policies, comply with labour requirements and the POSH Act, and handle disputes and misconduct complaints.',
    blocks: [
      {
        name: 'Employment Agreements & Policies',
        summary: 'Clear terms from day one.',
        points: [
          'Employment agreements, NDAs and independent contractor arrangements',
          'Workplace policies and employee handbooks',
          'Compensation and employment term sheet advisory',
        ],
      },
      {
        name: 'Labour Compliance & POSH',
        summary: 'Meeting the statutory obligations of an employer.',
        points: [
          'Labour law compliance advisory and periodic review',
          'POSH Act compliance: policy, Internal Committee and training',
        ],
      },
      {
        name: 'Disputes & Misconduct',
        summary: 'Handling it fairly and on the record.',
        points: [
          'Employee misconduct and whistleblower complaint handling',
          'Confidential internal investigations',
          'Representation in employment disputes',
        ],
      },
    ],
    services: ['legal-documentation', 'corporate-fraud-internal-investigation', 'executive-hiring-assistance', 'litigation-assistance'],
    cta: 'Dealing with a workplace complaint or a compliance gap? Tell us what’s happening.',
  },
  'audit-regulatory-compliance': {
    intro:
      'A legal audit shows where a business stands before a regulator or a counterparty asks. We review compliance, rate the risks and help put the governance in place to keep it that way.',
    blocks: [
      {
        name: 'Legal & Compliance Audits',
        summary: 'A clear picture of where you stand.',
        points: [
          'Legal and regulatory compliance review for digital platforms and businesses',
          'Cybersecurity audits and vulnerability assessments with remediation roadmaps',
          'Integrated compliance support alongside chartered accountants',
        ],
      },
      {
        name: 'Risk Assessment',
        summary: 'Rating what matters and in what order.',
        points: [
          'Gap analysis against applicable regulation',
          'Fraud risk assessments and vulnerability mapping',
          'Jurisdictional risk assessment for global digital businesses',
        ],
      },
      {
        name: 'Governance',
        summary: 'Making compliance part of how the company runs.',
        points: [
          'Board-level advisory on remediation and governance improvements',
          'Compliance calendars and ongoing regulatory updates',
          'Representation before regulators and enforcement agencies',
        ],
      },
    ],
    services: ['digital-platform-regulatory-compliance', 'cybersecurity-audits-advisory', 'chartered-accountant-compliance', 'international-compliance', 'enforcement-agency-representation'],
    cta: 'Want to know where you stand before a regulator asks? Tell us what’s happening.',
  },
};
